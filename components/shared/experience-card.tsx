import { Briefcase, MapPin } from 'lucide-react';
import type { Experience } from '@/types/content';
import { Badge } from '@/components/ui/badge';
import { formatPeriod } from '@/utils/format-date';
import { cn } from '@/utils/cn';

export interface ExperienceCardProps {
  experience: Experience;
  /** `full` for the Home section; `resume` is denser and print-friendly. */
  variant?: 'full' | 'resume';
  className?: string;
}

/** Professional experience entry, shared by Home and the Virtual Resume. */
export function ExperienceCard({ experience, variant = 'full', className }: ExperienceCardProps) {
  const dense = variant === 'resume';
  return (
    <article
      className={cn(
        'print-break-avoid',
        !dense && 'border-border bg-surface/60 rounded-card border p-6 md:p-10',
        className,
      )}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          {!dense ? (
            <span
              className="border-border bg-bg-secondary flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
              aria-hidden="true"
            >
              <Briefcase className="text-fg-secondary h-5 w-5" />
            </span>
          ) : null}
          <div>
            <h3
              className={cn('text-fg font-semibold tracking-tight', dense ? 'text-lg' : 'text-2xl')}
            >
              {experience.role}
            </h3>
            <p className="text-fg-secondary mt-1">{experience.company}</p>
          </div>
        </div>
        <div className="text-fg-muted flex flex-col gap-1 font-mono text-xs md:items-end">
          <span>{formatPeriod(experience.period)}</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {experience.location}
          </span>
        </div>
      </div>

      <div className={cn('grid gap-8', dense ? 'mt-4' : 'mt-8 md:grid-cols-[1.5fr_1fr] md:gap-12')}>
        <div>
          {!dense ? (
            <h4 className="text-fg-muted mb-3 font-mono text-xs tracking-[0.18em] uppercase">
              Responsibilities
            </h4>
          ) : null}
          <ul className="space-y-3">
            {experience.responsibilities.map((item) => (
              <li key={item} className="text-fg-secondary flex gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="bg-fg/60 mt-2 h-1 w-1 shrink-0 rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div>
            <h4 className="text-fg-muted mb-3 font-mono text-xs tracking-[0.18em] uppercase">
              Technologies
            </h4>
            <ul className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>
          {!dense ? (
            <div>
              <h4 className="text-fg-muted mb-3 font-mono text-xs tracking-[0.18em] uppercase">
                Skills developed
              </h4>
              <ul className="flex flex-wrap gap-2">
                {experience.skillsDeveloped.map((skill) => (
                  <li key={skill}>
                    <Badge>{skill}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
