import { person } from '@/data/person';
import { experience } from '@/data/experience';
import { education } from '@/data/education';
import { projects } from '@/data/projects';
import { certificates } from '@/data/certificates';
import { scientificEvents } from '@/data/scientific-events';
import { skillCategories } from '@/data/skills';
import { partners } from '@/data/partners';
import { timeline } from '@/data/timeline';
import { navItems } from '@/data/nav';
import { downloads } from '@/data/downloads';
import { toolCategories } from '@/data/toolbox';
import type {
  Certificate,
  Download,
  Experience,
  NavItem,
  Partner,
  Person,
  SkillCategory,
  Project,
  Education,
  ScientificEvent,
  TimelineNode,
  ToolCategory,
  GalleryItem,
} from '@/types/content';

/**
 * Repository layer over the static data files.
 *
 * Two responsibilities live here, deliberately kept out of both
 * `data/*.ts` (which should stay plain typed content, no logic) and
 * `components/*` (which should stay presentational, receiving already-
 * resolved data as props — architecture blueprint's core rule: only
 * `app/*` imports from `data/`, and it does so through this file):
 *
 *   1. A stable read API (`getProjects()`, `getPerson()`, ...) that today
 *      just returns the static arrays, but gives a single seam to swap in
 *      a CMS/MDX source later without touching a single component
 *      (architecture review §16.3).
 *   2. Cross-entity reference resolution. Certificates, projects, and
 *      scientific events reference each other by ID (CONTENT_GUIDE.md);
 *      resolving `certificateIds: string[]` into real `Certificate[]`
 *      objects is business logic, not presentation — it belongs here, not
 *      duplicated inside every card component that happens to render a
 *      list of certificates.
 *
 * Every function here is pure and synchronous — no fetch, no async, no
 * side effects. When a real content source replaces the static arrays,
 * only the bodies of these functions change.
 */

// ---------------------------------------------------------------------------
// Plain reads
// ---------------------------------------------------------------------------

export function getPerson(): Person {
  return person;
}

export function getExperience(): readonly Experience[] {
  return experience;
}

export function getEducation(): readonly Education[] {
  return education;
}

export function getProjects(): readonly Project[] {
  return projects;
}

export function getCertificates(): readonly Certificate[] {
  return certificates;
}

export function getScientificEvents(): readonly ScientificEvent[] {
  return scientificEvents;
}

export function getSkillCategories(): readonly SkillCategory[] {
  return skillCategories;
}

export function getPartners(): readonly Partner[] {
  return partners;
}

export function getTimeline(): readonly TimelineNode[] {
  return timeline;
}

export function getNavItems(): readonly NavItem[] {
  return navItems;
}

export function getDownloads(): readonly Download[] {
  return downloads;
}

export function getToolCategories(): readonly ToolCategory[] {
  return toolCategories;
}

/** Scientific events sorted newest first (Recognition page order). */
export function getScientificEventsByYear(): ScientificEvent[] {
  return [...scientificEvents].sort((a, b) => b.year - a.year);
}

/** Every download on the site: the general ones plus each project's own. */
export function getAllDownloads() {
  const projectDownloads = projects.flatMap((project) =>
    project.downloads.map((download) => ({ ...download, group: project.title })),
  );
  return [...downloads.map((download) => ({ ...download, group: 'General' })), ...projectDownloads];
}

/**
 * The Gallery is derived, never authored: every image already attached to
 * a project, experience, scientific event or certificate becomes a gallery
 * item with its category and context. Adding a photo to a project
 * automatically adds it to the Gallery — no second list to keep in sync.
 */
export function getGalleryItems(): GalleryItem[] {
  const items: GalleryItem[] = [];

  for (const project of projects) {
    for (const [index, asset] of [project.banner, ...project.gallery].entries()) {
      items.push({
        id: `${project.id}-${index}`,
        asset,
        category: 'projects',
        context: project.title,
        date: project.year,
        href: `/projects/${project.slug}/`,
      });
    }
  }

  for (const job of experience) {
    for (const [index, asset] of job.gallery.entries()) {
      items.push({
        id: `${job.id}-${index}`,
        asset,
        category: 'industrial',
        context: job.company,
        date: job.period.start.slice(0, 4),
      });
    }
  }

  for (const event of scientificEvents) {
    for (const [index, asset] of event.gallery.entries()) {
      items.push({
        id: `${event.id}-${index}`,
        asset,
        category: 'science-fairs',
        context: event.name,
        date: String(event.year),
      });
    }
  }

  for (const entry of education) {
    for (const [index, asset] of entry.gallery.entries()) {
      items.push({
        id: `${entry.id}-${index}`,
        asset,
        category: 'academic',
        context: entry.institution,
      });
    }
  }

  for (const certificate of certificates) {
    items.push({
      id: certificate.id,
      asset: certificate.file,
      category: 'certificates',
      context: certificate.title,
      date: certificate.date,
    });
  }

  return items;
}

