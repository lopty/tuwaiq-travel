// Accepted payment methods confirmed by Tuwaiq. Provider approval is booking-specific.
export const PAYMENT_NAMES = ['Tabby', 'Tamara', 'Visa', 'Mastercard'] as const;
export const PAYMENT_COPY = {
  en: {
    heading: 'Flexible ways to pay',
    summary: 'Pay with Tabby, Tamara, Visa or Mastercard.',
    terms: 'Tabby and Tamara are subject to eligibility and provider approval. Your consultant confirms the options available for your booking.',
    link: 'Booking and payment details',
  },
  ar: {
    heading: 'خيارات دفع مرنة',
    summary: 'يمكنك الدفع عبر تابي أو تمارا أو بطاقات فيزا وماستركارد.',
    terms: 'تخضع تابي وتمارا لشروط الأهلية وموافقة مقدم الخدمة. يؤكد مستشار السفر خيارات الدفع المتاحة لحجزك.',
    link: 'تفاصيل الحجز والدفع',
  },
};
export const PAYMENT_FAQS = [
  { question: 'Can I pay for my booking with Tabby, Tamara, Visa or Mastercard?', answer: 'Yes. Tuwaiq Travel accepts payment by Tabby, Tamara, Visa and Mastercard for bookings arranged through our team. Your consultant confirms availability, the final quote and the payment options for your booking before you pay.' },
  { question: 'Are Tabby and Tamara available for every booking?', answer: 'Tabby and Tamara are subject to customer eligibility, provider approval and the conditions of your booking. Ask your Tuwaiq consultant to confirm the available payment options and terms for your quote.' },
  { question: 'Do I pay on the website when I request a booking?', answer: 'No. The website starts your booking enquiry. Our team confirms availability, your final itinerary, price and payment arrangements before you make a payment.' },
];
