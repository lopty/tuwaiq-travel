/*
 * Lead capture for static sites (shared by tuwaiq.ae, albaselrealestate.ae and nxtstar.ae).
 *
 * Any WhatsApp link on the page first opens a short form (required for a call; WhatsApp opens even if left blank).
 * The form has two buttons, WhatsApp and Call. Either one saves the details as a row in the Google Sheet (via its
 * Apps Script web app) and opens WhatsApp (with the visitor's details in the message) or starts the call. Phone links (tel:) are left alone unless config sets gateCalls: true.
 * Optional config wording: text: { eyebrow, title, subjectLabel }.
 * Optional config formOnly: true: WhatsApp, call and email buttons only collect the lead. Nothing opens WhatsApp;
 * the team assigns each lead in the CRM.
 * No call is offered. WhatsApp appears only if the lead could not be saved, so it is not lost.
 *
 * Settings come from /leads/config.js (window.SITE_LEADS).
 * The form asks only for name, phone (required) and email. The clicked button's text, the service
 * and the date are recorded automatically. "Book" buttons (choose: true) then offer WhatsApp or a call;
 * WhatsApp buttons go straight to WhatsApp.
 * Public API: window.SiteLeads.open({ subject, waText, source, details, choose })
 *             window.SiteLeads.capture(fields, { waText, source }) to save without the form.
 */
