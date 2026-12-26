import type { GymConfig } from '@/types/config';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  GYM CONFIGURATION
 *  This file plus the files in `src/content/` are everything that changes when
 *  the site is set up for a different gym. Components never hardcode these
 *  values. See README → "Re-branding for a new gym".
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const gymConfig: GymConfig = {
  brand: {
    name: 'CNC FITNESS',
    shortName: 'CNC',
    tagline: 'Strength & Performance Club',
    logo: { type: 'text' },
    colors: {
      accent: '#D4FF3A',
      accentForeground: '#0A0A0B',
    },
    foundedYear: 2014,
  },

  contact: {
    phone: '+91 98765 43210',
    whatsappNumber: '919876543210',
    email: 'hello@ironvale.example',
    address: {
      line1: '2nd Floor, Meridian Arcade',
      line2: '100 Feet Road, jashodanagar',
      city: 'Ahemdabad',
      region: 'Gujarat',
      postalCode: '380026',
      country: 'India',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru',
    // Paste the gym's Google Maps embed URL here ("Share" → "Embed a map").
    mapEmbedUrl: undefined,
  },

  hours: [
    { days: 'Monday – Friday', hours: '5:30 AM – 10:30 PM' },
    { days: 'Saturday', hours: '6:00 AM – 9:00 PM' },
    { days: 'Sunday', hours: '7:00 AM – 1:00 PM' },
  ],

  social: [
    { platform: 'instagram', url: 'https://instagram.com/', label: 'Instagram' },
    { platform: 'facebook', url: 'https://facebook.com/', label: 'Facebook' },
    { platform: 'youtube', url: 'https://youtube.com/', label: 'YouTube' },
  ],

  seo: {
    siteUrl: 'https://cnc.example',
    titleTemplate: '%s | cnc',
    defaultTitle: 'cnc — Premium Strength & Fitness Club',
    defaultDescription:
      'Coach-led strength, conditioning and personal training in a premium, fully equipped gym. Book a free trial session today.',
    ogImage: '/og-image.jpg',
  },

  locale: {
    locale: 'en-IN',
    currency: 'INR',
  },

  features: {
    demoMode: true,
    floatingWhatsApp: true,
    paymentProvider: 'none',
  },
};
