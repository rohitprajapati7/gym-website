import type { Stat } from '@/types/content';

export const stats: Stat[] = [
  { id: 'members', value: 1200, suffix: '+', label: 'Active members', isSample: true },
  { id: 'coaches', value: 15, label: 'Certified coaches', isSample: true },
  { id: 'years', value: 10, suffix: '+', label: 'Years of coaching', isSample: true },
  { id: 'classes', value: 25, suffix: '+', label: 'Classes every week', isSample: true },
];
