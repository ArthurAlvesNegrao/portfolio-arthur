import { Hero } from '@/components/sections/hero/hero';
import { About } from '@/components/sections/about/about';
import { Journey } from '@/components/sections/journey/journey';
import { FeaturedProject } from '@/components/sections/featured-project/featured-project';
import { Experience } from '@/components/sections/experience/experience';
import { Education } from '@/components/sections/education/education';
import { Skills } from '@/components/sections/skills/skills';
import { Partners } from '@/components/sections/partners/partners';
import { GithubSection } from '@/components/sections/github/github-section';
import { Explore } from '@/components/sections/explore/explore';
import { Contact } from '@/components/sections/contact/contact';
import { TraceDivider } from '@/components/animations/trace-divider';
import {
  getCertificatesByIds,
  getDownloads,
  getEducation,
  getExperience,
  getFeaturedProject,
  getPartners,
  getPerson,
  getProjects,
  getScientificEventsForProject,
  getSkillCategories,
  getTimeline,
  resolveTimelineNodeRef,
} from '@/lib/content';
import { getRepositories, usernameFromUrl } from '@/lib/github';
import { SITE } from '@/lib/site';
import {
  contactFallbackCopy,
  exploreLinks,
  githubFallbackCopy,
  heroCopy,
  sectionCopy,
} from '@/data/sections';
import type { TimelineEntry } from '@/components/shared/timeline';

/** Where a resolved timeline reference should link to. */
function timelineHref(
  ref: ReturnType<typeof resolveTimelineNodeRef>,
): Pick<TimelineEntry, 'href' | 'linkLabel'> {
  switch (ref?.kind) {
    case 'project':
      return { href: `/projects/${ref.entity.slug}/`, linkLabel: 'View project' };
    case 'experience':
      return { href: '/#experience', linkLabel: 'See experience' };
    case 'education':
      return { href: '/#education', linkLabel: 'See education' };
    case 'scientific-event':
      return { href: '/recognition/', linkLabel: 'See recognition' };
    default:
      return {};
  }
}

/**
 * Home — composition only. Reads content through lib/content.ts and hands
 * already-resolved data to presentational sections (blueprint §6).
 */
export default async function HomePage() {
  const person = getPerson();
  const featured = getFeaturedProject();
  const githubUsername = usernameFromUrl(person.githubUrl) ?? 'github';
  const repositories = await getRepositories(githubUsername);
  const resumeFile = getDownloads().find((download) => download.id === 'resume-pdf')?.file;

  const timeline: TimelineEntry[] = getTimeline().map((node) => ({
    id: node.id,
    year: node.year,
    title: node.title,
    description: node.description,
    ...timelineHref(resolveTimelineNodeRef(node)),
  }));

  return (
    <>
      <Hero
        name={person.name}
        title={person.title}
        tagline={person.tagline}
        focusAreas={heroCopy.focusAreas}
        copy={heroCopy}
        portrait={person.heroImage}
        githubUrl={person.githubUrl}
        resumeFile={resumeFile}
      />
      <About
        heading={sectionCopy.about}
        bio={person.bio}
        philosophy={person.philosophy}
        stats={person.stats}
        availability={person.availability}
        image={person.aboutImage}
      />
      <TraceDivider />
      <Journey heading={sectionCopy.journey} entries={timeline} />
      <TraceDivider flip />
      {featured ? (
        <FeaturedProject
          heading={sectionCopy.featuredProject}
          project={featured}
          events={getScientificEventsForProject(featured.id)}
          otherProjects={getProjects().filter((project) => project.id !== featured.id)}
        />
      ) : null}
      <Experience heading={sectionCopy.experience} items={getExperience()} />
      <TraceDivider />
      <Education
        heading={sectionCopy.education}
        items={getEducation().map((entry) => ({
          entry,
          certificates: getCertificatesByIds(entry.certificateIds),
        }))}
      />
      <Skills heading={sectionCopy.skills} categories={getSkillCategories()} />
      <Partners heading={sectionCopy.partners} partners={getPartners()} />
      <GithubSection
        heading={sectionCopy.github}
        username={githubUsername}
        profileUrl={person.githubUrl}
        repositories={repositories}
        fallbackText={githubFallbackCopy}
      />
      <Explore heading={sectionCopy.explore} links={exploreLinks} />
      <Contact
        heading={sectionCopy.contact}
        email={person.email}
        linkedinUrl={person.linkedinUrl}
        githubUrl={person.githubUrl}
        location={person.location}
        formspreeId={SITE.formspreeId}
        fallback={contactFallbackCopy}
      />
    </>
  );
}
