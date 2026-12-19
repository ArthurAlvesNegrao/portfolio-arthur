# Changelog

All notable changes to this project are documented here, one entry per
milestone.

## M0 — Project Scaffold

**Status:** Complete, pending approval.

### Added

- Next.js 16 project initialized (App Router, Turbopack, TypeScript, Tailwind CSS v4).
- Full folder skeleton per the architecture blueprint: `app/` (all planned
  routes as empty directories), `components/{ui,layout,animations,shared,
  sections,projects}`, `hooks/`, `lib/`, `services/`, `data/`, `types/`,
  `utils/`, `styles/`, `scripts/`, `public/assets/**` (all subfolders),
  `tests/{unit,e2e}`.
- Runtime dependencies installed: `framer-motion`, `lucide-react`, `zod`,
  `react-hook-form`, `@hookform/resolvers`, `clsx`, `tailwind-merge`.
- Dev tooling installed and configured: `prettier` +
  `prettier-plugin-tailwindcss`, `vitest` + `@testing-library/react` +
  `@testing-library/jest-dom` + `jsdom`.
- TypeScript strict mode tightened: `noUncheckedIndexedAccess`,
  `forceConsistentCasingInFileNames`.
- ESLint rule added: `@typescript-eslint/no-explicit-any` set to `error`
  (enforces the "avoid any" coding standard from the blueprint).
- `package.json` scripts: `typecheck`, `format`, `format:check`, `test`,
  `test:watch`, `verify` (runs the full local CI chain).
- `.env.example` documenting future environment variables (GitHub token,
  Resend API key, analytics IDs) — none wired yet.
- `.gitignore` corrected so `.env.example` stays tracked while real env
  files are ignored; test/build artifacts and editor folders added.
- `styles/tokens.css` created as a reserved, empty file wired into
  `app/globals.css` — the design-tokens milestone only needs to fill this
  one file, no further edits to `globals.css` required.
- Minimal placeholder `app/page.tsx` and cleaned-up `app/layout.tsx`
  metadata (real per-route metadata, Open Graph, and structured data are a
  later milestone).
- `README.md`, `ASSET_MANIFEST.md`, `CONTENT_GUIDE.md` established.

### Explicitly deferred (not in scope for M0)

- Design tokens / color, type, spacing system (`styles/tokens.css` content).
- UI primitives (`components/ui/*`).
- Typed data layer (`data/*.ts`, `types/content.ts`).
- `next/font/google` (Inter/Manrope) — removed from the generated
  boilerplate (was defaulted to Geist) since font choice belongs to the
  design-tokens milestone, and to keep the build independent of Google
  Fonts network access during scaffold verification.
- `scripts/validate-content.ts` — depends on the data layer existing.
- Any component, hook, or animation logic.

### Verified

- `npm run typecheck` — clean.
- `npm run lint` — clean.
- `npm run format:check` — clean.
- `npm run test` — passes (no test files yet, by design).
- `npm run build` — production build succeeds.

## M1 — Design Tokens, UI Primitives & Typed Data Layer

**Status:** Complete, pending approval.

**Scope note:** this milestone was approved as "design tokens & UI
primitives." On starting it, a substantially larger set of work was
already present in the project directory — the full typed data layer
(`data/*.ts`, `types/content.ts`), a content-validation script, and a unit
test layer — which had not been built in this conversation up to this
point. Rather than discard it, it was reviewed with the same scrutiny as
the rest of this codebase: read in full, checked against the spec and
`CONTENT_GUIDE.md` for fabricated content (none found — placeholders are
explicitly flagged, real Arthur/Pirelli/IFSP details match known context),
and fully verified (typecheck, lint, format, unit tests, content
validation, production build). Two real bugs were found and fixed during
that review (below). Flagging this plainly since it changes what's
actually "done" relative to the milestone plan — worth confirming before
continuing.

### Added

**Design tokens** (`styles/tokens.css`) — full Tailwind v4 `@theme` block
per spec Chapter 2: colors (`bg`, `bg-secondary`, `surface`, `border`,
`fg`, `fg-secondary`, `fg-muted`, `accent`, `success`, `warning`,
`danger`), radii (`card` 18px, `button` 16px, `image` 22px, `float` 28px),
`shadow-soft`, and font stacks for Inter/JetBrains Mono. `app/globals.css`
updated to dark-mode-only (spec: "No Light Mode") with a global
`prefers-reduced-motion` floor.

