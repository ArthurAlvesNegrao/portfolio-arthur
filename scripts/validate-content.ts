/**
 * Validates the entire data layer before it's trusted by any route.
 *
 * Run via `npm run validate:content`. Also included in `npm run verify`
 * so a broken content reference can't slip past `npm run build`.
 *
 * Checks performed:
 *   1. Every data array conforms to its Zod schema (catches shape issues
 *      TypeScript's structural typing can miss — e.g. an `as` cast, or a
 *      date string that isn't actually YYYY/YYYY-MM).
 *   2. No duplicate IDs within any single entity collection.
 *   3. Every cross-entity ID reference (certificateIds, scientificEventIds,
 *      projectId, TimelineNode.ref) resolves to a real entity — this is
 *      the check that prevents the "certificate #14 doesn't exist"
 *      class of silent bug (architecture blueprint §16.3).
 *   4. Every MediaAsset.src either exists on disk, or is explicitly
 *      flagged `isPlaceholder: true`. An asset marked `isPlaceholder:
 *      true` that DOES exist on disk is flagged as a warning — the flag
 *      should be flipped to `false` once the real file lands.
 *
 * Exits with a non-zero status (fails the build/CI) on any error. Warnings
 * print but don't fail the run.
 */

import { existsSync } from 'node:fs';
import { join } from 'node:path';

import {
  CertificateSchema,
  EducationSchema,
  ExperienceSchema,
  ProjectSchema,
  ScientificEventSchema,
  SkillCategorySchema,
  PartnerSchema,
  TimelineNodeSchema,
  NavItemSchema,
  DownloadSchema,
  PersonSchema,
  ToolCategorySchema,
  type MediaAsset,
  type TimelineNode,
} from '../types/content';

import { certificates } from '../data/certificates';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { scientificEvents } from '../data/scientific-events';
import { skillCategories } from '../data/skills';
import { partners } from '../data/partners';
import { timeline } from '../data/timeline';
import { navItems } from '../data/nav';
import { downloads } from '../data/downloads';
import { person } from '../data/person';
import { toolCategories } from '../data/toolbox';

const PUBLIC_DIR = join(__dirname, '..', 'public');

const errors: string[] = [];
const warnings: string[] = [];

function error(message: string) {
  errors.push(message);
}

function warn(message: string) {
  warnings.push(message);
}

// ---------------------------------------------------------------------------
// 1. Schema validation
// ---------------------------------------------------------------------------

function validateSchema<T>(
  schema: { safeParse: (v: unknown) => { success: boolean; error?: unknown } },
  data: T,
  label: string,
) {
  const result = schema.safeParse(data);
  if (!result.success) {
    error(`${label}: schema validation failed\n${JSON.stringify(result.error, null, 2)}`);
  }
}

validateSchema(CertificateSchema.array(), certificates, 'data/certificates.ts');
validateSchema(EducationSchema.array(), education, 'data/education.ts');
validateSchema(ExperienceSchema.array(), experience, 'data/experience.ts');
validateSchema(ProjectSchema.array(), projects, 'data/projects.ts');
validateSchema(ScientificEventSchema.array(), scientificEvents, 'data/scientific-events.ts');
validateSchema(SkillCategorySchema.array(), skillCategories, 'data/skills.ts');
validateSchema(PartnerSchema.array(), partners, 'data/partners.ts');
validateSchema(TimelineNodeSchema.array(), timeline, 'data/timeline.ts');
validateSchema(NavItemSchema.array(), navItems, 'data/nav.ts');
validateSchema(DownloadSchema.array(), downloads, 'data/downloads.ts');
validateSchema(PersonSchema, person, 'data/person.ts');
validateSchema(ToolCategorySchema.array(), toolCategories, 'data/toolbox.ts');

// ---------------------------------------------------------------------------
// 2. Duplicate ID checks
// ---------------------------------------------------------------------------

