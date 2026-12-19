import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import type { SectionCopy } from '@/types/content';
import { GithubIcon, LinkedinIcon } from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { LazyContactForm } from './lazy-contact-form';

export interface ContactProps {
  heading: SectionCopy;
  email?: string;
  linkedinUrl: string;
  githubUrl: string;
  location: string;
  formspreeId?: string;
  /** Shown instead of the form while no email/form service is configured. */
  fallback: { title: string; text: string; cta: string };
}

/** Contact (spec Chapter 9): every method is an actionable link. */
export function Contact({
  heading,
  email,
  linkedinUrl,
  githubUrl,
  location,
  formspreeId,
  fallback,
}: ContactProps) {
  const methods = [
    { label: 'LinkedIn', value: 'Connect on LinkedIn', href: linkedinUrl, Icon: LinkedinIcon },
    { label: 'GitHub', value: 'Browse repositories', href: githubUrl, Icon: GithubIcon },
    ...(email ? [{ label: 'Email', value: email, href: `mailto:${email}`, Icon: Mail }] : []),
    {
      label: 'Location',
      value: location,
      href: `https://www.google.com/maps/search/${encodeURIComponent(location)}`,
      Icon: MapPin,
    },
  ];
  const formAvailable = Boolean(formspreeId || email);

  return (
    <Section id="contact" labelledBy="contact-title">
      <div
        aria-hidden="true"
        className="bg-blueprint absolute inset-0 -z-10 rotate-180 opacity-70"
      />
      <SectionHeading id="contact-title" {...heading} />
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <ul className="space-y-3">
            {methods.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="group border-border hover:border-fg/30 bg-surface/40 hover:bg-surface/80 rounded-card flex items-center gap-4 border p-5 transition-colors duration-300"
                >
                  <span
                    className="border-border bg-bg-secondary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                    aria-hidden="true"
                  >
                    <Icon className="text-fg h-[18px] w-[18px]" />
                  </span>
                  <span className="flex-1">
                    <span className="text-fg-muted block font-mono text-[11px] tracking-[0.18em] uppercase">
                      {label}
                    </span>
                    <span className="text-fg mt-0.5 block text-sm font-medium">{value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-fg-muted group-hover:text-fg h-4 w-4 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          {formAvailable ? (
            <LazyContactForm formspreeId={formspreeId || undefined} email={email} />
          ) : (
            <div className="border-border bg-surface/50 rounded-card flex h-full flex-col justify-center gap-5 border p-8 md:p-10">
              <p className="text-fg text-2xl font-semibold tracking-tight">{fallback.title}</p>
              <p className="text-fg-secondary leading-relaxed">{fallback.text}</p>
              <div>
                <ButtonLink href={linkedinUrl} className="animate-soft-pulse">
                  <LinkedinIcon className="h-4 w-4" />
                  {fallback.cta}
                </ButtonLink>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