**UI primitives** (`components/ui/*`) — `Button` (primary/secondary/icon),
`Card`, `Badge`, `GlassPanel`, `ProgressBar`, `SkillBar`, `Modal`
(portal-based, focus trap, Escape-to-close, scroll lock, focus restore),
`Tabs` (keyboard-navigable), `Tooltip` (hover + focus-within, no JS
positioning library), `PlaceholderImage` (the single centralized
placeholder-asset renderer per `CONTENT_GUIDE.md`). Barrel export at
`components/ui/index.ts`.

**Typed data layer** (`data/*.ts`, `types/content.ts`) — Zod schemas as
the single source of truth per entity (`Person`, `Experience`,
`Education`, `Project`, `Certificate`, `ScientificEvent`, `SkillCategory`,
`Partner`, `TimelineNode`, `NavItem`, `Download`), with types inferred via
`z.infer` rather than maintained separately. Certificates are defined once
and referenced by ID from Education/Projects/Recognition, per architecture
blueprint §1.3. Real content for Arthur's actual background (Pirelli
Moto division quality/uniformity internship, IFSP/SENAI/ETEC education,
Bragantec/Bentotec/Mostra 3M science fairs, intelligent irrigation
project) — contact email/social links explicitly marked as placeholder
pending confirmation, never presented as final.

**Content validation** (`scripts/validate-content.ts`) — Zod schema
validation, duplicate-ID detection, and cross-entity reference integrity
checks (catches a certificate/project/event ID that doesn't resolve to a
real entity) per architecture review §16.3. Wired into
`npm run validate:content` and into `npm run verify`.

**Tests** (`tests/unit/*`) — Vitest + Testing Library coverage for
`Button`, `Badge`, `ProgressBar`, `Tabs`, and `image-placeholder` utils.
18 tests passing.

**`utils/image-placeholder.ts`** — centralizes the placeholder-detection
and alt-text-fallback logic consumed by `PlaceholderImage`.

**`next/font/google`** wired for real in `app/layout.tsx` (Inter +
JetBrains Mono, matching the spec exactly) — supersedes the M0 CHANGELOG
note that said this was deferred.

### Fixed during review

- `scripts/validate-content.ts`: a `Set` built from `certificates.map(c =>
  c.id)` was inferring a narrow string-literal-union type instead of
  `Set<string>`, causing a type error when checking arbitrary reference
  IDs against it. Fixed by explicitly typing the `Set<string>` constructor
  calls.
- Missing `@testing-library/dom` peer dependency (required by
  `@testing-library/react` but not auto-installed) — installed explicitly.
- `styles/tokens.css` originally used different token names (`ink`/`card`/
  `hover`/`line`/`floating`) than what the UI primitives already
  referenced (`fg`/`surface`/`accent`/`border`/`float`) — rewritten to
  match the primitives rather than the other way around, since rewriting
  one token file is far cheaper than rewriting ten components.

### Known limitation (not a code defect)

`npm run build` fails in this sandboxed environment specifically at the
Google Fonts fetch step — this container's network allowlist doesn't
include `fonts.googleapis.com`. TypeScript compilation and bundling
complete successfully before that point. This is expected to build
cleanly on Vercel, in CI, or on any machine with normal internet access.
Not treated as a bug; documented here so it isn't mistaken for one later.

### Explicitly still deferred

- Layout shell (Navbar, Footer, PageShell, ScrollProgressBar).
- Motion infrastructure (`MotionProvider`, `useReducedMotion` and the rest
  of `hooks/*`, all of `components/animations/*`).
- `components/shared/*` (ProjectCard, ExperienceCard, CertificateCard,
  Timeline*) and all `components/sections/*`.
- `lib/*` and `services/*` (still empty).
- Command palette / easter eggs (P3, explicitly optional).

## M1 — Data & Types Layer (Review, Hardening & Sign-off)

