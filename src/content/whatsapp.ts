import { gymConfig } from '@/config/gym.config';

const gym = gymConfig.brand.name;

/** Pre-filled WhatsApp message templates. `{plan}` and `{program}` are replaced at runtime. */
export const whatsappTemplates = {
  general: `Hi ${gym}! I'd like to know more about the gym.`,
  trial: `Hi ${gym}! I'd like to book a free trial session.`,
  membership: `Hi ${gym}! I'm interested in the {plan} membership. Could you share the details?`,
  program: `Hi ${gym}! I'm interested in the {program} program. Could you tell me more?`,
  'personal-training': `Hi ${gym}! I'd like to know more about personal training.`,
} as const;
