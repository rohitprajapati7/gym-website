import type { Faq } from '@/types/content';

export const faqs: Faq[] = [
  {
    id: 'beginners',
    question: 'I have never trained before. Is this gym right for me?',
    answer:
      'Absolutely. Every new member starts with a free fitness assessment and an introduction to the gym floor. Our coaches build your plan around your current level, so you never have to guess.',
  },
  {
    id: 'trial',
    question: 'Can I try the gym before joining?',
    answer:
      'Yes. Send us an enquiry or a WhatsApp message to book a free trial session. You will get a tour, a short assessment and a coached workout.',
  },
  {
    id: 'personal-training',
    question: 'Is personal training included in membership?',
    answer:
      'Half-Yearly and Annual plans include complimentary personal training sessions. Additional one-to-one sessions can be added to any plan.',
  },
  {
    id: 'crowding',
    question: 'How busy does the gym get?',
    answer:
      'We cap membership numbers to keep the floor comfortable. Peak times are usually 6–9 AM and 6–9 PM; mid-morning and afternoon are very quiet.',
  },
  {
    id: 'what-to-bring',
    question: 'What should I bring to my first session?',
    answer:
      'Comfortable training clothes, clean indoor shoes, a water bottle and a towel. Lockers and showers are available on site.',
  },
];

export const membershipFaqs: Faq[] = [
  {
    id: 'freeze',
    question: 'Can I pause my membership?',
    answer:
      'Half-Yearly and Annual plans include a freeze option for travel, illness or other breaks. Just let the front desk know in advance.',
  },
  {
    id: 'payment',
    question: 'How do I pay for my membership?',
    answer:
      'Send an enquiry or message us on WhatsApp and our team will confirm your plan and share payment options. Online payment will be available soon.',
  },
  {
    id: 'upgrade',
    question: 'Can I upgrade my plan later?',
    answer:
      'Yes. You can upgrade at any time and we will adjust the price for the time remaining on your current plan.',
  },
  {
    id: 'refund',
    question: 'What is the cancellation policy?',
    answer:
      'Memberships are non-refundable once started, but can be frozen or transferred according to the plan terms. Ask our team for full details.',
  },
];
