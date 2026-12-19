import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Award, MapPin } from 'lucide-react';
import { PageHeader, Section, SectionHeading } from '@/components/shared/section';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { Timeline } from '@/components/shared/timeline';
import { interactiveCardClasses } from '@/components/shared/interactive-card';
import { CertificateLibrary } from '@/components/recognition/certificate-library';
import {
  getCertificates,
  getCertificatesForScientificEvent,
  getProjects,
  getScientificEventsByYear,
} from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { sectionCopy } from '@/data/sections';
import { assetPath } from '@/utils/asset-path';
import { cn } from '@/utils/cn';

export const metadata: Metadata = buildMetadata({
  title: 'Scientific Recognition',
  description: sectionCopy.recognitionPage.description,
  path: '/recognition/',
});

/** Scientific Recognition (spec Chapter 5): showcase, timeline, certificate library. */
export default function RecognitionPage() {
  const events = getScientificEventsByYear();
  const projects = getProjects();
  const projectFor = (id?: string) => projects.find((project) => project.id === id);
  const chronological = [...events].reverse();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Recognition', path: '/recognition/' },
        ])}
      />
      <PageHeader {...sectionCopy.recognitionPage} />

      <Section className="pt-0 md:pt-0" labelledBy="page-title">
        <ul className="grid gap-6 md:grid-cols-2">
          {events.map((event, index) => {
            const project = projectFor(event.projectId);
            const certificate = getCertificatesForScientificEvent(event.id).find(
              (c) => !c.file.isPlaceholder,
            );
            return (
              <li key={event.id}>
                <Reveal delay={(index % 2) * 0.08} className="h-full">
                  <article
                    className={cn(interactiveCardClasses, 'flex h-full flex-col p-6 md:p-8')}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <PlaceholderImage
                        asset={event.logo}
                        width={1}
                        height={1}
                        className="w-16 shrink-0 p-3 [&_span]:hidden"
                      />
                      <span className="text-fg-muted font-mono text-sm">{event.year}</span>
                    </div>
                    <h2 className="text-fg mt-6 text-xl font-semibold tracking-tight">
                      {event.name}
                    </h2>
                    {event.result ? (
                      <p className="mt-3">
                        <Badge variant="warning">
                          <Award aria-hidden="true" className="h-3.5 w-3.5" /> {event.result}
                        </Badge>
                      </p>
                    ) : null}
                    <p className="text-fg-secondary mt-4 text-sm leading-relaxed">
                      {event.description}
                    </p>
                    {event.location ? (
                      <p className="text-fg-muted mt-3 inline-flex items-center gap-1.5 text-xs">
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5" /> {event.location}
                      </p>
                    ) : null}
                    <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm">
                      {project ? (
                        <Link
                          href={`/projects/${project.slug}/`}
                          className="text-fg inline-flex items-center gap-1 font-medium hover:underline"
                        >
                          {project.title}{' '}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}
                      {certificate ? (
                        <a
                          href={assetPath(certificate.file.src)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-fg-secondary hover:text-fg"
                        >
                          Certificate
                        </a>
                      ) : null}
                      {event.officialUrl ? (
                        <a
                          href={event.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-fg-secondary hover:text-fg"
                        >
                          Official website
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="scientific-timeline-title">
        <SectionHeading
          id="scientific-timeline-title"
          {...sectionCopy.recognitionTimeline}
          align="center"
        />
        <Timeline
          label="Scientific events in chronological order"
          entries={chronological.map((event) => ({
            id: event.id,
            year: String(event.year),
            title: event.name,
            description: event.result ? `${event.result}. ${event.description}` : event.description,
          }))}
        />
      </Section>

      <Section labelledBy="certificates-title">
        <SectionHeading id="certificates-title" {...sectionCopy.recognitionLibrary} />
        <CertificateLibrary certificates={getCertificates()} />
      </Section>
    </>
  );
}