function checkDuplicateIds(items: { id: string }[], label: string) {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      error(`${label}: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
  }
}

checkDuplicateIds(certificates, 'data/certificates.ts');
checkDuplicateIds(education, 'data/education.ts');
checkDuplicateIds(experience, 'data/experience.ts');
checkDuplicateIds(projects, 'data/projects.ts');
checkDuplicateIds(scientificEvents, 'data/scientific-events.ts');
checkDuplicateIds(skillCategories, 'data/skills.ts');
checkDuplicateIds(partners, 'data/partners.ts');
checkDuplicateIds(timeline, 'data/timeline.ts');
checkDuplicateIds(navItems, 'data/nav.ts');
checkDuplicateIds(downloads, 'data/downloads.ts');
checkDuplicateIds(toolCategories, 'data/toolbox.ts');

const slugs = new Set<string>();
for (const project of projects) {
  if (slugs.has(project.slug)) error(`data/projects.ts: duplicate slug "${project.slug}"`);
  slugs.add(project.slug);
}
if (projects.filter((p) => p.featured).length !== 1) {
  error('data/projects.ts: exactly one project must be featured');
}

// ---------------------------------------------------------------------------
// 3. Cross-entity reference integrity
// ---------------------------------------------------------------------------

const certificateIdSet = new Set<string>(certificates.map((c) => c.id));
const educationIdSet = new Set<string>(education.map((e) => e.id));
const experienceIdSet = new Set<string>(experience.map((e) => e.id));
const projectIdSet = new Set<string>(projects.map((p) => p.id));
const scientificEventIdSet = new Set<string>(scientificEvents.map((s) => s.id));

function checkCertificateRefs(ids: readonly string[], ownerLabel: string) {
  for (const id of ids) {
    if (!certificateIdSet.has(id)) {
      error(`${ownerLabel}: references unknown certificate id "${id}"`);
    }
  }
}

for (const item of education)
  checkCertificateRefs(item.certificateIds, `data/education.ts (${item.id})`);
for (const item of projects)
  checkCertificateRefs(item.certificateIds, `data/projects.ts (${item.id})`);
for (const item of scientificEvents)
  checkCertificateRefs(item.certificateIds, `data/scientific-events.ts (${item.id})`);

for (const project of projects) {
  for (const eventId of project.scientificEventIds) {
    if (!scientificEventIdSet.has(eventId)) {
      error(
        `data/projects.ts (${project.id}): references unknown scientific event id "${eventId}"`,
      );
    }
  }
}

for (const event of scientificEvents) {
  if (event.projectId && !projectIdSet.has(event.projectId)) {
    error(
      `data/scientific-events.ts (${event.id}): references unknown project id "${event.projectId}"`,
    );
  }
}

// Widened on purpose: the `as const` data narrows ref types to only those
// currently used, which would hide checks for refs added later.
for (const node of timeline as readonly TimelineNode[]) {
  if (!node.ref || node.ref.type === 'milestone') continue;
  const exists =
    (node.ref.type === 'education' && educationIdSet.has(node.ref.id)) ||
    (node.ref.type === 'experience' && experienceIdSet.has(node.ref.id)) ||
    (node.ref.type === 'project' && projectIdSet.has(node.ref.id)) ||
    (node.ref.type === 'scientific-event' && scientificEventIdSet.has(node.ref.id));

  if (!exists) {
    error(`data/timeline.ts (${node.id}): references unknown ${node.ref.type} id "${node.ref.id}"`);
  }
}

// ---------------------------------------------------------------------------
// 4. Asset presence vs. isPlaceholder flag
// ---------------------------------------------------------------------------

function checkAsset(asset: MediaAsset, ownerLabel: string) {
  const filePath = join(PUBLIC_DIR, asset.src.replace(/^\//, ''));
  const fileExists = existsSync(filePath);

  if (!asset.isPlaceholder && !fileExists) {
    error(
      `${ownerLabel}: asset "${asset.src}" marked isPlaceholder: false but file is missing on disk`,
    );
  }
  if (asset.isPlaceholder && fileExists) {
    warn(
      `${ownerLabel}: asset "${asset.src}" exists on disk but is still flagged isPlaceholder: true — flip the flag`,
    );
  }
}

function checkAssets(assets: (MediaAsset | undefined)[], ownerLabel: string) {
  for (const asset of assets) {
    if (asset) checkAsset(asset, ownerLabel);
  }
}

checkAssets(
  certificates.map((c) => c.file),
  'data/certificates.ts',
);
for (const item of education) {
  checkAssets([item.logo, ...item.gallery], `data/education.ts (${item.id})`);
}
for (const item of experience) {
  checkAssets([item.logo, ...item.gallery], `data/experience.ts (${item.id})`);
}
for (const item of projects) {
  checkAssets(
    [item.banner, ...item.gallery, ...item.downloads.map((d) => d.file)],
    `data/projects.ts (${item.id})`,
  );
}
for (const item of scientificEvents) {
  checkAssets([item.logo, ...item.gallery], `data/scientific-events.ts (${item.id})`);
}
for (const item of partners) {
  checkAssets([item.logo], `data/partners.ts (${item.id})`);
}
checkAssets(
  downloads.map((d) => d.file),
  'data/downloads.ts',
);
checkAssets([person.heroImage, person.aboutImage], 'data/person.ts');

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log(`\nContent validation summary:`);
console.log(`  Certificates: ${certificates.length}`);
console.log(`  Education entries: ${education.length}`);
console.log(`  Experience entries: ${experience.length}`);
console.log(
  `  Projects: ${projects.length} (${projects.filter((p) => p.isPlaceholder).length} placeholder)`,
);
console.log(`  Scientific events: ${scientificEvents.length}`);
console.log(`  Skill categories: ${skillCategories.length}`);
console.log(`  Partners: ${partners.length}`);
console.log(`  Timeline nodes: ${timeline.length}`);
console.log(`  Downloads: ${downloads.length}\n`);

if (warnings.length > 0) {
  console.warn(`⚠ ${warnings.length} warning(s):`);
  for (const w of warnings) console.warn(`  - ${w}`);
  console.warn('');
}

if (errors.length > 0) {
  console.error(`✗ ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error('');
  process.exit(1);
}

console.log('✓ Content validation passed.\n');
