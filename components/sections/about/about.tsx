import { Compass, Gauge, Wrench } from 'lucide-react';
import type { MediaAsset, Stat } from '@/types/content';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { Reveal } from '@/components/animations/reveal';
import { Counter } from '@/components/animations/counter';
import { Section, SectionHeading } from '@/components/shared/section';
import type { SectionCopy } from '@/types/content';

export interface AboutProps {
  heading: SectionCopy;
  bio: readonly string[];
  philosophy: readonly string[];
  stats: readonly Stat[];
  availability: readonly string[];
  image: MediaAsset;
}

const PRINCIPLE_ICONS = [Gauge, Wrench, Compass];

/** "Who is Arthur?" — the person before the résumé (spec Chapter 4 "ABOUT"). */
export function About({ heading, bio, philosophy, stats, availability, image }: AboutProps) {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title" {...heading} />

      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal effect="scale">
          <PlaceholderImage
            asset={image}
            width={4}
            height={5}
            kind="portrait"
            sizes="(min-width: 1024px) 420px, 100vw"
            className="w-full"
          />
        </Reveal>

        <div>
          {bio.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.08}>
              <p
                className={
                  index === 0
                    ? 'text-fg text-xl leading-relaxed text-pretty'
                    : 'text-fg-secondary mt-6 text-base leading-relaxed text-pretty'
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Availability">
              {availability.map((item) => (
                <li
                  key={item}
                  className="border-border text-fg-secondary flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs"
                >
                  <span aria-hidden="true" className="bg-success h-1.5 w-1.5 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <dl className="border-border rounded-card bg-border mt-12 grid grid-cols-2 gap-px overflow-hidden border sm:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06} className="bg-bg p-5">
                <dt className="text-fg-muted text-xs leading-snug">{stat.label}</dt>
                <dd className="text-fg mt-2 text-2xl font-bold tracking-tight">
                  <Counter value={stat.value} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>

      {philosophy.length > 0 ? (
        <div className="mt-24">
          <Reveal>
            <h3 className="text-fg-muted mb-8 font-mono text-xs tracking-[0.2em] uppercase">
              Engineering philosophy
            </h3>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-3">
            {philosophy.map((principle, index) => {
              const Icon = PRINCIPLE_ICONS[index % PRINCIPLE_ICONS.length] ?? Gauge;
              return (
                <li key={principle}>
                  <Reveal
                    delay={index * 0.1}
                    className="border-border bg-surface/50 rounded-card h-full border p-6"
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-fg-secondary h-5 w-5"
                      strokeWidth={1.5}
                    />
                    <p className="text-fg mt-5 leading-relaxed">{principle}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
