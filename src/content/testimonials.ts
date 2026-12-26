import type { Testimonial } from '@/types/content';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Rahul S.',
    meta: 'Member since 2021 · Strength programme',
    quote:
      'I had trained on and off for years without a plan. Six months here and my deadlift went from 80 to 160 kg. The coaching is on another level.',
    rating: 5,
    isSample: true,
  },
  {
    id: 't2',
    name: 'Priya K.',
    meta: 'Member since 2022 · Weight loss',
    quote:
      'The coaches never made me feel out of place as a beginner. I lost 14 kg, but honestly the bigger change is how confident I feel walking onto the gym floor.',
    rating: 5,
    isSample: true,
  },
  {
    id: 't3',
    name: 'Daniel M.',
    meta: 'Member since 2023 · Personal training',
    quote:
      'Spotless equipment, never overcrowded, and a coach who actually remembers my injury history. Worth every rupee.',
    rating: 5,
    isSample: true,
  },
];