**Status:** Complete, pending approval.

The data/types layer itself was already built (see the M1 entry above —
`data/*.ts`, `types/content.ts`, `scripts/validate-content.ts`). This
entry documents a dedicated audit-and-harden pass against the working
principles set for the rest of the project:

- Never hardcode content inside components.
- Strict separation between data, presentation, and business logic.
- Every component reusable.
- Every major architectural decision documented here.
- Every placeholder carries a clear TODO describing the expected asset.
- Accessibility, performance, and long-term maintainability as first-class
  priorities.

### Added

**`lib/content.ts`** — repository layer over `data/*.ts`. Architectural
decision: this is the *only* layer, besides `app/*`, that touches raw
data arrays. It has two jobs, kept deliberately separate from both
`data/*.ts` (plain typed content, no logic) and `components/*`
(presentational, receives already-resolved data as props):

1. A stable read API (`getPerson()`, `getProjects()`, `getProjectBySlug()`,
   etc.) — today a thin pass-through over the static arrays, but the seam
   that lets a future CMS/MDX source replace them without touching a
   single component.
2. Cross-entity reference resolution — `getCertificatesByIds()`,
   `getCertificatesForProject()`, `getScientificEventsForProject()`,
   `resolveTimelineNodeRef()`. Resolving a `certificateIds: string[]`
   array into real `Certificate[]` objects is business logic; it does not
   belong duplicated inside every card component that renders a
   certificate list. This is the concrete mechanism behind "strict
   separation between data, presentation, and business logic."

Covered by `tests/unit/content.test.ts` (7 tests) — including a test that
walks every real `TimelineNode` in `data/timeline.ts` and asserts its
`ref` resolves, so a future dangling timeline reference fails a unit test
in addition to `validate:content`.

**Placeholder TODO audit** — every one of the 47 placeholder media assets
across `data/*.ts` previously had no inline comment describing what it
expects (only 2 of 53 `isPlaceholder: true` sites had a TODO, and those
were about contact info, not the assets themselves). Fixed:

- Single, distinct assets (hero/about photos, individual logos,
  individual certificates, individual downloads) each got their own
  one-to-few-line TODO comment stating the expected content, format, and
  — where the spec gives one — recommended size.
- Homogeneous arrays sharing one expectation (the 7 partner logos, the 4
  Pirelli gallery photos, the 9 Intelligent Irrigation gallery assets, the
  5 project-category banner placeholders) got a single grouped comment
  above the array instead of near-identical text repeated per item —
  keeps every placeholder traceable without reintroducing the
  copy-paste-drift problem `CONTENT_GUIDE.md` already warns about.

**`ASSET_MANIFEST.md`** — previously a skeleton with one example row.
Regenerated as a complete table of all 47 tracked assets (path, used-by,
recommended size, format, status), plus a short "how to update this file"
procedure so it doesn't silently drift from `data/*.ts` as real assets
land. The inline TODO comment in the data file is the authoritative
source if the two ever disagree; this file is the roll-up index.

### Verified (this pass)

- `npm run typecheck` — clean.
- `npm run lint` — clean.
- `npm run format:check` — clean.
- `npm run test` — 25 tests passing across 6 files (up from 18/5 —
  added `content.test.ts`).
- `npm run validate:content` — passes; 0 dangling references across 47
  cross-entity ID checks, 0 missing files for non-placeholder assets (none
  exist yet, expected).
- `npm run build` — same known sandbox-only Google Fonts limitation as
  the earlier M1 entry; TypeScript/bundling stages complete successfully
  before that point.

### Principles check (explicit, per current project standing instructions)

- **No hardcoded content in components:** holds — no component built so
  far (`components/ui/*`) contains copy, data, or asset paths; everything
  is props. Nothing to correct.
- **Strict data/presentation/logic separation:** now explicit —
  `data/` (content) → `lib/content.ts` (logic/resolution) → `app/*`
  (composition) → `components/*` (presentation). No layer skips another.
- **Every component reusable:** holds for `components/ui/*` (all
  prop-driven, no embedded content). Revisit once `components/sections/*`
  exist — that's where reusability is actually tested.
