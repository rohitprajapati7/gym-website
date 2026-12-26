export type EnquiryInterest = 'membership' | 'personal-training' | 'program' | 'trial' | 'other';

/** Payload sent to the enquiry service. Kept flat so it maps cleanly to a future API. */
export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  interest: EnquiryInterest;
  planId?: string;
  programId?: string;
  message: string;
  consent: boolean;
  /** Page the enquiry came from, for future lead attribution. */
  source: string;
}

export type EnquiryResult =
  | { status: 'sent'; reference: string }
  /** Demo mode: validated but intentionally NOT delivered anywhere. */
  | { status: 'demo' }
  | { status: 'error'; message: string };
