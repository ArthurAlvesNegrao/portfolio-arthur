import type { ReactNode } from 'react';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/utils/cn';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-6', className)}>{children}</div>;
}

export interface SectionProps {
  id?: string;
  /** id of the heading that labels this section (for aria-labelledby). */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/** Page section with consistent vertical rhythm (8-point grid: 96/128px). */
export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative py-24 md:py-32', className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

export interface SectionHeadingProps {
  id: string;
  /** Small technical label above the title, e.g. "01 / About". */
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

/** Heading → subtitle → text: the progressive entrance order from spec Chapter 6. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={cn('mb-14 max-w-3xl md:mb-20', align === 'center' && 'mx-auto text-center')}>
      <Reveal effect="fade">
        <p
          className={cn(
            'text-fg-muted mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase',
            align === 'center' && 'justify-center',
          )}
        >
          <span
            aria-hidden="true"
            className={cn('bg-fg-muted/60 h-px w-8', align === 'center' && 'hidden')}
          />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal effect="blur" delay={0.08}>
        <Heading
          id={id}
          className="text-fg text-4xl font-bold tracking-tight text-balance md:text-5xl"
        >
          {title}
        </Heading>
      </Reveal>
      {description ? (
        <Reveal effect="up" delay={0.16}>
          <p className="text-fg-secondary mt-5 text-lg leading-relaxed text-pretty">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/** Interior-page hero (Projects, Resume, Recognition, ...). */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10" />
      <Container>
        <SectionHeading
          id="page-title"
          as="h1"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children}
      </Container>
    </header>
  );
}
