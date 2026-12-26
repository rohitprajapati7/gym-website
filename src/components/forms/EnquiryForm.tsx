import { useEffect, useMemo, useRef, useState, type FormEvent, type Ref } from 'react';
import { CircleCheck, Info, MessageCircle, RotateCcw, TriangleAlert } from 'lucide-react';
import { content, findPlan, findProgram } from '@/content';
import { enquiryService } from '@/services/enquiry';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useForm, type ValidationSchema } from '@/hooks/useForm';
import type { EnquiryInterest, EnquiryPayload } from '@/types/enquiry';
import { email, isTrue, maxLength, minLength, phone, required } from '@/utils/validators';
import { Button, ButtonAnchor } from '@/components/ui/Button';
import { CheckboxField, SelectField, TextAreaField, TextField } from '@/components/ui/FormField';
import { Spinner } from '@/components/ui/Spinner';

const interestOptions: { value: EnquiryInterest; label: string }[] = [
  { value: 'trial', label: 'Book a free trial' },
  { value: 'membership', label: 'Membership' },
  { value: 'personal-training', label: 'Personal training' },
  { value: 'program', label: 'A specific program' },
  { value: 'other', label: 'Something else' },
];

const isInterest = (v: string | null): v is EnquiryInterest => interestOptions.some((o) => o.value === v);

type FormValues = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  planId: string;
  programId: string;
  message: string;
  consent: boolean;
};

const schema: ValidationSchema<FormValues> = {
  name: [required('Please enter your name.'), minLength(2), maxLength(80)],
  phone: [required('Please enter your phone number.'), phone()],
  email: [email()],
  interest: [required('Please choose what you are interested in.')],
  message: [maxLength(1000)],
  consent: [isTrue('Please confirm we can contact you about your enquiry.')],
};

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'demo' | 'sent'; payload: EnquiryPayload; reference?: string }
  | { status: 'error'; message: string };

interface EnquiryFormProps {
  /** Pre-selection, usually from the URL (?interest=&plan=&program=). */
  initialInterest?: string | null;
  initialPlanId?: string | null;
  initialProgramId?: string | null;
  source: string;
}

