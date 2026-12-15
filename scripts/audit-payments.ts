import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getAllStaticRoutes, resolveRoute } from '../src/data/routes';
import { PAYMENT_NAMES, PAYMENT_FAQS } from '../src/data/payments';

// Check the delivered HTML: payment information must be discoverable without JS.
const routes = getAllStaticRoutes();
const details = new Set(['package-detail', 'destination-detail', 'service-detail', 'buyer-query', 'uae-hotel', 'uae-experience', 'uae-attraction', 'ar-hotel', 'ar-experience', 'ar-attraction', 'ar-saudi']);
let bookingPages = 0;
for (const route of routes) {
  const html = fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
  const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(footer, `${route}: missing footer`);
  for (const name of PAYMENT_NAMES) assert.ok(footer.includes(`alt="${name}"`), `${route}: missing ${name} footer logo`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const agency = schemas.find(schema => schema['@type'] === 'TravelAgency');
  assert.deepEqual(agency?.acceptedPaymentMethod, [...PAYMENT_NAMES], `${route}: payment methods missing from agency schema`);
  for (const schema of schemas.filter(schema => schema['@type'] === 'TouristTrip')) assert.deepEqual(schema.offers.acceptedPaymentMethod, [...PAYMENT_NAMES], `${route}: package offer payment methods`);
  if (details.has(resolveRoute(route).kind)) {
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
    assert.ok(main.includes('data-payment-methods'), `${route}: payment information missing beside booking content`);
    bookingPages++;
  }
  if (route === '/how-booking-works/') {
    const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
    assert.deepEqual(faq.mainEntity.map((item: { name: string }) => item.name), PAYMENT_FAQS.map(item => item.question));
    assert.ok(html.includes('id="payment-options"'));
  }
}
const llms = fs.readFileSync('dist/llms.txt', 'utf8');
for (const name of PAYMENT_NAMES) assert.ok(llms.includes(name));
assert.ok(llms.includes('eligibility and provider approval'));
console.log(`Payment audit passed: ${routes.length} crawlable pages, ${bookingPages} booking/detail pages, agency and package schemas, payment FAQs and llms.txt.`);
