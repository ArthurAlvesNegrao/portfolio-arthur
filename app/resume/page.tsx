import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { Container } from '@/components/shared/section';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { Badge } from '@/components/ui/badge';
import { GithubIcon, LinkedinIcon } from '@/components/ui/brand-icons';
import { Reveal } from '@/components/animations/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { ExperienceCard } from '@/components/shared/experience-card';
import { CertificateCard } from '@/components/shared/certificate-card';
import { SkillMeter } from '@/components/shared/skill-meter';
import { ResumeActions } from '@/components/resume/resume-actions';
import { ResumeNav } from '@/components/resume/resume-nav';
import {
  getAllDownloads,
  getCertificates,
  getDownloads,
  getEducation,
  getExperience,
  getPerson,
  getProjects,
  getScientificEventsByYear,
  getSkillCategories,
} from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { heroCopy, sectionCopy } from '@/data/sections';
import { formatPeriod } from '@/utils/format-date';
import { assetPath } from '@/utils/asset-path';

export const metadata: Metadata = buildMetadata({
  title: 'Resume',
  description:
    'Virtual resume of Arthur Alves Negrão — Electrical Engineering student, automation, embedded systems and industrial quality.',
  path: '/resume/',
});

const SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Technical skills' },
  { id: 'soft-skills', label: 'Soft skills' },
  { id: 'events', label: 'Scientific events' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'languages', label: 'Languages' },
  { id: 'downloads', label: 'Downloads' },
] as const;

function ResumeSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-border print-break-avoid border-t py-10 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-title`}
        className="text-fg-muted mb-6 font-mono text-xs tracking-[0.2em] uppercase"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * Virtual Resume (spec Chapter 5): a composition of the same components
 * and data as the rest of the site — no content is duplicated here
 * (blueprint M7 validation point). Prints as a clean light document.
 */
export default function ResumePage() {
  const person = getPerson();
  const categories = getSkillCategories();
  const metered = categories.find((category) =>
    category.skills.some((skill) => skill.level !== undefined),
  );
  const listed = categories.filter(
    (category) => category !== metered && category.id !== 'soft-skills',
  );
  const soft = categories.find((category) => category.id === 'soft-skills');
  const resumePdf = getDownloads().find((download) => download.id === 'resume-pdf')?.file;
  const pdfHref = resumePdf && !resumePdf.isPlaceholder ? assetPath(resumePdf.src) : undefined;
  const downloads = getAllDownloads();

  return (
    <div className="print-plain">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Resume', path: '/resume/' },
        ])}
      />
      <Container className="pt-32 pb-24 md:pt-40">
        <Reveal effect="fade">
          <p className="text-fg-muted no-print mb-6 font-mono text-xs tracking-[0.2em] uppercase">
            {sectionCopy.resumePage.eyebrow}
          </p>
        </Reveal>

        <header className="border-border bg-surface/40 rounded-card print-break-avoid flex flex-col gap-8 border p-6 md:flex-row md:items-center md:p-10">
          <PlaceholderImage
            asset={person.heroImage}
            width={4}
            height={5}
            kind="portrait"
            className="w-32 shrink-0 md:w-40"
          />
          <div className="flex-1">
            <h1 className="text-fg text-3xl font-extrabold tracking-tight md:text-5xl">
              {person.name}
            </h1>
            <p className="text-fg mt-2 text-lg font-medium">{person.title}</p>
            <p className="text-fg-muted mt-1 font-mono text-xs tracking-wide">
              {heroCopy.focusAreas.slice(0, 3).join(' · ')}
            </p>
            <div className="text-fg-secondary mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="h-4 w-4" /> {person.location}
              </span>
              <a
                href={person.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-fg inline-flex items-center gap-1.5"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={person.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-fg inline-flex items-center gap-1.5"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              {person.email ? (
                <a href={`mailto:${person.email}`} className="hover:text-fg">
                  {person.email}
                </a>
              ) : null}
            </div>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Availability">
              {person.availability.map((item) => (
                <li key={item}>
                  <Badge variant="success">{item}</Badge>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ResumeActions title={`${person.name} — Resume`} pdfHref={pdfHref} />
            </div>
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[200px_1fr]">
          <aside>
            <ResumeNav sections={SECTIONS} />
          </aside>
          <div>
            <ResumeSection id="summary" title="Professional summary">
              {person.bio.map((paragraph) => (
                <p key={paragraph} className="text-fg-secondary mb-4 leading-relaxed last:mb-0">
                  {paragraph}
                </p>
              ))}
            </ResumeSection>

            <ResumeSection id="experience" title="Experience">
              <div className="space-y-8">
                {getExperience().map((item) => (
                  <ExperienceCard key={item.id} experience={item} variant="resume" />
                ))}
              </div>
            </ResumeSection>

            <ResumeSection id="education" title="Education">
              <ul className="space-y-6">
                {getEducation().map((entry) => (
                  <li
                    key={entry.id}
                    className="print-break-avoid flex flex-col justify-between gap-1 sm:flex-row sm:gap-6"
                  >
                    <div>
                      <p className="text-fg font-semibold">{entry.course}</p>
                      <p className="text-fg-secondary text-sm">{entry.institution}</p>
                      {entry.subjects.length > 0 ? (
                        <p className="text-fg-muted mt-2 text-xs leading-relaxed">
                          {entry.subjects.join(' · ')}
                        </p>
                      ) : null}
                    </div>
                    <p className="text-fg-muted shrink-0 font-mono text-xs">
                      {formatPeriod(entry.period)}
                    </p>
                  </li>
                ))}
              </ul>
            </ResumeSection>

            <ResumeSection id="projects" title="Projects">
              <ul className="space-y-6">
                {getProjects().map((project) => (
                  <li key={project.id} className="print-break-avoid">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-6">
                      <Link
                        href={`/projects/${project.slug}/`}
                        className="text-fg font-semibold hover:underline"
                      >
                        {project.title}
                      </Link>
                      <p className="text-fg-muted shrink-0 font-mono text-xs">{project.year}</p>
                    </div>
                    <p className="text-fg-secondary mt-1 text-sm leading-relaxed">
                      {project.summary}
                    </p>
                    <p className="text-fg-muted mt-1 text-xs">{project.technologies.join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </ResumeSection>

            <ResumeSection id="skills" title="Technical skills">
              <div className="grid gap-10 md:grid-cols-2">
                {metered ? (
                  <div className="space-y-4">
                    {metered.skills.map((skill, index) => (
                      <SkillMeter
                        key={skill.id}
                        name={skill.name}
                        level={skill.level ?? 0}
                        index={index}
                      />
                    ))}
                  </div>
                ) : null}
                <div className="space-y-6">
                  {listed.map((category) => (
                    <div key={category.id}>
                      <h3 className="text-fg mb-3 text-sm font-semibold">{category.name}</h3>
                      <ul className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <li key={skill.id}>
                            <Badge>{skill.name}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </ResumeSection>

            {soft ? (
              <ResumeSection id="soft-skills" title="Soft skills">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {soft.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className="border-border bg-surface/50 rounded-xl border px-4 py-3 text-sm"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            ) : null}

            <ResumeSection id="events" title="Scientific events">
              <ul className="space-y-4">
                {getScientificEventsByYear().map((event) => (
                  <li
                    key={event.id}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-6"
                  >
                    <div>
                      <p className="text-fg font-medium">{event.name}</p>
                      <p className="text-fg-secondary text-sm">
                        {event.result ?? event.description}
                      </p>
                    </div>
                    <p className="text-fg-muted shrink-0 font-mono text-xs">{event.year}</p>
                  </li>
                ))}
              </ul>
            </ResumeSection>

            <ResumeSection id="certifications" title="Certifications">
              {getCertificates().map((certificate) => (
                <CertificateCard key={certificate.id} certificate={certificate} />
              ))}
            </ResumeSection>

            <ResumeSection id="languages" title="Languages">
              <ul className="flex flex-wrap gap-6">
                {person.languages.map((language) => (
                  <li key={language.name}>
                    <p className="text-fg font-medium">{language.name}</p>
                    <p className="text-fg-muted text-sm">{language.level}</p>
                  </li>
                ))}
              </ul>
            </ResumeSection>

            <ResumeSection id="downloads" title="Downloads">
              <p className="text-fg-secondary text-sm">
                {downloads.filter((download) => !download.file.isPlaceholder).length > 0
                  ? 'Files are available in the '
                  : 'Banners, presentations and reports will be published in the '}
                <Link href="/downloads/" className="text-fg underline underline-offset-4">
                  Download Center
                </Link>
                .
              </p>
            </ResumeSection>
          </div>
        </div>
      </Container>
    </div>
  );
}