(function () {
  'use strict';
  var C = window.SITE_LEADS || {};
  var AR = document.documentElement.lang === 'ar';
  var ARABIC = {
    'YOUR NEXT TRIP STARTS HERE': 'رحلتك تبدأ من هنا',
    'Your details, please.': 'بياناتك من فضلك',
    'You selected': 'اختيارك',
    'Your name': 'الاسم',
    'Phone number': 'رقم الهاتف',
    'Email (optional)': 'البريد الإلكتروني (اختياري)',
    'We keep these details so our team can follow up on your enquiry. We do not sell or share them.': 'نحتفظ بهذه البيانات ليتابع فريقنا طلبك، ولا نبيعها ولا نشاركها.',
    'Privacy': 'الخصوصية',
    'THANK YOU': 'شكراً لك',
    'Continue on WhatsApp': 'المتابعة عبر واتساب',
    'Call us on': 'اتصل بنا على',
    'Close': 'إغلاق',
    'Please enter your name.': 'يرجى كتابة الاسم.',
    'Please enter a valid phone number, including the country code.': 'يرجى كتابة رقم هاتف صحيح مع رمز الدولة.',
    'Please check your email address.': 'يرجى التحقق من البريد الإلكتروني.',
    'Starting your call. If nothing happened, tap the number below.': 'جارٍ الاتصال. إن لم يحدث شيء فاضغط على الرقم أدناه.',
    'Opening WhatsApp. If it did not open, use the button below.': 'جارٍ فتح واتساب. إن لم يفتح فاستخدم الزر أدناه.',
    'Your enquiry has been saved.': 'تم حفظ طلبك.',
    'We could not confirm your enquiry was saved. Please send it on WhatsApp or call us.': 'لم نتمكن من تأكيد حفظ طلبك. يرجى إرساله عبر واتساب أو الاتصال بنا.',
    'Call us now': 'اتصل بنا الآن',
    'Message us on WhatsApp': 'راسلنا على واتساب',
    'Send on WhatsApp': 'أرسل عبر واتساب',
    'No WhatsApp? Call us': 'لا يوجد واتساب؟ اتصل بنا'
  };
  function t(text) { return AR && ARABIC[text] ? ARABIC[text] : text; }
  var CONTACT_KEY = 'site-leads-contact';
  var QUEUE_KEY = 'site-leads-queue';
  var SENT_KEY = 'site-leads-sent';
  var ATTR_KEY = 'site-leads-attribution';
  var formOnly = C.formOnly === true;
  // Google Apps Script web app URL.
  var configured = /^https:\/\/script\.google\.com\//.test(C.endpoint || '');

  function store(kind) {
    try { return window[kind]; } catch (e) { return null; }
  }
  function readJson(kind, key, fallback) {
    var s = store(kind);
    if (!s) return fallback;
    try { var v = JSON.parse(s.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function writeJson(kind, key, value) {
    var s = store(kind);
    if (!s) return;
    try { s.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  }
  function clean(value, max) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max || 300);
  }
  function cleanMultiline(value, max) {
    return String(value == null ? '' : value).replace(/\r/g, '').trim().slice(0, max || 2000);
  }

  // Remember where the visitor first came from in this browser session.
  (function rememberAttribution() {
    if (readJson('sessionStorage', ATTR_KEY, null)) return;
    var params = new URLSearchParams(location.search);
    var referrerHost = '';
    try { referrerHost = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { referrerHost = ''; }
    if (referrerHost === location.hostname) referrerHost = '';
    var bits = ['utm_source', 'utm_medium', 'utm_campaign']
      .map(function (k) { return params.get(k); })
      .filter(Boolean);
    if (params.get('gclid')) bits.push('google-ads');
    if (params.get('fbclid')) bits.push('facebook');
    var channel = bits.length ? bits.join(' / ') : (referrerHost || 'direct');
    writeJson('sessionStorage', ATTR_KEY, { channel: clean(channel, 200), landing: clean(location.pathname, 300) });
  })();

  // ---------- Saving ----------
  function sendLead(record) {
    if (!configured) return Promise.reject(new Error('Lead storage is not configured'));
    // A readable positive acknowledgement is required before removing the queued lead.
    return fetch(C.endpoint, {
      method: 'POST',
      mode: 'cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'add', lead: record })
    }).then(function (response) {
      if (!response.ok || response.type === 'opaque') throw new Error('Lead receipt not confirmed');
      return response.json();
    }).then(function (result) {
      if (!result || result.ok !== true) throw new Error('Lead could not be saved');
    });
  }

  function saveLead(record) {
    if (!configured) {
      return Promise.resolve(false);
    }
    var queue = readJson('localStorage', QUEUE_KEY, []);
    queue.push(record);
    writeJson('localStorage', QUEUE_KEY, queue.slice(-20));
    return sendLead(record).then(function () {
      var q = readJson('localStorage', QUEUE_KEY, []).filter(function (r) { return r.client_ref !== record.client_ref; });
      writeJson('localStorage', QUEUE_KEY, q);
      return true;
    }).catch(function () { return false; /* retain for retry */ });
  }

  // Retry any lead that could not be sent earlier (for example, the connection dropped).
  function flushQueue() {
    if (!configured) return;
    var queue = readJson('localStorage', QUEUE_KEY, []);
    queue.forEach(function (record) {
      sendLead(record).then(function () {
        var q = readJson('localStorage', QUEUE_KEY, []).filter(function (r) { return r.client_ref !== record.client_ref; });
        writeJson('localStorage', QUEUE_KEY, q);
      }).catch(function () { /* still offline: try again on the next page view */ });
    });
  }

  function makeRef() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  // Skip saving the same phone + enquiry twice within 30 minutes (double clicks, back button).
  function isDuplicate(phone, subject) {
    var key = phone.replace(/\D/g, '') + '|' + subject;
    var sent = readJson('localStorage', SENT_KEY, {});
    var now = Date.now();
    Object.keys(sent).forEach(function (k) { if (now - sent[k] > 30 * 60 * 1000) delete sent[k]; });
    var dup = Boolean(sent[key]);
    sent[key] = now;
    writeJson('localStorage', SENT_KEY, sent);
    return dup;
  }

  function buildRecord(f, source) {
    var attr = readJson('sessionStorage', ATTR_KEY, {}) || {};
    return {
      client_ref: makeRef(),
      site: C.site,
      name: clean(f.name, 100),
      phone: clean(f.phone, 30),
      email: clean(f.email, 200) || null,
      subject: clean(f.subject, 300) || null,
      interest: clean(f.interest, 100) || null,
      timeframe: clean(f.timeframe, 120) || null,
      travellers: clean(f.travellers, 100) || null,
      budget: clean(f.budget, 100) || null,
      notes: cleanMultiline(f.notes, 2000) || null,
      page_url: clean(location.origin + location.pathname, 500),
      page_title: clean(document.title, 300),
      source: clean(source || 'whatsapp-link', 60),
      channel: clean(attr.channel, 200) || null,
      landing_page: clean(attr.landing, 300) || null
    };
  }

  // number: the WhatsApp number from the clicked link (for example an agent's own number); defaults to the office.
  function waUrl(text, number) {
    return 'https://wa.me/' + (number || C.whatsapp) + '?text=' + encodeURIComponent(text);
  }
  function numberFromLink(href) {
    var m = /wa\.me\/(\d{7,15})/.exec(href || '') || /[?&]phone=(\d{7,15})/.exec(href || '');
    return m ? m[1] : '';
  }

  function composeMessage(f, waText) {
    var base = waText || (AR ? 'السلام عليكم، أتواصل معكم من موقعكم.' + (f.subject ? '\nأود الاستفسار عن: ' + f.subject : '')
      : (C.greeting || 'Hi, I am from your website.') + (f.subject ? '\nI would like to enquire about: ' + f.subject : ''));
    var lines = f.name ? [base, '', (AR ? 'الاسم: ' : 'Name: ') + f.name] : [base];
    var labels = fieldLabels();
    ['interest', 'timeframe', 'travellers', 'budget', 'notes'].forEach(function (k) {
      var v = clean(f[k], 400);
      if (v && base.indexOf(v) === -1) lines.push(labels[k] + ': ' + v);
    });
    return lines.join('\n');
  }

  function fieldLabels() {
    return C.kind === 'realestate'
      ? { interest: 'Looking to', timeframe: 'Timeframe', travellers: 'Party', budget: 'Budget', notes: 'Notes' }
      : { interest: 'Planning', timeframe: 'Dates', travellers: 'Travellers', budget: 'Budget', notes: 'Notes' };
  }

  function openWhatsApp(url) {
    // No 'noopener' feature here: with it, window.open returns null and we could not detect a blocked pop-up.
    var win = window.open(url, '_blank');
    if (win) { try { win.opener = null; } catch (e) { /* ignore */ } }
    else location.href = url;
  }

  // Save without showing the form (for forms that already ask for name and phone).
  // Returns a promise: true when the sheet confirmed the save (or it was a repeat within 30 minutes), false otherwise.
  function capture(fields, opts) {
    opts = opts || {};
    var f = Object.assign({}, fields);
    f.name = clean(f.name, 100);
    f.phone = clean(f.phone, 30);
    writeJson('localStorage', CONTACT_KEY, { name: f.name, phone: f.phone, email: clean(f.email, 200) });
    var result = isDuplicate(f.phone, clean(f.subject, 300)) ? Promise.resolve(true) : saveLead(buildRecord(f, opts.source || 'contact-form'));
    if (opts.openWhatsApp !== false && !formOnly) openWhatsApp(waUrl(composeMessage(f, opts.waText)));
    return result;
  }

  // ---------- Who the visitor contacts after the form (config routing) ----------
  // The CRM applies the same rule (ABRE server/leadDistribution.ts) so the person contacted is the person assigned.
  // Shared trips are split by the last digit of the visitor's phone: even to routing.shared, odd to routing.main.
  function routeFor(f) {
    var R = C.routing;
    if (!R) return null;
    var text = ((f.subject || '') + ' | ' + location.pathname).toLowerCase();
    var shared = !new RegExp(R.mainWords).test(text) && new RegExp(R.sharedWords).test(text);
    var last = Number(String(f.phone || '').replace(/\D/g, '').slice(-1));
    return shared && /\d/.test(f.phone || '') && last % 2 === 0 ? R.shared : R.main;
  }

  // ---------- Form dialog ----------
  var dialog, form, state = {};

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'html') node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function field(id, label, input, hint) {
    return el('div', { class: 'sl-field' }, [
      el('label', { for: id, text: label }),
      input,
      hint ? el('small', { class: 'sl-hint', text: hint }) : null
    ]);
  }

  function buildDialog() {
    var realEstate = C.kind === 'realestate';
    dialog = el('dialog', { class: 'sl-dialog', 'aria-labelledby': 'sl-title' });
    if (AR) dialog.setAttribute('dir', 'rtl');
    form = el('form', { class: 'sl-form', novalidate: '' });

    var closeBtn = el('button', { type: 'button', class: 'sl-close', 'aria-label': 'Close' });
    closeBtn.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    closeBtn.addEventListener('click', function () { dialog.close(); });

    var trap = el('input', { type: 'text', name: 'company_website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true', class: 'sl-trap' });

    var privacy = el('p', { class: 'sl-privacy' });
    privacy.innerHTML = t('We keep these details so our team can follow up on your enquiry. We do not sell or share them.') +
      (C.privacyUrl ? ' <a href="' + C.privacyUrl + '">' + t('Privacy') + '</a>' : '');

    var T = C.text || {};
    form.append(
      el('span', { class: 'sl-eyebrow', text: T.eyebrow || (realEstate ? 'SPEAK WITH OUR PROPERTY TEAM' : t('YOUR NEXT TRIP STARTS HERE')) }),
      el('h2', { id: 'sl-title', text: T.title || (realEstate ? 'A few details first.' : t('Your details, please.')) }),
      el('div', { class: 'sl-subject', hidden: '' }, [el('span', { text: T.subjectLabel || (realEstate ? 'Your enquiry' : t('You selected')) }), el('strong', { 'data-sl-subject': '' })]),
      field('sl-name', t('Your name'), el('input', { id: 'sl-name', name: 'name', type: 'text', required: '', minlength: '2', maxlength: '100', autocomplete: 'name' })),
      field('sl-phone', t('Phone number'), el('input', { id: 'sl-phone', name: 'phone', type: 'tel', required: '', maxlength: '30', autocomplete: 'tel', inputmode: 'tel' })),
      field('sl-email', t('Email (optional)'), el('input', { id: 'sl-email', name: 'email', type: 'email', maxlength: '200', autocomplete: 'email' })),
      trap,
      el('p', { class: 'sl-error', role: 'alert', hidden: '' }),
      el('button', { type: 'submit', class: 'sl-submit', 'data-sl-submit': '' }),
      el('button', { type: 'submit', class: 'sl-choice sl-alt', 'data-sl-alt': '' }),
      privacy
    );

    // Reuse the server-rendered payment information for every Tuwaiq booking.
    if (C.site === 'tuwaiq') {
      var paymentInfo = document.querySelector('[data-payment-methods]');
      if (paymentInfo) {
        var paymentCopy = paymentInfo.cloneNode(true);
        paymentCopy.className = 'payment-methods payment-methods--compact sl-payments';
        form.append(paymentCopy);
      }
    }

    var arrow = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var done = el('div', { class: 'sl-done', hidden: '' }, [
      el('span', { class: 'sl-eyebrow', text: t('THANK YOU') }),
      el('h2', { 'data-sl-thanks': '' }),
      el('p', { 'data-sl-done-text': '' }),
      el('a', { class: 'sl-submit', 'data-sl-wa': '', target: '_blank', rel: 'noopener', html: '<span>' + t('Continue on WhatsApp') + '</span>' + arrow }),
      el('a', { class: 'sl-choice', 'data-sl-tel': '', href: 'tel:' + (C.phoneTel || ''), html: '<span>' + t('Call us on') + ' <strong dir="ltr">' + (C.phoneDisplay || '') + '</strong></span>' + arrow }),
      el('button', { type: 'button', class: 'sl-link', text: t('Close'), 'data-sl-close': '' })
    ]);
    done.querySelector('[data-sl-close]').addEventListener('click', function () { dialog.close(); });
    // The WhatsApp choice must not be re-intercepted by the link handler below.
    done.querySelector('[data-sl-wa]').setAttribute('data-lead-skip', '');

    dialog.append(closeBtn, form, done);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    form.addEventListener('submit', onSubmit);
    document.body.appendChild(dialog);
  }

  function showError(message) {
    var box = form.querySelector('.sl-error');
    box.textContent = t(message);
    box.hidden = !message;
  }

  // Accept Arabic and Persian digits, and drop the invisible direction marks that come with pasted numbers.
  function normalizePhone(value) {
    return clean(String(value || '')
      .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
      .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) & 15); }), 30);
  }

  function onSubmit(e) {
    e.preventDefault();
    // Which button was pressed: WhatsApp or call. The Enter key presses the first one.
    var way = (e.submitter && e.submitter.getAttribute('data-sl-way')) || (state.callFirst ? 'call' : 'wa');
    var data = new FormData(form);
    if (data.get('company_website')) { dialog.close(); return; } // bot
    // Only name, phone and email are asked. Anything a page already knows (dates or notes from a
    // quote form) is passed along through state.details.
    var d = state.details || {};
    var f = {
      name: clean(data.get('name'), 100),
      phone: normalizePhone(data.get('phone')),
      email: clean(data.get('email'), 200),
      timeframe: clean(d.timeframe, 120),
      travellers: clean(d.travellers, 100),
      interest: clean(d.interest, 100),
      budget: clean(d.budget, 100),
      notes: cleanMultiline(d.notes, 2000),
      subject: state.subject
    };
    var nameOk = f.name.length >= 2;
    var phoneOk = f.phone.replace(/\D/g, '').length >= 7 && /^[+0-9 ()\-.]+$/.test(f.phone);
    var emailOk = !f.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
    // WhatsApp never waits for the form: the chat itself shows the visitor's number. A call needs the details.
    var direct = way === 'wa' && !formOnly;
    if (direct) {
      if (!nameOk) f.name = '';
      if (!emailOk) f.email = '';
    } else {
      if (!nameOk) { showError('Please enter your name.'); form.querySelector('#sl-name').focus(); return; }
      if (!phoneOk) {
        showError('Please enter a valid phone number, including the country code.');
        form.querySelector('#sl-phone').focus();
        return;
      }
      if (!emailOk) { showError('Please check your email address.'); form.querySelector('#sl-email').focus(); return; }
    }
    showError('');

    // With no WhatsApp step, keep what the page had already written for the visitor (trip details, choices).
    if (formOnly && !f.notes && state.waText) f.notes = cleanMultiline(state.waText, 2000);

    writeJson('localStorage', CONTACT_KEY, { name: f.name, phone: f.phone, email: f.email });
    var savedLead = phoneOk ? saveLead(buildRecord(Object.assign({}, f, { name: f.name || 'Not given' }), state.source)) : null;

    var to = routeFor(f);
    if (to) { state.whatsapp = to.whatsapp; state.tel = to.tel; state.telDisplay = to.display; }
    var url = waUrl(composeMessage(f, state.waText), state.whatsapp);
    var done = dialog.querySelector('.sl-done');
    var tel = done.querySelector('[data-sl-tel]');
    if (state.tel) {
      tel.setAttribute('href', 'tel:' + state.tel);
      tel.querySelector('strong').textContent = state.telDisplay || state.tel;
    } else {
      tel.setAttribute('href', 'tel:' + (C.phoneTel || ''));
      tel.querySelector('strong').textContent = C.phoneDisplay || '';
    }
    var waBtn = done.querySelector('[data-sl-wa]');
    waBtn.setAttribute('href', url);
    done.querySelector('[data-sl-thanks]').textContent = f.name ? (AR ? 'شكراً لك، ' : 'Thank you, ') + f.name.split(' ')[0] + '.' : (AR ? 'شكراً لك.' : 'Thank you.');

    var status = done.querySelector('[data-sl-done-text]');
    status.setAttribute('role', 'status');
    status.textContent = t(formOnly ? 'Sending your request...' : (way === 'call' ? 'Starting your call. If nothing happened, tap the number below.' : 'Opening WhatsApp. If it did not open, use the button below.'));
    waBtn.querySelector('span').textContent = t('Continue on WhatsApp');
    // The CSS gives these buttons a display value, so hide them through style as well as the attribute.
    var showDirect = function (show) {
      [[waBtn, show], [tel, show && !formOnly]].forEach(function (p) { p[0].hidden = !p[1]; p[0].style.display = p[1] ? '' : 'none'; });
    };
    showDirect(!formOnly);
    form.hidden = true;
    done.hidden = false;
    dialog.scrollTop = 0;
    (formOnly ? done.querySelector('[data-sl-close]') : way === 'call' ? tel : waBtn).focus();
    // Open straight from the button press, so the browser does not treat it as a pop-up.
    if (formOnly) { /* nothing to open */ } else if (way === 'call') location.href = tel.getAttribute('href');
    else openWhatsApp(url);
    var currentSubmission = {};
    state.submission = currentSubmission;
    if (!savedLead) return;
    var failed = function () {
      showDirect(true);
      status.textContent = t(formOnly
        ? 'We could not confirm your request was saved. Please send it on WhatsApp instead.'
        : 'We could not confirm your enquiry was saved. Please send it on WhatsApp or call us.');
    };
    var timer = setTimeout(function () {
      if (state.submission === currentSubmission) failed();
    }, formOnly ? 20000 : 10000);
    savedLead.then(function (saved) {
      clearTimeout(timer);
      if (state.submission !== currentSubmission) return;
      if (!saved) { failed(); return; }
      showDirect(!formOnly);
      status.textContent = t(formOnly
        ? 'We have your request. A member of our team will call you shortly.'
        : 'Your enquiry has been saved.');
    });
  }

  function open(opts) {
    opts = opts || {};
    if (!dialog) buildDialog();
    state = {
      subject: clean(opts.subject, 300),
      waText: opts.waText || '',
      source: opts.source || 'WhatsApp button',
      details: opts.details || {},
      choose: true,
      callFirst: opts.callFirst === true,
      whatsapp: /^\d{7,15}$/.test(opts.whatsapp || '') ? opts.whatsapp : '',
      tel: clean(opts.tel, 20),
      telDisplay: clean(opts.telDisplay, 30)
    };
    form.reset();
    var arrowIcon = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var main = form.querySelector('[data-sl-submit]');
    var alt = form.querySelector('[data-sl-alt]');
    var setButton = function (button, way, label) {
      button.setAttribute('data-sl-way', way);
      button.innerHTML = '<span>' + t(label) + '</span>' + arrowIcon;
    };
    // Someone who pressed a phone link gets Call first; everyone else gets WhatsApp first.
    if (state.callFirst) {
      setButton(main, 'call', 'Call us now');
      setButton(alt, 'wa', 'Message us on WhatsApp');
    } else {
      setButton(main, 'wa', 'Send on WhatsApp');
      setButton(alt, 'call', 'No WhatsApp? Call us');
    }
    if (formOnly) {
      setButton(main, 'wa', 'Send my request');
      alt.hidden = true;
      alt.style.display = 'none';
    }
    form.hidden = false;
    dialog.querySelector('.sl-done').hidden = true;
    showError('');

    var subjectBox = form.querySelector('.sl-subject');
    subjectBox.hidden = !state.subject;
    form.querySelector('[data-sl-subject]').textContent = state.subject;

    var saved = readJson('localStorage', CONTACT_KEY, {}) || {};
    ['name', 'phone', 'email'].forEach(function (k) { if (saved[k]) form.elements[k].value = saved[k]; });

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    var first = saved.name ? (saved.phone ? form.querySelector('[data-sl-submit]') : form.elements.phone) : form.elements.name;
    if (first && window.matchMedia('(pointer: fine)').matches) first.focus();
  }

  // ---------- Intercept WhatsApp links ----------
  function subjectFromText(text) {
    var m = /(?:enquire about:?|enquire about)\s*(.+?)(?:\.\s*$|\n|$)/i.exec(text || '');
    if (m) return m[1].trim();
    var p = /Planning:\s*(.+)/i.exec(text || '');
    return p ? p[1].trim() : '';
  }

  // The visible text of the button that was clicked, so the sheet shows which button it was.
  function buttonLabel(node, fallback) {
    var t = clean(node.getAttribute('aria-label') || node.textContent, 60);
    return t || fallback;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com/"]');
    if (!a || a.hasAttribute('data-lead-skip') || a.closest('.sl-dialog')) return;
    e.preventDefault();

    var text = '';
    try { text = new URL(a.href).searchParams.get('text') || ''; } catch (err) { text = ''; }
    var ds = a.dataset || {};
    var parent = a.closest('dialog');
    if (parent && parent.open) parent.close();
    open({
      subject: ds.leadSubject || subjectFromText(text),
      waText: text,
      source: ds.leadSource || buttonLabel(a, 'WhatsApp button'),
      whatsapp: numberFromLink(a.href),
      details: {
        timeframe: ds.leadTimeframe || '',
        travellers: ds.leadTravellers || '',
        interest: ds.leadInterest || '',
        budget: ds.leadBudget || '',
        notes: ds.leadNotes || ''
      }
    });
  });

  // Optional (config gateCalls: true): phone links also ask for details first, then offer the call.
  if (C.gateCalls || formOnly) document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!a || a.hasAttribute('data-lead-skip') || a.closest('.sl-dialog')) return;
    e.preventDefault();
    var number = decodeURIComponent(a.getAttribute('href').slice(4)).replace(/[^\d+]/g, '');
    open({
      subject: a.getAttribute('data-lead-subject') || '',
      source: a.getAttribute('data-lead-source') || buttonLabel(a, 'Call button'),
      tel: number,
      callFirst: true,
      telDisplay: clean(a.textContent, 30).match(/[+\d][\d\s-]{6,}/) ? clean(a.textContent, 30).match(/[+\d][\d\s-]{6,}/)[0] : number
    });
  });

  // formOnly or gateEmail: email links collect the lead too.
  if (formOnly || C.gateEmail) document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || a.hasAttribute('data-lead-skip') || a.closest('.sl-dialog')) return;
    e.preventDefault();
    open({ subject: a.getAttribute('data-lead-subject') || '', source: a.getAttribute('data-lead-source') || 'Email link' });
  });

  // Buttons can open the form directly: <button data-lead-open data-lead-subject="...">
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    var b = e.target.closest && e.target.closest('[data-lead-open]');
    if (!b) return;
    e.preventDefault();
    var parent = b.closest('dialog');
    if (parent && parent.open) parent.close();
    // Optional per-button contact (an agent's own WhatsApp and phone): data-lead-whatsapp, data-lead-tel, data-lead-tel-display.
    open({
      subject: b.getAttribute('data-lead-subject') || '',
      source: b.getAttribute('data-lead-source') || buttonLabel(b, 'Book button'),
      choose: true,
      whatsapp: b.getAttribute('data-lead-whatsapp') || '',
      tel: b.getAttribute('data-lead-tel') || '',
      telDisplay: b.getAttribute('data-lead-tel-display') || ''
    });
  });

  window.SiteLeads = { open: open, capture: capture, configured: configured };
  if (document.readyState === 'complete') flushQueue();
  else window.addEventListener('load', flushQueue);
})();
