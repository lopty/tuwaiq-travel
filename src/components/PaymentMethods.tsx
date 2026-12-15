import { PAYMENT_COPY, PAYMENT_FAQS, PAYMENT_NAMES } from '../data/payments';

export function PaymentMethods({ lang = 'en', dark = false, compact = false }: { lang?: 'en' | 'ar'; dark?: boolean; compact?: boolean }) {
  const copy = PAYMENT_COPY[lang];
  const assets = ['tabby.png', lang === 'ar' ? 'tamara-ar.svg' : 'tamara.svg', 'visa.png', 'mastercard.svg'];
  return <div className={'payment-methods' + (dark ? ' payment-methods--dark' : '') + (compact ? ' payment-methods--compact' : '')} data-payment-methods lang={lang} dir={lang === 'ar' ? 'rtl' : undefined}>
    <p className="payment-methods-heading">{copy.heading}</p>
    <div className="payment-methods-logos" role="list" aria-label={lang === 'ar' ? 'طرق الدفع المقبولة' : 'Accepted payment methods'}>
      {PAYMENT_NAMES.map((name, i) => <span className={'payment-method-logo payment-method-logo--' + name.toLowerCase()} role="listitem" key={name}>
        <img src={'/images/payments/' + assets[i]} alt={name} width={72} height={28} loading="lazy" decoding="async" />
      </span>)}
    </div>
    <p className="payment-methods-summary">{copy.summary}</p>
    <p className="payment-methods-terms">{copy.terms}</p>
    <a className="payment-methods-link" href="/how-booking-works/#payment-options">{copy.link}</a>
  </div>;
}

export function BookingPaymentInfo() {
  return <section id="payment-options" className="booking-payment-info" aria-labelledby="payment-options-heading">
    <h2 id="payment-options-heading">Payment options for your booking</h2>
    <PaymentMethods />
    <div className="booking-payment-questions">{PAYMENT_FAQS.map(faq => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</div>
  </section>;
}
