import { ArrowUpRight, GitBranch, Star } from 'lucide-react';
import type { SectionCopy } from '@/types/content';
import type { Repository } from '@/lib/github';
import { ButtonLink } from '@/components/ui/button';
import { GithubIcon } from '@/components/ui/brand-icons';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { interactiveCardClasses } from '@/components/shared/interactive-card';
import { cn } from '@/utils/cn';

export interface GithubSectionProps {
  heading: SectionCopy;
  username: string;
  profileUrl: string;
  repositories: readonly Repository[];
  /** Shown when the list is empty (e.g. the build could not reach the API). */
  fallbackText: string;
}

/** GitHub as a section, not just a button (spec Chapter 5). */
export function GithubSection({
  heading,
  username,
  profileUrl,
  repositories,
  fallbackText,
}: GithubSectionProps) {
  return (
    <Section id="github" labelledBy="github-title">
      <SectionHeading id="github-title" {...heading} />
      {repositories.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {repositories.map((repo, index) => (
            <li key={repo.id}>
              <Reveal delay={index * 0.06} className="h-full">
                <article className={cn(interactiveCardClasses, 'flex h-full flex-col p-6')}>
                  <GitBranch aria-hidden="true" className="text-fg-muted h-5 w-5" />
                  <h3 className="text-fg mt-4 font-mono text-base font-semibold break-words">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:rounded-card after:absolute after:inset-0"
                    >
                      {repo.name}
                    </a>
                  </h3>
                  <p className="text-fg-secondary mt-2 line-clamp-3 text-sm leading-relaxed">
                    {repo.description ?? 'No description yet.'}
                  </p>
                  <div className="text-fg-muted mt-auto flex items-center gap-4 pt-6 font-mono text-xs">
                    {repo.language ? <span>{repo.language}</span> : null}
                    <span className="inline-flex items-center gap-1">
                      <Star aria-hidden="true" className="h-3.5 w-3.5" />
                      {repo.stars}
                      <span className="sr-only">stars</span>
                    </span>
                    <time dateTime={repo.updatedAt}>
                      {new Date(repo.updatedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </time>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <Reveal className="border-border bg-surface/40 rounded-card flex items-center gap-4 border border-dashed p-8">
          <GithubIcon className="text-fg h-8 w-8 shrink-0" />
          <div>
            <p className="text-fg font-medium">@{username}</p>
            <p className="text-fg-secondary text-sm">{fallbackText}</p>
          </div>
        </Reveal>
      )}
      <div className="mt-10">
        <ButtonLink href={profileUrl} variant="secondary">
          View GitHub profile
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </ButtonLink>
      </div>
    </Section>
  );
}
