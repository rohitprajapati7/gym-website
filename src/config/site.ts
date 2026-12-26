/** Route paths. Use these constants instead of string literals in components. */
export const paths = {
  home: '/',
  about: '/about',
  programs: '/programs',
  membership: '/membership',
  trainers: '/trainers',
  contact: '/contact',
} as const;

export const navItems = [
  { label: 'About', to: paths.about },
  { label: 'Programs', to: paths.programs },
  { label: 'Membership', to: paths.membership },
  { label: 'Trainers', to: paths.trainers },
  { label: 'Contact', to: paths.contact },
] as const;

/** Builds a contact URL that pre-fills the enquiry form. */
export function contactHref(params: { plan?: string; program?: string; interest?: string } = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && search.set(k, v));
  const qs = search.toString();
  return `${paths.contact}${qs ? `?${qs}` : ''}#enquiry`;
}
