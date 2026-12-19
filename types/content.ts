import { z } from 'zod';

/**
 * Content schema — single source of truth.
 *
 * Every entity is defined once as a Zod schema; the TypeScript type is
 * inferred from it (`z.infer`), not maintained separately. This is the
 * same pattern used for the contact form schema (architecture review
 * §16.2) applied to content: one shape, two consumers (compile-time types
 * for authoring `data/*.ts`, runtime validation in
 * `scripts/validate-content.ts`).
 *
 * `data/*.ts` files import the TYPE from here for compile-time checking
 * (`satisfies Project[]`). `scripts/validate-content.ts` imports the
 * SCHEMA from here to catch anything TypeScript's structural typing can't
 * (e.g. a string that looks like a date but isn't, an empty required
 * field slipped in via `as`).
 */

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

/** Any image or downloadable file that may not exist yet. */
export const MediaAssetSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  /**
   * True when `src` is a known placeholder path with no real file behind
   * it yet. `scripts/validate-content.ts` treats a missing file as an
   * error unless this is true, and a *present* file with this still true
   * as a warning (asset was added but the flag wasn't flipped).
   */
  isPlaceholder: z.boolean(),
});
export type MediaAsset = z.infer<typeof MediaAssetSchema>;

export const DateRangeSchema = z.object({
  start: z.string().regex(/^\d{4}(-\d{2})?$/, 'Expected YYYY or YYYY-MM'),
  /** Omit for "present" / ongoing. */
  end: z
    .string()
    .regex(/^\d{4}(-\d{2})?$/)
    .optional(),
});
export type DateRange = z.infer<typeof DateRangeSchema>;

export const CertificateCategorySchema = z.enum([
  'engineering',
  'science',
  'programming',
  'industrial',
  'professional',
  'academic',
]);
export type CertificateCategory = z.infer<typeof CertificateCategorySchema>;

// ---------------------------------------------------------------------------
// Certificate — defined once, referenced by ID everywhere else
// (architecture blueprint §1.3 / CONTENT_GUIDE.md)
// ---------------------------------------------------------------------------

export const CertificateSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  date: z.string().regex(/^\d{4}(-\d{2})?$/, 'Expected YYYY or YYYY-MM'),
  category: CertificateCategorySchema,
  file: MediaAssetSchema,
});
export type Certificate = z.infer<typeof CertificateSchema>;

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------

export const AcademicProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  technologies: z.array(z.string()).default([]),
});
export type AcademicProject = z.infer<typeof AcademicProjectSchema>;

export const EducationStatusSchema = z.enum(['completed', 'in-progress']);

export const EducationSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  institution: z.string().min(1),
  course: z.string().min(1),
  period: DateRangeSchema,
  status: EducationStatusSchema,
  subjects: z.array(z.string()).default([]),
  academicProjects: z.array(AcademicProjectSchema).default([]),
  /** References Certificate.id — validated by scripts/validate-content.ts */
  certificateIds: z.array(z.string()).default([]),
  logo: MediaAssetSchema,
  gallery: z.array(MediaAssetSchema).default([]),
});
export type Education = z.infer<typeof EducationSchema>;

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export const ExperienceSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  period: DateRangeSchema,
  responsibilities: z.array(z.string()).min(1),
  technologies: z.array(z.string()).default([]),
  skillsDeveloped: z.array(z.string()).default([]),
  logo: MediaAssetSchema,
  gallery: z.array(MediaAssetSchema).default([]),
});
export type Experience = z.infer<typeof ExperienceSchema>;

// ---------------------------------------------------------------------------
// Scientific Recognition
// ---------------------------------------------------------------------------

export const ScientificEventSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  year: z.number().int().min(2000).max(2100),
  description: z.string().min(1),
  result: z.string().optional(),
  location: z.string().optional(),
  officialUrl: z.string().url().optional(),
  /** References Project.id — the project presented at this event, if any. */
  projectId: z.string().optional(),
  /** References Certificate.id */
  certificateIds: z.array(z.string()).default([]),
  logo: MediaAssetSchema,
  gallery: z.array(MediaAssetSchema).default([]),
});
export type ScientificEvent = z.infer<typeof ScientificEventSchema>;

// ---------------------------------------------------------------------------
// Downloads
// ---------------------------------------------------------------------------

