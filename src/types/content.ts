import type { IconName, ImageAsset, MaybeSample } from './common';

export type PlanId = string;

export interface Price extends MaybeSample {
  /** Amount in major units (e.g. rupees), not paise. */
  amount: number;
  /** Optional higher reference price to show a saving. */
  compareAt?: number;
}

export interface MembershipPlan {
  /** Stable identifier shared with payments and any future backend. */
  id: PlanId;
  name: string;
  durationMonths: number;
  /** Short line under the plan name, e.g. "Best for getting started". */
  summary: string;
  price: Price;
  features: string[];
  featured?: boolean;
  badge?: string;
}

export interface Program {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: IconName;
  image: ImageAsset;
  highlights: string[];
  featured?: boolean;
}

export interface Trainer extends MaybeSample {
  id: string;
  name: string;
  role: string;
  specializations: string[];
  experienceYears: number;
  bio: string;
  image: ImageAsset;
  certifications?: string[];
  featured?: boolean;
}

export interface Testimonial extends MaybeSample {
  id: string;
  name: string;
  /** e.g. "Member since 2022 · Lost 14 kg" */
  meta: string;
  quote: string;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  image?: ImageAsset;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface Stat extends MaybeSample {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface Feature {
  title: string;
  description: string;
  icon?: IconName;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    /** Each entry renders on its own line; the `accent` line is highlighted. */
    headline: { text: string; accent?: boolean }[];
    subheadline: string;
    image: ImageAsset;
  };
  intro: { eyebrow: string; title: string; body: string[]; image: ImageAsset };
  marquee: string[];
  cta: { title: string; body: string; image: ImageAsset };
}

export interface AboutContent {
  story: { title: string; body: string[]; image: ImageAsset };
  mission: string;
  philosophy: { title: string; image: ImageAsset; pillars: Feature[] };
  highlights: Feature[];
  reasons: Feature[];
}

export interface PageHeroContent {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export type PageKey = 'about' | 'programs' | 'membership' | 'trainers' | 'contact';

export interface SiteContent {
  home: HomeContent;
  about: AboutContent;
  pageHeroes: Record<PageKey, PageHeroContent>;
  programs: Program[];
  plans: MembershipPlan[];
  planInclusions: string[];
  trainers: Trainer[];
  testimonials: Testimonial[];
  facilities: Facility[];
  faqs: Faq[];
  membershipFaqs: Faq[];
  stats: Stat[];
}