- **Every placeholder has a clear TODO:** fixed this pass (see above).
- **Accessibility/performance/maintainability:** `MediaAsset.alt` is a
  required (non-optional) field in the Zod schema, so a placeholder can
  never ship with no alt text; `getCertificatesByIds` resolves
  defensively (skips a bad ID rather than throwing) so a content bug
  degrades gracefully instead of crashing a page — both decisions were
  already in place, reconfirmed here rather than newly added.

## v1.0.0 — M2 → M14: full site (layout, motion, sections, pages, SEO, deploy)

**Status:** Complete, pending review. Delivered as one release at the
owner's request ("do everything at once") instead of one milestone per
approval. Every step was still verified: types, lint, format, 42 unit
tests, content validation, a clean static build of all 20 routes,
desktop/mobile screenshots of every page, interaction checks, and
Lighthouse runs.

### Architectural decisions

**1. Deployment target is GitHub Pages → the site is a static export.**
The owner's stated goal is a site at `github.io/portfolio-arthur`, linked
from LinkedIn. GitHub Pages serves static files only, so
`next.config.ts` sets `output: 'export'`, `basePath: '/portfolio-arthur'`
and `trailingSlash: true`. Consequences, each replaced deliberately:

| Blueprint assumed | Static-export replacement |
|---|---|
| `app/api/github` route handler with ISR | `lib/github.ts` fetches at **build time**; the deploy workflow rebuilds daily so the repository list stays fresh. No token or API call ever reaches the browser. Any failure degrades to an empty state, never a broken build. |
| `app/api/contact` + Resend + server rate limit | Contact form posts to **Formspree** when `NEXT_PUBLIC_FORMSPREE_ID` is set; otherwise opens a pre-filled `mailto:` if an email is configured; otherwise the section points to LinkedIn. Honeypot + 60 s client cooldown; Formspree rate-limits server-side. |
| `next/image` optimization | `images.unoptimized`; assets are pre-sized per `ASSET_MANIFEST.md`. `utils/asset-path.ts` adds the basePath that `next/image` does not add on its own (Next 16 docs). |

`app/api/` was removed. `public/.nojekyll` is shipped so Pages never
strips the `_next/` folder.

**2. Fonts are self-hosted** through `next/font/local` from
`@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono`
(npm). Same typefaces as the spec, zero requests to Google at build or run
time — this is what makes the build pass in network-restricted
environments (resolves the "known limitation" recorded under M1).

**3. Section copy is content.** Headings, intros and CTA labels live in
`data/sections.ts` and arrive as props (project principle: never hardcode
content in components). Small structural labels ("Responsibilities",
"Technologies") stay in components as chrome.

**4. The Gallery is derived, never authored.** `getGalleryItems()` builds it
from every image already attached to projects, experience, events,
education and certificates — adding a photo to a project adds it to the
Gallery automatically, with its context and link.

**5. Real projects replace the category stubs.** The five empty
"Embedded / Automation / PCB / PLC / MATLAB" placeholders became three
real projects: Smart Greenhouse (IFSP), SINAIS interactive modules and the
SANI sensory games panel — each with Arthur's own role stated explicitly.

**6. `Person.email` is optional.** A wrong address is worse than none;
until one is added, Contact routes to LinkedIn.

**7. Motion system** (architecture review §16):
- `MotionProvider`: `LazyMotion` + `domAnimation` with `strict`, and
  `MotionConfig reducedMotion="user"`.
- One scroll trigger for the whole site: `useIntersectionOnce` → `Reveal`.
- Hover/focus effects are CSS only; scroll/mount effects are Framer.
- Loading sequence is **pure CSS** (PCB traces drawing → monogram, 1.8 s),
  skipped after the first view of a session and under reduced motion — it
  can never trap the page if JavaScript fails.
- Particle network: hero only, `next/dynamic` client-only, paused when off
  screen or in a hidden tab, capped count and DPR, static under reduced
  motion.
- Custom cursor: dot + ring, fine pointers only, native cursor kept over
  text fields, focus rings untouched.