// ---------------------------------------------------------------------------
// Single-entity lookups
// ---------------------------------------------------------------------------

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject(): Project | undefined {
  return projects.find((project) => project.featured);
}

export function getEducationBySlug(slug: string): Education | undefined {
  return education.find((entry) => entry.slug === slug);
}

export function getCertificateById(id: string): Certificate | undefined {
  return certificates.find((certificate) => certificate.id === id);
}

export function getScientificEventById(id: string): ScientificEvent | undefined {
  return scientificEvents.find((event) => event.id === id);
}

// ---------------------------------------------------------------------------
// Cross-reference resolvers
// ---------------------------------------------------------------------------

/**
 * Resolves an array of certificate IDs (as stored on Education, Project,
 * or ScientificEvent entries) into the full Certificate objects. Silently
 * skips an ID with no match rather than throwing — `scripts/validate-
 * content.ts` is where a dangling reference is treated as a build error;
 * this function stays defensive so a render never crashes because of a
 * content bug that validation should have already caught upstream.
 */
export function getCertificatesByIds(ids: readonly string[]): Certificate[] {
  const byId = new Map<string, Certificate>(
    certificates.map((certificate) => [certificate.id, certificate]),
  );
  return ids
    .map((id) => byId.get(id))
    .filter((certificate): certificate is Certificate => Boolean(certificate));
}

/**
 * Every certificate that references a given owner (education entry,
 * project, or scientific event) via that owner's `certificateIds`. Used
 * by the Certificate Library / Gallery to show "where else this
 * certificate appears" without each consumer re-deriving it.
 */
export function getCertificatesForEducation(educationId: string): Certificate[] {
  const entry = education.find((item) => item.id === educationId);
  return entry ? getCertificatesByIds(entry.certificateIds) : [];
}

export function getCertificatesForProject(projectId: string): Certificate[] {
  const entry = projects.find((item) => item.id === projectId);
  return entry ? getCertificatesByIds(entry.certificateIds) : [];
}

export function getCertificatesForScientificEvent(eventId: string): Certificate[] {
  const entry = scientificEvents.find((item) => item.id === eventId);
  return entry ? getCertificatesByIds(entry.certificateIds) : [];
}

/** The scientific events a given project was presented at. */
export function getScientificEventsForProject(projectId: string): ScientificEvent[] {
  return scientificEvents.filter((event) => event.projectId === projectId);
}

/**
 * Resolves a TimelineNode's `ref` into the actual entity it points to
 * (Experience | Education | ScientificEvent | Project), or `null` for a
 * plain milestone node with no backing entity. Components render off of
 * this return value's `kind` discriminant rather than re-implementing the
 * ref-type switch themselves.
 */
export type ResolvedTimelineRef =
  | { kind: 'experience'; entity: (typeof experience)[number] }
  | { kind: 'education'; entity: Education }
  | { kind: 'scientific-event'; entity: ScientificEvent }
  | { kind: 'project'; entity: Project }
  | { kind: 'milestone'; entity: null };

export function resolveTimelineNodeRef(node: TimelineNode): ResolvedTimelineRef | null {
  const ref = node.ref;
  if (!ref) return null;

  switch (ref.type) {
    case 'experience': {
      const entity = experience.find((item) => item.id === ref.id);
      return entity ? { kind: 'experience', entity } : null;
    }
    case 'education': {
      const entity = getEducationBySlug(ref.id) ?? education.find((e) => e.id === ref.id);
      return entity ? { kind: 'education', entity } : null;
    }
    case 'scientific-event': {
      const entity = getScientificEventById(ref.id);
      return entity ? { kind: 'scientific-event', entity } : null;
    }
    case 'project': {
      const entity = getProjectBySlug(ref.id) ?? projects.find((p) => p.id === ref.id);
      return entity ? { kind: 'project', entity } : null;
    }
    case 'milestone':
      return { kind: 'milestone', entity: null };
    default:
      return null;
  }
}

// ---------------------------------------------------------------------------
// Quick navigation (Ctrl+K)
// ---------------------------------------------------------------------------

/** Everything the command palette can jump to, derived from existing data. */
export function getCommandPaletteEntries() {
  const sections = navItems.map((item) => ({
    id: item.id,
    label: item.label,
    href: item.kind === 'anchor' ? `/${item.href}` : item.href,
    group: item.kind === 'anchor' ? 'Section' : 'Page',
  }));
  const pages = [
    { id: 'page-downloads', label: 'Downloads', href: '/downloads', group: 'Page' },
    { id: 'page-toolbox', label: 'Engineering Toolbox', href: '/toolbox', group: 'Page' },
  ];
  const projectEntries = projects.map((project) => ({
    id: `project-${project.id}`,
    label: project.title,
    href: `/projects/${project.slug}`,
    group: 'Project',
  }));
  return [...sections, ...pages, ...projectEntries];
}
