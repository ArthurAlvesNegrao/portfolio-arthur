'use client';

import { useId, useState } from 'react';
import { ChevronDown, GraduationCap } from 'lucide-react';
import type { Certificate, Education } from '@/types/content';
import { Badge } from '@/components/ui/badge';
import { CertificateCard } from '@/components/shared/certificate-card';
import { formatPeriod } from '@/utils/format-date';
import { cn } from '@/utils/cn';

export interface EducationCardProps {
  entry: Education;
  certificates: readonly Certificate[];
  defaultOpen?: boolean;
}

/**
 * Expandable education card (spec Chapter 4: "Each card expands").
 * Disclosure pattern: a real <button> with aria-expanded/aria-controls;
 * the panel uses the grid-rows trick so height animates without JS
 * measurement.
 */
export function EducationCard({ entry, certificates, defaultOpen = false }: EducationCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article
      className={cn(
        'border-border bg-surface/60 rounded-card border transition-colors duration-500',
        open && 'border-fg/25',
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-start gap-4 p-6 text-left md:p-8"
        >
          <span
            className="border-border bg-bg-secondary flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
            aria-hidden="true"
          >
            <GraduationCap className="text-fg-secondary h-5 w-5" />
          </span>
          <span className="flex-1">
            <span className="text-fg block text-xl font-semibold tracking-tight">
              {entry.course}
            </span>
            <span className="text-fg-secondary mt-1 block">{entry.institution}</span>
            <span className="text-fg-muted mt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
              {formatPeriod(entry.period)}
              <Badge variant={entry.status === 'completed' ? 'default' : 'success'}>
                {entry.status === 'completed' ? 'Completed' : 'In progress'}
              </Badge>
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              'text-fg-muted mt-1 h-5 w-5 shrink-0 transition-transform duration-500',
              open && 'rotate-180',
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        className={cn(
          'grid transition-[grid-template-rows] duration-500 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="border-border mx-6 grid gap-8 border-t py-8 md:mx-8 md:grid-cols-2">
            {entry.subjects.length > 0 ? (
              <div>
                <h4 className="text-fg-muted mb-3 font-mono text-xs tracking-[0.18em] uppercase">
                  Subjects
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {entry.subjects.map((subject) => (
                    <li key={subject}>
                      <Badge>{subject}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {entry.academicProjects.length > 0 ? (
              <div>
                <h4 className="text-fg-muted mb-3 font-mono text-xs tracking-[0.18em] uppercase">
                  Academic projects
                </h4>
                <ul className="space-y-4">
                  {entry.academicProjects.map((project) => (
                    <li key={project.id}>
                      <p className="text-fg text-sm font-medium">{project.title}</p>
                      <p className="text-fg-secondary mt-1 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {certificates.length > 0 ? (
              <div className="md:col-span-2">
                <h4 className="text-fg-muted mb-3 font-mono text-xs tracking-[0.18em] uppercase">
                  Certificates
                </h4>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {certificates.map((certificate) => (
                    <li key={certificate.id}>
                      <CertificateCard certificate={certificate} variant="compact" />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
