import { z } from 'zod';

/**
 * Contact form schema — the single definition used by the form's
 * resolver (client validation) and by every delivery path (architecture
 * review §16.2: one shape, never redefined).
 */
export const ContactFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80, 'Name is too long.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().max(120, 'Subject is too long.').optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Please write at least a short message (10+ characters).')
    .max(4000, 'Message is too long (4000 characters max).'),
  /** Honeypot — real visitors never see or fill this field. */
  company: z.string().max(0).optional().or(z.literal('')),
});

export type ContactFormValues = z.infer<typeof ContactFormSchema>;

/** Builds a mailto: URL from validated values (fallback delivery path). */
export function buildMailto(to: string, values: ContactFormValues): string {
  const subject = values.subject?.trim() || `Portfolio contact from ${values.name}`;
  const body = `${values.message}\n\n— ${values.name} (${values.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
