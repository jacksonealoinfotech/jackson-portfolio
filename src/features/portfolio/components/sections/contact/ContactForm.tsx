import { ArrowUpRight, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type SubmitEvent, useId, useState } from 'react';

import { WhatsAppIcon } from '@/features/portfolio/components/ui/Icons';
import { siteConfig, whatsappLink } from '@/features/portfolio/config/site';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn } from '@/features/portfolio/lib/utils';
import {
  type ContactErrors,
  type ContactPayload,
  validateContact,
} from '@/features/portfolio/lib/validation';

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '', company: '' };

/** Enquiries go to WhatsApp with the form contents pre-filled; email stays available as an alternative. */
function enquiryText(v: ContactPayload): string {
  return [
    `Hi! I'm ${v.name.trim()}.`,
    `Subject: ${v.subject.trim()}`,
    '',
    v.message.trim(),
    '',
    `Email: ${v.email.trim()}`,
  ].join('\n');
}

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof ContactPayload) => (v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: keyof ContactPayload) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContact(values));
  };

  const whatsappHref = whatsappLink(enquiryText(values));
  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(values.subject || 'Project enquiry')}&body=${encodeURIComponent(
    values.message ? `${values.message}\n\n— ${values.name}` : '',
  )}`;

  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Bots fill the hidden honeypot field: pretend success, send nothing.
    if (!values.company) {
      window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    }
    // Keep the draft: we can't tell whether WhatsApp opened or the message was actually sent.
    setSent(true);
  }

  function startOver() {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setSent(false);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex min-h-[34rem] flex-col items-center justify-center text-center"
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- <output> cannot contain headings
            role="status"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
              className="grid size-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-400 ring-1 ring-emerald-400/40"
            >
              <WhatsAppIcon className="size-7" />
            </motion.span>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em]">One more step</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              Your message isn&apos;t sent until you press send in WhatsApp. If it didn&apos;t open,{' '}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className="text-fg underline underline-offset-4 hover:text-sky"
              >
                open it again
              </a>{' '}
              or email{' '}
              <a href={mailto} className="text-fg underline underline-offset-4 hover:text-sky">
                {siteConfig.email}
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted">
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                }}
                className="underline decoration-line-strong underline-offset-4 hover:text-fg"
              >
                Edit message
              </button>
              <button
                type="button"
                onClick={startOver}
                className="underline decoration-line-strong underline-offset-4 hover:text-fg"
              >
                Start a new message
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            <Field
              label="Name"
              name="name"
              value={values.name}
              onChange={set('name')}
              onBlur={blur('name')}
              error={touched.name ? errors.name : undefined}
              autoComplete="name"
            />
            <Field
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={set('email')}
              onBlur={blur('email')}
              error={touched.email ? errors.email : undefined}
              autoComplete="email"
            />
            <Field
              className="sm:col-span-2"
              label="Subject"
              name="subject"
              value={values.subject}
              onChange={set('subject')}
              onBlur={blur('subject')}
              error={touched.subject ? errors.subject : undefined}
            />
            <Field
              className="sm:col-span-2"
              label="Project description"
              name="message"
              multiline
              value={values.message}
              onChange={set('message')}
              onBlur={blur('message')}
              error={touched.message ? errors.message : undefined}
              hint={`${values.message.trim().length}/5000`}
            />

            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  name="company"
                  value={values.company}
                  onChange={(e) => {
                    set('company')(e.target.value);
                  }}
                />
              </label>
            </div>

            <div className="flex flex-col-reverse items-start gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={mailto}
                className="flex items-center gap-2 text-xs text-subtle transition-colors hover:text-fg"
              >
                <Mail className="size-3.5" /> Prefer email? {siteConfig.email}
              </a>
              <button
                type="submit"
                className="group relative inline-flex h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-fg px-8 text-sm font-semibold text-ink-950 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-wait disabled:opacity-80 sm:w-auto"
                data-cursor="hover"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-violet-soft/0 via-violet-soft/40 to-violet-soft/0 transition-transform duration-1000 group-hover:translate-x-full"
                />
                <WhatsAppIcon className="size-4" />
                Send via WhatsApp
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FieldProps {
  label: string;
  name: keyof ContactPayload;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  type?: string;
  multiline?: boolean;
  className?: string;
  autoComplete?: string;
  hint?: string;
}

function Field({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  multiline,
  className,
  autoComplete,
  hint,
}: FieldProps) {
  const id = useId();
  const errId = `${id}-error`;
  const base = cn(
    'peer w-full rounded-2xl border bg-ink-950/60 px-4 pt-7 pb-3 text-[15px] text-fg outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-transparent',
    'focus:border-violet/70 focus:bg-ink-900 focus:shadow-[0_0_0_4px_rgba(139,92,246,0.12)] focus-visible:outline-none',
    error ? 'border-rose-400/60' : 'border-line hover:border-line-strong',
  );
  const shared = {
    id,
    name,
    value,
    placeholder: label,
    onChange: (e: { target: { value: string } }) => {
      onChange(e.target.value);
    },
    onBlur,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errId : undefined,
    required: true,
  };

  return (
    <div className={cn('relative', className)}>
      {multiline ? (
        <textarea {...shared} rows={6} className={cn(base, 'min-h-40 resize-y')} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-2.5 left-4 text-[11px] font-medium tracking-wide text-muted uppercase transition-all duration-300 peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[15px] peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-2.5 peer-focus:text-[11px] peer-focus:tracking-wide peer-focus:text-violet-soft peer-focus:uppercase"
      >
        {label}
      </label>
      {hint && (
        <span className="pointer-events-none absolute right-4 bottom-3 font-mono text-[10px] text-subtle">
          {hint}
        </span>
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 pl-1 text-xs text-rose-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
