'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { ContactFormSchema, buildMailto, type ContactFormValues } from '@/types/forms';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

const COOLDOWN_MS = 60_000;
const COOLDOWN_KEY = 'contact-last-sent';

function inCooldown(): boolean {
  try {
    return Date.now() - Number(localStorage.getItem(COOLDOWN_KEY) ?? 0) < COOLDOWN_MS;
  } catch {
    return false; // storage unavailable — no cooldown
  }
}

function markSent(): void {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

function openMailto(url: string): void {
  window.location.assign(url);
}

export interface ContactFormProps {
  /** Formspree form id — when set, messages are delivered without leaving the page. */
  formspreeId?: string;
  /** Used as a mailto fallback when no form service is configured. */
  email?: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'cooldown';

const fieldClasses =
  'w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-fg placeholder:text-fg-muted transition-[border-color,box-shadow] duration-300 outline-none focus:border-fg/50 focus:shadow-[0_0_0_4px_rgb(255_255_255/0.06)] aria-[invalid=true]:border-danger/70';

/**
 * Contact form for a static site (no server on GitHub Pages):
 * 1. Formspree (NEXT_PUBLIC_FORMSPREE_ID) — delivered in-page.
 * 2. Otherwise, a pre-filled mailto: to the configured email.
 * Spam protection: honeypot field + a 60 s client cooldown (the form
 * service applies its own server-side rate limiting).
 */
export function ContactForm({ formspreeId, email }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(ContactFormSchema), mode: 'onTouched' });

  const onSubmit = async (values: ContactFormValues) => {
    if (values.company) return; // honeypot tripped: silently drop
    if (!formspreeId && email) {
      openMailto(buildMailto(email, values));
      return;
    }
    if (inCooldown()) {
      setStatus('cooldown');
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      markSent();
      reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="border-border bg-surface/60 rounded-card flex flex-col items-start gap-3 border p-8"
      >
        <CheckCircle2 aria-hidden="true" className="text-success h-6 w-6" />
        <p className="text-fg text-lg font-semibold">Message sent — thank you!</p>
        <p className="text-fg-secondary text-sm">I usually reply within a few days.</p>
      </div>
    );
  }

  const field = (
    name: keyof ContactFormValues,
    label: string,
    input: React.ReactNode,
    optional = false,
  ) => (
    <div>
      <label htmlFor={`contact-${name}`} className="text-fg-secondary mb-2 block text-sm">
        {label} {optional ? <span className="text-fg-muted">(optional)</span> : null}
      </label>
      {input}
      {errors[name] ? (
        <p id={`contact-${name}-error`} className="text-danger mt-1.5 text-xs" role="alert">
          {errors[name]?.message}
        </p>
      ) : null}
    </div>
  );

  const aria = (name: keyof ContactFormValues) => ({
    id: `contact-${name}`,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-border bg-surface/50 rounded-card space-y-5 border p-6 backdrop-blur-sm md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          'name',
          'Name',
          <input
            {...register('name')}
            {...aria('name')}
            autoComplete="name"
            className={fieldClasses}
          />,
        )}
        {field(
          'email',
          'Email',
          <input
            {...register('email')}
            {...aria('email')}
            type="email"
            autoComplete="email"
            className={fieldClasses}
          />,
        )}
      </div>
      {field(
        'subject',
        'Subject',
        <input {...register('subject')} {...aria('subject')} className={fieldClasses} />,
        true,
      )}
      {field(
        'message',
        'Message',
        <textarea
          {...register('message')}
          {...aria('message')}
          rows={5}
          className={cn(fieldClasses, 'resize-y')}
        />,
      )}

      {/* Honeypot: hidden from people and assistive tech, visible to naive bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <Send
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          )}
          {status === 'sending' ? 'Sending…' : !formspreeId ? 'Open in email app' : 'Send message'}
        </Button>
        <p aria-live="polite" className="text-sm">
          {status === 'error' ? (
            <span className="text-danger">
              Something went wrong. Please try again or use LinkedIn.
            </span>
          ) : null}
          {status === 'cooldown' ? (
            <span className="text-fg-muted">
              You just sent a message — please wait a minute before sending another.
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
