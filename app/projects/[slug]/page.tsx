import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Download, Trophy, User, Wrench } from 'lucide-react';
import { Container } from '@/components/shared/section';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { CertificateCard } from '@/components/shared/certificate-card';
import { LightboxGallery } from '@/components/gallery/lightbox-gallery';
import {
  getCertificatesForProject,
  getPerson,
  getProjectBySlug,
  getProjects,
  getScientificEventsForProject,
} from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd, projectJsonLd } from '@/lib/structured-data';
import { assetPath } from '@/utils/asset-path';

// Static export: every project page is generated at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}/`,
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="border-border grid gap-4 border-t py-10 md:grid-cols-[220px_1fr] md:gap-12">
      <h2 className="text-fg-muted font-mono text-xs tracking-[0.18em] uppercase md:pt-1">
        {title}
      </h2>
      <div>{children}</div>
    </Reveal>
  );
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="text-fg-secondary flex gap-3 leading-relaxed">
          <span aria-hidden="true" className="bg-fg/60 mt-2.5 h-1 w-1 shrink-0 rounded-full" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Project case study (spec Chapter 3 "Project Detail" + Chapter 9 project writing). */
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const projects = getProjects();
  const position = projects.findIndex((p) => p.id === project.id);
  const previous = projects[(position - 1 + projects.length) % projects.length];
  const next = projects[(position + 1) % projects.length];
  const events = getScientificEventsForProject(project.id);
  const certificates = getCertificatesForProject(project.id);
  const downloads = project.downloads.filter((download) => !download.file.isPlaceholder);
  const gallery = project.gallery.map((asset, index) => ({
    id: `${project.id}-g${index}`,
    asset,
    category: 'projects' as const,
    context: project.title,
  }));

  const facts = [
    { Icon: Calendar, label: 'Year', value: project.year },
    { Icon: Wrench, label: 'Context', value: project.context },
    { Icon: User, label: 'My role', value: project.role },
  ];

  return (
    <article>
      <JsonLd data={projectJsonLd(project, getPerson().name)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects/' },
          { name: project.title, path: `/projects/${project.slug}/` },
        ])}
      />

      <header className="relative overflow-hidden pt-32 md:pt-40">
        <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10" />
        <Container>
          <Reveal effect="fade">
            <nav aria-label="Breadcrumb" className="text-fg-muted font-mono text-xs">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-fg">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/projects/" className="hover:text-fg">
                    Projects
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-fg-secondary">
                  {project.title}
                </li>
              </ol>
            </nav>
          </Reveal>
          <Reveal effect="blur" delay={0.08}>
            <h1 className="text-fg mt-8 max-w-4xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-fg-secondary mt-6 max-w-3xl text-lg leading-relaxed md:text-xl">
              {project.summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant={project.status === 'completed' ? 'default' : 'success'}>
                {project.status === 'completed' ? 'Completed' : 'In progress'}
              </Badge>
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </Reveal>
          <Reveal effect="scale" delay={0.2} className="mt-14">
            <PlaceholderImage
              asset={project.banner}
              width={16}
              height={9}
              priority
              sizes="(min-width: 1200px) 1120px, 100vw"
              className="w-full"
            />
          </Reveal>
        </Container>
      </header>

      <Container className="py-16 md:py-24">
        <dl className="border-border rounded-card bg-border mb-6 grid gap-px overflow-hidden border md:grid-cols-3">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="bg-bg p-6">
              <dt className="text-fg-muted flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase">
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {label}
              </dt>
              <dd className="text-fg mt-2 text-sm leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>

        {project.problem ? (
          <Block title="Problem">
            <p className="text-fg text-lg leading-relaxed text-pretty">{project.problem}</p>
          </Block>
        ) : null}
        {project.objectives.length > 0 ? (
          <Block title="Objectives">
            <List items={project.objectives} />
          </Block>
        ) : null}
        {project.architecture ? (
          <Block title="System architecture">
            <p className="text-fg-secondary leading-relaxed text-pretty">{project.architecture}</p>
          </Block>
        ) : null}
        {project.hardware.length > 0 || project.software.length > 0 ? (
          <Block title="Hardware & software">
            <div className="grid gap-8 sm:grid-cols-2">
              {[
                { title: 'Hardware', items: project.hardware },
                { title: 'Software', items: project.software },
              ]
                .filter((group) => group.items.length > 0)
                .map((group) => (
                  <div key={group.title}>
                    <h3 className="text-fg mb-3 text-sm font-semibold">{group.title}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Badge>{item}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </Block>
        ) : null}
        {gallery.length > 0 ? (
          <Block title="Gallery">
            <LightboxGallery items={gallery} columns={gallery.length > 4 ? 3 : 2} compact />
          </Block>
        ) : null}
        {events.length > 0 ? (
          <Block title="Scientific events">
            <ul className="space-y-4">
              {events.map((event) => (
                <li key={event.id} className="flex gap-3">
                  <Trophy aria-hidden="true" className="text-fg-muted mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-fg font-medium">
                      {event.name}{' '}
                      <span className="text-fg-muted font-mono text-xs">· {event.year}</span>
                    </p>
                    {event.result ? (
                      <p className="text-fg-secondary text-sm">{event.result}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
        {certificates.length > 0 ? (
          <Block title="Certificates">
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </Block>
        ) : null}
        {downloads.length > 0 ? (
          <Block title="Downloads">
            <ul className="space-y-2">
              {downloads.map((download) => (
                <li key={download.id}>
                  <a
                    href={assetPath(download.file.src)}
                    download
                    className="text-fg inline-flex items-center gap-2 text-sm hover:underline"
                  >
                    <Download aria-hidden="true" className="h-4 w-4" />
                    {download.label}
                  </a>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
        {project.lessonsLearned ? (
          <Block title="Lessons learned">
            <p className="text-fg leading-relaxed text-pretty">{project.lessonsLearned}</p>
          </Block>
        ) : null}
        {project.futureImprovements.length > 0 ? (
          <Block title="Future improvements">
            <List items={project.futureImprovements} />
          </Block>
        ) : null}

        <nav
          aria-label="More projects"
          className="border-border mt-10 grid gap-4 border-t pt-10 sm:grid-cols-2"
        >
          {previous && previous.id !== project.id ? (
            <Link
              href={`/projects/${previous.slug}/`}
              className="group border-border hover:border-fg/30 rounded-card border p-6 transition-colors"
            >
              <span className="text-fg-muted flex items-center gap-2 font-mono text-xs uppercase">
                <ArrowLeft
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                />{' '}
                Previous
              </span>
              <span className="text-fg mt-2 block font-semibold">{previous.title}</span>
            </Link>
          ) : null}
          {next && next.id !== project.id ? (
            <Link
              href={`/projects/${next.slug}/`}
              className="group border-border hover:border-fg/30 rounded-card border p-6 text-right transition-colors sm:col-start-2"
            >
              <span className="text-fg-muted flex items-center justify-end gap-2 font-mono text-xs uppercase">
                Next{' '}
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
              <span className="text-fg mt-2 block font-semibold">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      </Container>
    </article>
  );
}