export const DownloadSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  file: MediaAssetSchema,
});
export type Download = z.infer<typeof DownloadSchema>;

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const ProjectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  /** Where the project happened, e.g. "ETEC Bento Quirino — Technical course". */
  context: z.string().min(1),
  /** Display year or range, e.g. "2022–2023". */
  year: z.string().min(1),
  /** Arthur's own part in the project — kept explicit for team projects. */
  role: z.string().min(1),
  status: z.enum(['completed', 'in-progress']),
  featured: z.boolean(),
  /** True for category-placeholder stubs with no real write-up yet. */
  isPlaceholder: z.boolean().default(false),
  problem: z.string().optional(),
  objectives: z.array(z.string()).default([]),
  architecture: z.string().optional(),
  hardware: z.array(z.string()).default([]),
  software: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  lessonsLearned: z.string().optional(),
  futureImprovements: z.array(z.string()).default([]),
  /** References Certificate.id */
  certificateIds: z.array(z.string()).default([]),
  /** References ScientificEvent.id */
  scientificEventIds: z.array(z.string()).default([]),
  banner: MediaAssetSchema,
  gallery: z.array(MediaAssetSchema).default([]),
  downloads: z.array(DownloadSchema).default([]),
});
export type Project = z.infer<typeof ProjectSchema>;

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const SkillSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  /**
   * 0-100, optional. Present only for the small set of skills where a
   * meaningful proficiency bar makes sense (see data/skills.ts header).
   * Tools/languages/soft-skills render as plain badges instead of
   * fabricating a precision-looking number nobody actually measured.
   */
  level: z.number().min(0).max(100).optional(),
});
export type Skill = z.infer<typeof SkillSchema>;

export const SkillCategorySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  skills: z.array(SkillSchema).min(1),
});
export type SkillCategory = z.infer<typeof SkillCategorySchema>;

// ---------------------------------------------------------------------------
// Partners
// ---------------------------------------------------------------------------

export const PartnerSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  logo: MediaAssetSchema,
  url: z.string().url().optional(),
});
export type Partner = z.infer<typeof PartnerSchema>;

// ---------------------------------------------------------------------------
// Timeline (Engineering Journey)
// ---------------------------------------------------------------------------

export const TimelineNodeRefSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('experience'), id: z.string() }),
  z.object({ type: z.literal('education'), id: z.string() }),
  z.object({ type: z.literal('scientific-event'), id: z.string() }),
  z.object({ type: z.literal('project'), id: z.string() }),
  z.object({ type: z.literal('milestone') }),
]);
export type TimelineNodeRef = z.infer<typeof TimelineNodeRefSchema>;

export const TimelineNodeSchema = z.object({
  id: z.string().min(1),
  year: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  image: MediaAssetSchema.optional(),
  ref: TimelineNodeRefSchema.optional(),
});
export type TimelineNode = z.infer<typeof TimelineNodeSchema>;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const NavItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  href: z.string().min(1),
  /** anchor = in-page hash on Home; route = separate page; external = new tab */
  kind: z.enum(['anchor', 'route', 'external']),
});
export type NavItem = z.infer<typeof NavItemSchema>;

// ---------------------------------------------------------------------------
// Person (site owner)
// ---------------------------------------------------------------------------

export const StatSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});
export type Stat = z.infer<typeof StatSchema>;

export const LanguageProficiencySchema = z.object({
  name: z.string().min(1),
  level: z.string().min(1),
});
export type LanguageProficiency = z.infer<typeof LanguageProficiencySchema>;

export const PersonSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string().min(1),
  location: z.string().min(1),
  /**
   * Optional on purpose: a wrong address is worse than none. When absent,
   * the UI routes contact through LinkedIn instead of showing a mailto.
   */
  email: z.string().email().optional(),
  linkedinUrl: z.string().url(),
  githubUrl: z.string().url(),
  availability: z.array(z.string()).default([]),
  bio: z.array(z.string()).min(1),
  philosophy: z.array(z.string()).default([]),
  stats: z.array(StatSchema).default([]),
  languages: z.array(LanguageProficiencySchema).default([]),
  heroImage: MediaAssetSchema,
  aboutImage: MediaAssetSchema,
});
export type Person = z.infer<typeof PersonSchema>;

// ---------------------------------------------------------------------------
// Engineering Toolbox
// ---------------------------------------------------------------------------

export const ToolCategorySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  tools: z.array(z.string().min(1)).min(1),
});
export type ToolCategory = z.infer<typeof ToolCategorySchema>;

// ---------------------------------------------------------------------------
// Gallery (derived — never authored by hand, see lib/content.ts)
// ---------------------------------------------------------------------------

export const GalleryCategorySchema = z.enum([
  'projects',
  'science-fairs',
  'industrial',
  'academic',
  'certificates',
]);
export type GalleryCategory = z.infer<typeof GalleryCategorySchema>;

export interface GalleryItem {
  id: string;
  asset: MediaAsset;
  category: GalleryCategory;
  /** What the image belongs to, e.g. a project title. */
  context: string;
  date?: string;
  href?: string;
}

// ---------------------------------------------------------------------------
// Section copy (headings / intros / CTAs) — content, so it lives in data/
// ---------------------------------------------------------------------------

export const SectionCopySchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
});
export type SectionCopy = z.infer<typeof SectionCopySchema>;
