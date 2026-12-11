/**
 * Website leads for Tuwaiq Travel, Al Basel Real Estate and Najd Rent a Car.
 * Each website writes to its OWN tab in this spreadsheet:
 *   tuwaiq.ae             -> tab "Tuwaiq Travel"
 *   albaselrealestate.ae  -> tab "Al Basel Real Estate"
 *   najdrentacar.com      -> tab "Najd Rent a Car"
 * Every new lead is also sent to the ABRE CRM (see sendToAbre below). The sheet is saved first, so a CRM
 * problem never loses a lead.
 * Each website's /admin/leads/ page can only read and update its own tab.
 *
 * Paste this into the Google Sheet: Extensions > Apps Script > Code.gs, then Deploy.
 * Full steps: docs/leads-setup.md
 *
 * Script properties (Project Settings > Script properties), at least 10 characters each:
 *   ADMIN_PASSWORD_TUWAIQ   password for tuwaiq.ae/admin/leads/
 *   ADMIN_PASSWORD_ALBASEL  password for albaselrealestate.ae/admin/leads/
 *   ADMIN_PASSWORD          optional fallback, used for a site that has no password of its own
 *   ABRE_URL                ABRE address, for example https://your-abre.azurewebsites.net (no trailing slash)
 *   ABRE_SECRET             same value as WEBSITE_LEADS_SECRET on the ABRE server (16+ characters)
 */

var SITE_TABS = { tuwaiq: 'Tuwaiq Travel', albasel: 'Al Basel Real Estate', najd: 'Najd Rent a Car' };
var STATUSES = ['New', 'Contacted', 'Follow up', 'Booked / Closed', 'Not interested', 'Spam'];
var COLUMNS = [
  'id', 'created_at', 'name', 'phone', 'email', 'subject', 'source', 'interest', 'timeframe',
  'travellers', 'budget', 'notes', 'page_url', 'page_title', 'channel', 'landing_page',
  'status', 'assigned_to', 'admin_notes', 'updated_at', 'updated_by', 'client_ref'
];
var HEADERS = [
  'ID', 'Received', 'Name', 'Phone', 'Email', 'Service / Enquiry', 'Button clicked', 'Planning / Looking to', 'Dates / Timeframe',
  'Travellers', 'Budget', 'Visitor notes', 'Page', 'Page title', 'Came from', 'Landing page',
  'Status', 'Salesperson', 'Team notes', 'Updated', 'Updated by', 'Client ref'
];
var LIMITS = { name: 100, phone: 30, email: 200, subject: 300, interest: 100, timeframe: 120, travellers: 100,
  budget: 100, notes: 2000, page_url: 500, page_title: 300, source: 60, channel: 200, landing_page: 300,
  client_ref: 80, assigned_to: 100, admin_notes: 2000 };

function doGet() {
  return json({ ok: true, service: 'website-leads' });
}