export function EnquiryForm({ initialInterest, initialPlanId, initialProgramId, source }: EnquiryFormProps) {
  const initialValues = useMemo<FormValues>(() => {
    const plan = findPlan(initialPlanId);
    const program = findProgram(initialProgramId);
    const requested = initialInterest ?? null;
    const interest = isInterest(requested) ? requested : plan ? 'membership' : program ? 'program' : '';
    return {
      name: '',
      phone: '',
      email: '',
      interest,
      planId: plan?.id ?? '',
      programId: program?.id ?? '',
      message: '',
      consent: false,
    };
  }, [initialInterest, initialPlanId, initialProgramId]);

  const form = useForm(initialValues, schema);
  const { values, setValue, handleBlur, error } = form;
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' });
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const done = submit.status === 'demo' || submit.status === 'sent';

  useEffect(() => {
    if (done) resultRef.current?.focus();
  }, [done]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = form.validateAll();
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const payload: EnquiryPayload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      interest: values.interest as EnquiryInterest,
      planId: values.interest === 'membership' ? values.planId || undefined : undefined,
      programId: values.interest === 'program' ? values.programId || undefined : undefined,
      message: values.message.trim(),
      consent: values.consent,
      source,
    };

    setSubmit({ status: 'submitting' });
    const result = await enquiryService.submit(payload);
    if (result.status === 'error') setSubmit({ status: 'error', message: result.message });
    else
      setSubmit({ status: result.status, payload, reference: result.status === 'sent' ? result.reference : undefined });
  };

  const startOver = () => {
    form.reset();
    setSubmit({ status: 'idle' });
  };

  if (done) {
    return <EnquiryResult ref={resultRef} state={submit} onReset={startOver} />;
  }

  const submitting = submit.status === 'submitting';
  const bind = (key: 'name' | 'phone' | 'email' | 'message') => ({
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValue(key, e.target.value),
    onBlur: () => handleBlur(key),
    error: error(key),
  });

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-describedby={enquiryService.mode === 'demo' ? 'enquiry-note' : undefined}
      className="grid gap-6"
    >
      {enquiryService.mode === 'demo' && (
        <p
          id="enquiry-note"
          className="flex gap-3 rounded-xs border border-line-strong bg-ink-850 p-4 text-sm text-mute"
        >
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            <strong className="font-semibold text-bone">Demo form.</strong> Enquiries are validated but not sent
            anywhere yet. For a real response, use WhatsApp or call us.
          </span>
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" {...bind('name')} />
        <TextField label="Phone" required type="tel" inputMode="tel" autoComplete="tel" {...bind('phone')} />
      </div>
      <TextField label="Email" type="email" autoComplete="email" {...bind('email')} />

      <SelectField
        label="I'm interested in"
        required
        name="interest"
        value={values.interest}
        onChange={(e) => setValue('interest', e.target.value)}
        onBlur={() => handleBlur('interest')}
        error={error('interest')}
      >
        <option value="" disabled>
          Choose an option
        </option>
        {interestOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </SelectField>

      {values.interest === 'membership' && content.plans.length > 0 && (
        <SelectField
          label="Membership plan"
          name="planId"
          value={values.planId}
          onChange={(e) => setValue('planId', e.target.value)}
        >
          <option value="">Not sure yet</option>
          {content.plans.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </SelectField>
      )}

      {values.interest === 'program' && content.programs.length > 0 && (
        <SelectField
          label="Program"
          name="programId"
          value={values.programId}
          onChange={(e) => setValue('programId', e.target.value)}
        >
          <option value="">Not sure yet</option>
          {content.programs.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </SelectField>
      )}

      <TextAreaField
        label="Message"
        rows={4}
        placeholder="Your goals, preferred training times or any questions"
        {...bind('message')}
      />

      <CheckboxField
        name="consent"
        checked={values.consent}
        onChange={(e) => setValue('consent', e.target.checked)}
        onBlur={() => handleBlur('consent')}
        error={error('consent')}
        label="I agree to be contacted by phone, email or WhatsApp about this enquiry."
      />

      {submit.status === 'error' && (
        <p role="alert" className="flex gap-3 rounded-xs border border-danger/40 bg-danger/10 p-4 text-sm text-bone">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
          {submit.message}
        </p>
      )}

      <div>
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          arrow={!submitting}
          icon={submitting ? <Spinner /> : undefined}
          className="w-full sm:w-auto"
        >
          {submitting ? 'Sending…' : 'Send enquiry'}
        </Button>
        <p aria-live="polite" className="sr-only">
          {submitting ? 'Sending your enquiry' : ''}
        </p>
      </div>
    </form>
  );
}

interface EnquiryResultProps {
  ref: Ref<HTMLDivElement>;
  state: Extract<SubmitState, { status: 'demo' | 'sent' }>;
  onReset: () => void;
}

function buildWhatsAppSummary(payload: EnquiryPayload) {
  const plan = findPlan(payload.planId);
  const program = findProgram(payload.programId);
  const interest = interestOptions.find((o) => o.value === payload.interest)?.label;
  return [
    `Hi! My name is ${payload.name}.`,
    `I'm interested in: ${interest}${plan ? ` (${plan.name} plan)` : ''}${program ? ` (${program.title})` : ''}.`,
    payload.message && `Message: ${payload.message}`,
    `Phone: ${payload.phone}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function EnquiryResult({ ref, state, onReset }: EnquiryResultProps) {
  const isDemo = state.status === 'demo';
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-xs border border-line-strong bg-ink-900 p-7 focus:outline-none sm:p-9"
    >
      {isDemo ? (
        <Info aria-hidden="true" className="size-8 text-accent" />
      ) : (
        <CircleCheck aria-hidden="true" className="size-8 text-success" />
      )}
      <h3 className="font-display-tight mt-5 text-display-sm">
        {isDemo ? 'Demo: enquiry not sent' : 'Enquiry received'}
      </h3>
      <p className="mt-4 leading-relaxed text-mute">
        {isDemo ? (
          <>
            Thanks, {state.payload.name}. Your details passed validation, but this is a demo website, so{' '}
            <strong className="font-semibold text-bone">nothing was sent</strong>. To reach the team now, send the same
            enquiry on WhatsApp.
          </>
        ) : (
          <>
            Thanks, {state.payload.name}. Our team will contact you shortly
            {state.reference ? ` (reference ${state.reference})` : ''}.
          </>
        )}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {isDemo && (
          <ButtonAnchor
            href={getWhatsAppLink({ message: buildWhatsAppSummary(state.payload) })}
            variant="whatsapp"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            Send on WhatsApp
          </ButtonAnchor>
        )}
        <Button variant="secondary" onClick={onReset} icon={<RotateCcw aria-hidden="true" className="size-4" />}>
          New enquiry
        </Button>
      </div>
    </div>
  );
}
