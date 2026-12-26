import { gymConfig } from '@/config/gym.config';
import { whatsappTemplates } from '@/content/whatsapp';

export type WhatsAppIntent = keyof typeof whatsappTemplates;

export interface WhatsAppContext {
  intent?: WhatsAppIntent;
  planName?: string;
  programName?: string;
  /** Overrides the template entirely. */
  message?: string;
}

export function buildWhatsAppMessage({ intent = 'general', planName, programName, message }: WhatsAppContext = {}) {
  if (message) return message;
  if (intent === 'membership' && !planName) return whatsappTemplates.general;
  if (intent === 'program' && !programName) return whatsappTemplates.general;
  return whatsappTemplates[intent].replace('{plan}', planName ?? '').replace('{program}', programName ?? '');
}

/** Returns a `wa.me` click-to-chat link with a pre-filled message. */
export function getWhatsAppLink(context: WhatsAppContext = {}) {
  const text = encodeURIComponent(buildWhatsAppMessage(context));
  return `https://wa.me/${gymConfig.contact.whatsappNumber}?text=${text}`;
}

export const isWhatsAppEnabled = () => Boolean(gymConfig.contact.whatsappNumber);
