import type { SiteContent } from '@/types/content';
import { facilities } from './facilities';
import { faqs, membershipFaqs } from './faqs';
import { about, home, pageHeroes } from './pages';
import { planInclusions, plans } from './plans';
import { programs } from './programs';
import { stats } from './stats';
import { testimonials } from './testimonials';
import { trainers } from './trainers';

export { amenities } from './facilities';

/**
 * Single entry point for all site content. Components read from here only, so
 * content can later move to a CMS or API by changing this one module.
 */
export const content: SiteContent = {
  home,
  about,
  pageHeroes,
  programs,
  plans,
  planInclusions,
  trainers,
  testimonials,
  facilities,
  faqs,
  membershipFaqs,
  stats,
};

export const findPlan = (id: string | null | undefined) => content.plans.find((p) => p.id === id);
export const findProgram = (id: string | null | undefined) => content.programs.find((p) => p.id === id);