**8. Measured performance fix (Lighthouse-driven).** First measurement:
mobile performance 71, LCP 10.1 s. Two causes found and fixed:
- The hero name used gradient text (`background-clip: text`), which
  Chrome does not count as an LCP candidate, so LCP fell on a later,
  faded-in element. Hero text now only slides (never starts at opacity 0)
  and the name is solid color.
- React Hook Form + Zod (~400 KB) were preloaded on Home even with the
  form not shown. The form is now loaded client-side on demand when the
  Contact section approaches the viewport. Home JS: 1140 → 824 KB.

### Lighthouse (static build, local server)

| Page | Profile | Perf | A11y | Best practices | SEO |
|---|---|---|---|---|---|
| Home | Desktop | **95** | 100 | 100 | 100 |
| Home | Mobile (simulated 4G, 4× CPU) | 73 | 100 | 100 | 100 |
| Resume | Mobile | 81 | 100 | 100 | 100 |
| Project page | Mobile | 75 | 100 | 100 | 100 |

Desktop meets the revised target (≥95 / 100 / 100 / 100). Mobile
performance is below it: CLS is 0 and TBT ≤ 100 ms, but LCP is bounded by
executing the React/Next runtime plus Framer Motion on a throttled CPU.
Next lever if needed: replace `Reveal`'s Framer animation with CSS
transitions driven by the same IntersectionObserver hook (keeps Framer only
for the scroll-linked timeline and progress bar).

### Added

- Layout: sticky glass navbar with auto-highlighted section and accessible
  full-screen mobile menu; footer with closing message, version and
  last-updated date; skip link; scroll progress bar; Ctrl+K command palette.
- Home sections: Hero, About (stats, availability, philosophy), Journey
  timeline (scroll-grown spine, nodes light up), Featured Project + more
  projects, Experience, expandable Education, Skills dashboard, Partners
  marquee, GitHub repositories, Explore links, Contact.
- Pages: `/projects`, `/projects/[slug]` (case study with gallery,
  events, certificates, prev/next), `/resume` (sticky section nav,
  print/copy/share, clean light print stylesheet), `/recognition` (event
  showcase, scientific timeline, searchable certificate library),
  `/gallery` (category filter + keyboard/swipe lightbox), `/downloads`
  (unpublished files shown as "coming soon", never a 404), `/toolbox`,
  404 and error boundary.
- SEO: per-route metadata and canonical URLs, Person/WebSite/Breadcrumb/
  CreativeWork JSON-LD, `sitemap.xml`, `robots.txt`, web manifest,
  monogram favicon (SVG + PNG sizes), Open Graph/Twitter image.
- Deploy: `.github/workflows/deploy.yml` (verify → build → GitHub Pages on
  every push to `main`, manual runs, and a daily refresh).
- Scripts: `npm run manifest` regenerates `ASSET_MANIFEST.md` from the
  data layer; `npm run icons` regenerates icons and the share image.
- Brand icons (`components/ui/brand-icons.tsx`) — lucide-react v1 removed
  its GitHub/LinkedIn logos.

### Data updated with confirmed facts

GitHub `ArthurAlvesNegrao`; real LinkedIn URL; Pirelli internship since
Aug 2025 with responsibilities limited to confirmed work (uniformity/RFV
analysis, Python/VBA automation, HTML dashboards, MPM planning); ETEC
completed Dec 2023; IFSP expected Dec 2028 with real coursework; IFSP
Mostra de Projetos (2026) added as an event.

### Needs Arthur's input before launch (all marked `TODO` in `data/`)

- Real photos/scans/PDFs — 49 slots, listed in `ASSET_MANIFEST.md`.
- Public contact email and/or a Formspree id.
- English level (Languages).
- Personal "why engineering" paragraph; review the drafted bio,
  philosophy and the 2026 project narratives so they read in his voice.
- ETEC start year; official URLs for ETEC, Instituto 3M, BRAGANTEC,
  Bentotec.
- Skill percentages are self-assessment placeholders — adjust or remove.

### Deferred (explicitly)

- Playwright end-to-end tests in the repo (all routes were checked with a
  Playwright script during this release, not yet committed as a suite).
- Language switcher / i18n (blueprint decision stands).
- Konami code and UI sounds (spec marks them optional).
