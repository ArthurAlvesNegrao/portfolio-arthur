import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types/content';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { Badge } from '@/components/ui/badge';
import { interactiveCardClasses } from './interactive-card';
import { cn } from '@/utils/cn';

export interface ProjectCardProps {
  project: Project;
  className?: string;
  /** Heading level inside the card, so it nests correctly under its page. */
  headingLevel?: 'h2' | 'h3';
}

/**
 * Project summary card. Used by the Featured Project section, the
 * Projects grid and "related projects" — one component, three contexts.
 * The whole card is clickable through a stretched link on the title.
 */
export function ProjectCard({ project, className, headingLevel = 'h3' }: ProjectCardProps) {
  const Heading = headingLevel;
  return (
    <article
      className={cn(interactiveCardClasses, 'flex h-full flex-col overflow-hidden', className)}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <PlaceholderImage
          asset={project.banner}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="rounded-none border-0 border-b"
          zoomOnHover
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-fg-muted font-mono text-[11px] tracking-[0.18em] uppercase">
          {project.year} · {project.status === 'completed' ? 'Completed' : 'In progress'}
        </p>
        <Heading className="text-fg mt-3 text-xl font-semibold tracking-tight">
          <Link
            href={`/projects/${project.slug}/`}
            className="after:rounded-card after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="text-fg-secondary mt-3 line-clamp-3 text-sm leading-relaxed">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
        <span className="text-fg mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium">
          Explore project
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </article>
  );
}
