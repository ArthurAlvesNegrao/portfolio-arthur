import type { Metadata } from 'next';
import { PageHeader, Section } from '@/components/shared/section';
import { ProjectCard } from '@/components/shared/project-card';
import { Reveal } from '@/components/animations/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { getProjects } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { sectionCopy } from '@/data/sections';

export const metadata: Metadata = buildMetadata({
  title: 'Projects',
  description: sectionCopy.projectsPage.description,
  path: '/projects/',
});

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects/' },
        ])}
      />
      <PageHeader {...sectionCopy.projectsPage} />
      <Section className="pt-0 md:pt-0">
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <li key={project.id}>
              <Reveal delay={(index % 2) * 0.08} className="h-full">
                <ProjectCard project={project} headingLevel="h2" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
