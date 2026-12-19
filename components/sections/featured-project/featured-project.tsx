import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';
import type { Project, ScientificEvent, SectionCopy } from '@/types/content';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { ProjectCard } from '@/components/shared/project-card';

export interface FeaturedProjectProps {
  heading: SectionCopy;
  project: Project;
  events: readonly ScientificEvent[];
  otherProjects: readonly Project[];
}

/** The most impressive section of the site (spec Chapter 4 "FEATURED PROJECT"). */
export function FeaturedProject({ heading, project, events, otherProjects }: FeaturedProjectProps) {
  return (
    <Section id="projects" labelledBy="featured-title">
      <SectionHeading id="featured-title" {...heading} />

      <Reveal effect="scale">
        <article className="border-border bg-surface/50 rounded-card group grid overflow-hidden border lg:grid-cols-[1.15fr_1fr]">
          <div className="relative min-h-[280px] overflow-hidden lg:min-h-[480px]">
            <PlaceholderImage
              asset={project.banner}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="rounded-none border-0"
              zoomOnHover
              priority={false}
            />
          </div>
          <div className="flex flex-col p-8 md:p-12">
            <p className="text-fg-muted font-mono text-xs tracking-[0.18em] uppercase">
              {project.year} · {project.context}
            </p>
            <h3 className="text-fg mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
              {project.title}
            </h3>
            <p className="text-fg-secondary mt-5 leading-relaxed">{project.summary}</p>

            {events.length > 0 ? (
              <ul className="mt-6 space-y-2" aria-label="Presented at">
                {events.map((event) => (
                  <li
                    key={event.id}
                    className="text-fg-secondary flex items-center gap-2.5 text-sm"
                  >
                    <Trophy aria-hidden="true" className="text-fg-muted h-4 w-4" />
                    <span>
                      {event.name}
                      {event.result ? (
                        <span className="text-fg font-medium"> — {event.result}</span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <ButtonLink href={`/projects/${project.slug}/`}>
                Explore the project
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </ButtonLink>
            </div>
          </div>
        </article>
      </Reveal>

      {otherProjects.length > 0 ? (
        <div className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h3 className="text-fg text-2xl font-semibold tracking-tight">More projects</h3>
            <Link
              href="/projects/"
              className="group text-fg-secondary hover:text-fg inline-flex items-center gap-1.5 text-sm transition-colors"
            >
              All projects
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((other, index) => (
              <li key={other.id}>
                <Reveal delay={index * 0.08} className="h-full">
                  <ProjectCard project={other} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
