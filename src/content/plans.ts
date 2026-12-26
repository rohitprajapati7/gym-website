import type { MembershipPlan } from '@/types/content';

/**
 * Membership plans. `id` values are stable keys for payments and any future backend:
 * do not rename them once the site is live. Prices are in major currency units.
 */
export const plans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    durationMonths: 1,
    summary: 'Try us out with full access and no long commitment.',
    price: { amount: 2499, isSample: true },
    features: [
      'Full gym floor access',
      'Locker & shower facilities',
      'Free fitness assessment',
      '2 group classes per week',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    durationMonths: 3,
    summary: 'Enough time to build a habit and see real change.',
    price: { amount: 6499, compareAt: 7497, isSample: true },
    features: [
      'Everything in Monthly',
      'Unlimited group classes',
      'Monthly progress check-in',
      'Personalised workout plan',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    durationMonths: 6,
    summary: 'Our most popular plan for committed progress.',
    price: { amount: 11999, compareAt: 14994, isSample: true },
    features: [
      'Everything in Quarterly',
      '2 personal training sessions',
      'Nutrition habit consultation',
      '1 month freeze option',
      'Guest passes ×2',
    ],
    featured: true,
    badge: 'Most popular',
  },
  {
    id: 'annual',
    name: 'Annual',
    durationMonths: 12,
    summary: 'The best value for members who are in it for the long run.',
    price: { amount: 19999, compareAt: 29988, isSample: true },
    features: [
      'Everything in Half-Yearly',
      '4 personal training sessions',
      'Quarterly body composition scans',
      '2 month freeze option',
      'Member merchandise pack',
    ],
    badge: 'Best value',
  },
];

/** Benefits shared by every plan. */
export const planInclusions: string[] = [
  'No joining fee during launch',
  'Access during all opening hours',
  'Free Wi-Fi, lockers and showers',
  'Coach on the floor at all times',
];