function doPost(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'Bad request' }); }
  try {
    if (body.action === 'add') return json(addLead(body.lead || {}));
    var site = siteOf(body.site);
    if (body.action === 'login') { checkPassword(site, body.password); return json({ ok: true }); }
    if (body.action === 'list') { checkPassword(site, body.password); return json({ ok: true, leads: listLeads(site) }); }
    if (body.action === 'update') { checkPassword(site, body.password); return json(updateLead(site, body.id, body.patch || {}, body.user)); }
    return json({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return json({ ok: false, error: String(err.message || err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function siteOf(value) {
  var site = String(value || '');
  if (!SITE_TABS.hasOwnProperty(site)) throw new Error('Unknown site');
  return site;
}

function sheet(site) {
  var name = SITE_TABS[site];
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).createFilter();
    sh.hideColumns(1); // ID
    sh.hideColumns(COLUMNS.indexOf('client_ref') + 1);
  }
  return sh;
}

function text(v, key) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  return s.slice(0, LIMITS[key] || 300);
}

// Stop spreadsheet formulas: anything starting with = + - @ is stored as plain text.
function cell(v) {
  var s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function addLead(lead) {
  var site;
  try { site = siteOf(lead.site); } catch (err) { return { ok: false, error: 'Unknown site' }; }
  var name = text(lead.name, 'name');
  var phone = text(lead.phone, 'phone');
  if (name.length < 2) return { ok: false, error: 'Name required' };
  if (phone.replace(/\D/g, '').length < 7 || !/^[+0-9 ()\-.]+$/.test(phone)) return { ok: false, error: 'Phone required' };

  var ref = text(lead.client_ref, 'client_ref');
  var cache = CacheService.getScriptCache();
  if (ref && cache.get('ref:' + ref)) return { ok: true, duplicate: true };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var row = COLUMNS.map(function (c) {
      if (c === 'id') return Utilities.getUuid();
      if (c === 'created_at') return new Date();
      if (c === 'status') return 'New';
      if (c === 'name') return cell(name);
      if (c === 'phone') return cell(phone);
      if (['assigned_to', 'admin_notes', 'updated_at', 'updated_by'].indexOf(c) !== -1) return '';
      return cell(text(lead[c], c));
    });
    sheet(site).appendRow(row);
    if (ref) cache.put('ref:' + ref, '1', 21600);
  } finally {
    lock.releaseLock();
  }
  sendToAbre(site, { name: name, phone: phone, email: text(lead.email, 'email'), subject: text(lead.subject, 'subject'),
    source: text(lead.source, 'source'), interest: text(lead.interest, 'interest'), timeframe: text(lead.timeframe, 'timeframe'),
    travellers: text(lead.travellers, 'travellers'), budget: text(lead.budget, 'budget'), notes: text(lead.notes, 'notes'),
    page_url: text(lead.page_url, 'page_url'), channel: text(lead.channel, 'channel'), created_at: new Date().toISOString(), status: 'New' });
  return { ok: true };
}

// Sends one lead to the ABRE CRM. Never throws: the lead is already safe in the sheet.
function sendToAbre(site, lead) {
  try {
    var props = PropertiesService.getScriptProperties();
    var url = props.getProperty('ABRE_URL'), secret = props.getProperty('ABRE_SECRET');
    if (!url || !secret) return false;
    var res = UrlFetchApp.fetch(url.replace(/\/+$/, '') + '/api/website-leads/intake', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-website-leads-secret': secret }, payload: JSON.stringify({ site: site, lead: lead })
    });
    return res.getResponseCode() === 200;
  } catch (err) { return false; }
}

// Run this ONCE by hand (select backfillToAbre, click Run) to send every lead already in the sheets to ABRE.
// Safe to run again: ABRE matches people by phone number and never duplicates them.
function backfillToAbre() {
  var sent = 0, failed = 0;
  Object.keys(SITE_TABS).forEach(function (site) {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SITE_TABS[site]);
    if (!sh || sh.getLastRow() < 2) return;
    sh.getRange(2, 1, sh.getLastRow() - 1, COLUMNS.length).getValues().forEach(function (r) {
      if (!r[0]) return;
      var o = {};
      COLUMNS.forEach(function (c, i) { var v = r[i]; o[c] = v instanceof Date ? v.toISOString() : String(v).replace(/^'([=+\-@])/, '$1'); });
      (sendToAbre(site, o) ? sent++ : failed++);
    });
  });
  Logger.log('Sent to ABRE: ' + sent + ', failed: ' + failed);
}

function checkPassword(site, password) {
  var props = PropertiesService.getScriptProperties();
  var expected = props.getProperty('ADMIN_PASSWORD_' + site.toUpperCase()) || props.getProperty('ADMIN_PASSWORD');
  if (!expected || expected.length < 10) throw new Error('Set ADMIN_PASSWORD_' + site.toUpperCase() + ' (10+ characters) in Script properties');
  var cache = CacheService.getScriptCache();
  var key = 'login-fails-' + site;
  var fails = Number(cache.get(key) || 0);
  if (fails >= 10) throw new Error('Too many attempts. Try again in 15 minutes.');
  if (String(password || '') !== expected) {
    cache.put(key, String(fails + 1), 900);
    throw new Error('Unauthorized');
  }
}

function listLeads(site) {
  var sh = sheet(site);
  var last = sh.getLastRow();
  if (last < 2) return [];
  var values = sh.getRange(2, 1, last - 1, COLUMNS.length).getValues();
  return values.filter(function (r) { return r[0]; }).map(function (r) {
    var o = { site: site };
    COLUMNS.forEach(function (c, i) {
      var v = r[i];
      if (v instanceof Date) { o[c] = v.toISOString(); return; }
      var s = String(v);
      if (/^'[=+\-@]/.test(s)) s = s.slice(1); // undo the plain-text marker added by cell()
      o[c] = s === '' ? null : s;
    });
    delete o.client_ref;
    return o;
  });
}

function updateLead(site, id, patch, user) {
  if (!id) return { ok: false, error: 'Missing id' };
  var allowed = ['status', 'assigned_to', 'admin_notes'];
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet(site);
    var last = sh.getLastRow();
    if (last < 2) return { ok: false, error: 'Not found' };
    var ids = sh.getRange(2, 1, last - 1, 1).getValues();
    var rowIndex = -1;
    for (var i = 0; i < ids.length; i++) { if (String(ids[i][0]) === String(id)) { rowIndex = i + 2; break; } }
    if (rowIndex === -1) return { ok: false, error: 'Not found' };
    allowed.forEach(function (key) {
      if (!(key in patch)) return;
      var value = text(patch[key], key);
      if (key === 'status' && STATUSES.indexOf(value) === -1) return;
      sh.getRange(rowIndex, COLUMNS.indexOf(key) + 1).setValue(cell(value));
    });
    sh.getRange(rowIndex, COLUMNS.indexOf('updated_at') + 1).setValue(new Date());
    sh.getRange(rowIndex, COLUMNS.indexOf('updated_by') + 1).setValue(cell(text(user, 'assigned_to')));
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}
