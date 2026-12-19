import Link from 'next/link';
import { ArrowUpRight, Award, Download, FileText, Images, Wrench } from 'lucide-react';
import type { SectionCopy } from '@/types/content';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { interactiveCardClasses } from '@/components/shared/interactive-card';
import { cn } from '@/utils/cn';

export interface ExploreLink {
  href: string;
  title: string;
  description: string;
  icon: 'resume' | 'recognition' | 'gallery' | 'downloads' | 'toolbox';
}

const ICONS = {
  resume: FileText,
  recognition: Award,
  gallery: Images,
  downloads: Download,
  toolbox: Wrench,
};

/** Teaser strip into the dedicated sub-pages (blueprint §1.1). */
export function Explore({
  heading,
  links,
}: {
  heading: SectionCopy;
  links: readonly ExploreLink[];
}) {
  return (
    <Section id="explore" labelledBy="explore-title">
      <SectionHeading id="explore-title" {...heading} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {links.map((link, index) => {
          const Icon = ICONS[link.icon];
          return (
            <li key={link.href}>
              <Reveal delay={index * 0.06} className="h-full">
                <div className={cn(interactiveCardClasses, 'flex h-full flex-col p-6')}>
                  <Icon
                    aria-hidden="true"
                    className="text-fg-secondary h-5 w-5"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-fg mt-6 font-semibold">
                    <Link
                      href={link.href}
                      className="after:rounded-card after:absolute after:inset-0"
                    >
                      {link.title}
                    </Link>
                  </h3>
                  <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
                    {link.description}
                  </p>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-fg-muted group-hover:text-fg mt-auto h-4 w-4 self-end pt-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
