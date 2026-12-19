# Content Guide

Rules for adding or editing content in the data layer (`data/*.ts`,
`types/content.ts`), current as of M1 (Data & Types Layer).

## Where content lives

All content is typed and centralized in `data/*.ts`, validated against
Zod schemas in `types/content.ts`. No component ever hardcodes copy,
dates, or asset paths.

`app/*` is the only layer allowed to read content — and it does so
through `lib/content.ts` (`getPerson()`, `getProjects()`,
`getCertificatesByIds()`, etc.), never by importing `data/*.ts` directly.
Every section component receives content as already-resolved props.
Cross-entity ID resolution (certificate IDs → certificate objects, etc.)
happens in `lib/content.ts`, not inside a component.

Section headings, intros and call-to-action labels are content too: they
live in `data/sections.ts`. The Gallery has no data file of its own — it is
derived from the images already attached to projects, experience, events
and certificates.

## Certificates and cross-references

Certificates, projects, education, and scientific events form a small
entity graph (see architecture blueprint §1.3). A certificate is defined
**once**, in `data/certificates.ts`, and referenced by ID from any of:
`data/education.ts`, `data/projects.ts`, `data/scientific-events.ts`.

Never copy a certificate's title/date/file path into more than one data
file. If a certificate needs to appear in Education, Resume, and
Recognition, all three reference the same ID. Run
`npm run validate:content` after editing any cross-reference — it checks
every ID resolves and fails the build (via `npm run verify`) if one
doesn't.

## Placeholders

Every image or download referenced by `data/*.ts` must:

1. Set `isPlaceholder: true` on its `MediaAsset`.
2. Have a `// TODO:` comment directly above it (or above the array it
   belongs to, if several placeholders share the same expectation)
   describing the expected content, format, and recommended size.
3. Have a corresponding row in `ASSET_MANIFEST.md`.

Use `PlaceholderImage` (`components/ui/placeholder-image.tsx`) to render
a `MediaAsset` — never hand-write a placeholder `<Image>` + comment block
in a component; that's exactly the copy-paste-drift `utils/image-
placeholder.ts` exists to prevent.

## Writing style

First-person where the content is Arthur's own voice (bio, project
write-ups). Technical but direct — no marketing filler, no fabricated
achievements, no generic AI-sounding phrasing. Every claim in the content
should be something Arthur can back up in an interview.

## Tone by section

- **About / Journey:** narrative, first-person, honest about what was
  learned, not just what was achieved.
- **Experience / Projects:** problem → objective → solution → tech used →
  outcome → lesson learned. Never a bare task list.
- **Skills / Certifications:** always contextualized — which project or
  role the skill was actually used in, not just a badge.

First-person where the content is Arthur's own voice (bio, project
write-ups). Technical but direct — no marketing filler, no fabricated
achievements, no generic AI-sounding phrasing. Every claim in the content
should be something Arthur can back up in an interview.

## Tone by section

- **About / Journey:** narrative, first-person, honest about what was
  learned, not just what was achieved.
- **Experience / Projects:** problem → objective → solution → tech used →
  outcome → lesson learned. Never a bare task list.
- **Skills / Certifications:** always contextualized — which project or
  role the skill was actually used in, not just a badge.
