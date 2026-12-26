import type { AboutContent, HomeContent, PageHeroContent, PageKey } from '@/types/content';
import { responsiveImage } from '@/utils/image';

const banner = (file: string, alt: string) => responsiveImage(`/images/banners/${file}`, [1280, 2000], [21, 9], alt);

export const home: HomeContent = {
  hero: {
    eyebrow: 'Strength & Performance Club',
    headline: [{ text: 'Train with' }, { text: 'purpose.' }, { text: 'Get stronger.', accent: true }],
    subheadline:
      'Coach-led strength, conditioning and personal training in a premium gym built for people who want real results.',
    image: responsiveImage(
      '/images/hero/home',
      [1280, 2400],
      [16, 9],
      'Athlete preparing to deadlift a loaded barbell in a dark gym',
    ),
  },
  intro: {
    eyebrow: 'Who we are',
    title: 'Not a gym you visit. A club you belong to.',
    body: [
      'We built this club for people who are serious about getting better — whether that means your first push-up or your heaviest squat.',
      'Every member gets a real plan, real coaching and an environment that makes showing up the easy part.',
    ],
    image: responsiveImage('/images/about/story', [640, 1280], [4, 5], 'Athlete performing a pull-up on a power rack'),
  },
  marquee: ['Strength', 'Conditioning', 'Personal Training', 'Hypertrophy', 'Mobility', 'Group Classes'],
  cta: {
    title: 'Your first session is on us.',
    body: 'Book a free trial, meet a coach and get a personalised plan. No pressure, no commitment.',
    image: responsiveImage('/images/banners/cta', [1280, 2000], [16, 9], 'Athlete lifting a barbell from the floor'),
  },
};

export const about: AboutContent = {
  story: {
    title: 'Built by coaches, for people who want to train properly.',
    body: [
      'We started with a simple frustration: too many gyms sell access to equipment and leave members to figure the rest out alone.',
      'So we built the opposite. A club with qualified coaches on the floor all day, structured programs for every goal and a community that holds each other to a higher standard.',
      'Today our members range from complete beginners to competitive athletes — and every one of them trains with a plan.',
    ],
    image: responsiveImage('/images/about/story', [640, 1280], [4, 5], 'Athlete performing a pull-up on a power rack'),
  },
  mission:
    'To make expert coaching the standard, not the upgrade — so that everyone who walks through our doors leaves stronger than they arrived.',
  philosophy: {
    title: 'Our training philosophy',
    image: responsiveImage(
      '/images/about/philosophy',
      [1280, 2000],
      [16, 9],
      'Athlete preparing for a heavy barbell lift',
    ),
    pillars: [
      {
        title: 'Strength first',
        description: 'Strength is the foundation of health, performance and confidence. Every program is built on it.',
        icon: 'dumbbell',
      },
      {
        title: 'Coached, not guessed',
        description: 'Clear progressions, sound technique and a coach who adjusts the plan as you improve.',
        icon: 'target',
      },
      {
        title: 'Consistency wins',
        description: 'Sustainable habits beat short bursts of motivation. We help you show up, week after week.',
        icon: 'calendar-check',
      },
    ],
  },
  highlights: [
    {
      title: 'Premium equipment',
      description: 'Commercial-grade racks, plates and machines from leading brands.',
      icon: 'trophy',
    },
    {
      title: 'Qualified coaches',
      description: 'Internationally certified coaches with years of experience.',
      icon: 'shield-check',
    },
    {
      title: 'Structured programs',
      description: 'Proven programs for strength, muscle, fat loss and fitness.',
      icon: 'activity',
    },
    {
      title: 'Never overcrowded',
      description: 'Capped membership keeps the floor comfortable at peak times.',
      icon: 'users',
    },
  ],
  reasons: [
    { title: 'A plan from day one', description: 'Free assessment and a personalised program the day you join.' },
    {
      title: 'Coaching included',
      description: 'Coaches on the floor to correct form and answer questions — at no extra cost.',
    },
    {
      title: 'Results you can measure',
      description: 'Regular check-ins so you can see your progress, not just feel it.',
    },
    { title: 'A community that shows up', description: 'Members who push each other and celebrate every PR together.' },
  ],
};

export const pageHeroes: Record<PageKey, PageHeroContent> = {
  about: {
    eyebrow: 'About us',
    title: 'Stronger, together.',
    description: 'The story, the standards and the people behind the club.',
    image: banner('about', 'Athlete standing over a loaded barbell in a dark gym'),
  },
  programs: {
    eyebrow: 'Programs',
    title: 'Find your program.',
    description: 'Structured, coach-led training for every goal and every level.',
    image: banner('programs', 'Athlete lifting a dumbbell from the rack'),
  },
  membership: {
    eyebrow: 'Membership',
    title: 'Invest in yourself.',
    description: 'Simple plans with everything you need to train well. No hidden fees.',
    image: banner('membership', 'Rows of dumbbells on a rack'),
  },
  trainers: {
    eyebrow: 'Our coaches',
    title: 'Coached by the best.',
    description: 'Certified specialists who care about your progress as much as you do.',
    image: banner('trainers', 'Athlete performing a heavy barbell squat'),
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Start today.',
    description: 'Book a free trial, ask about membership or just come and say hello.',
    image: banner('contact', 'Athlete with chalked hands next to a loaded barbell'),
  },
};
