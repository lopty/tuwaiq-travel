/*
 * Lead capture settings for tuwaiq.ae.
 * endpoint: the Google Apps Script "Web app URL" (ends in /exec). See docs/leads-setup.md.
 * The same Google Sheet collects leads from albaselrealestate.ae (site: 'albasel').
 */
window.SITE_LEADS = {
  endpoint: 'https://script.google.com/macros/s/AKfycbzDsPvfWdSRDKFRTof__oSqUFQlhv1INbblCZhMuyKGceKnq2C22r9qZGk2yhhzU6LcQQ/exec',
  site: 'tuwaiq',
  siteName: 'Tuwaiq Travel',
  kind: 'travel',
  // Visitors fill in the form first, then get WhatsApp and Call buttons for the person handling their trip.
  gateCalls: true,
  gateEmail: true,
  // Keep these two word lists the same as in ABRE server/leadDistribution.ts.
  routing: {
    main: { whatsapp: '971544608771', tel: '+971544608771', display: '+971 54 460 8771' },
    shared: { whatsapp: '971508888542', tel: '+971508888542', display: '+971 50 888 8542' },
    sharedWords: '\\b(vip|concierge|inbound|destinations/uae|usa|united states|america|american|canada|europe|european|schengen|uk|united kingdom|britain|london|france|paris|italy|rome|spain|switzerland|germany|austria|vienna|greece|netherlands|amsterdam|portugal|belgium|prague|czech|hungary|budapest)\\b',
    mainWords: '\\b(georgia|tbilisi|batumi|azerbaijan|baku|armenia|yerevan|turkey|turkiye|istanbul)\\b|t\u00fcrkiye'
  },
  whatsapp: '971544608771',
  greeting: 'Hi, I am from your website.',
  phoneDisplay: '+971 54 460 8771',
  phoneTel: '+971544608771',
  privacyUrl: '/privacy/',
  sites: { tuwaiq: 'Tuwaiq Travel', albasel: 'Al Basel Real Estate' }
};
