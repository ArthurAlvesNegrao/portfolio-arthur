# Arthur Alves Negrão — Engineering Portfolio

Personal engineering portfolio for Arthur Alves Negrão, built as a premium,
narrative-driven single-page experience with dedicated sub-routes for
dense content (projects, resume, recognition, gallery).

Full product vision, design system, and architecture decisions live in the
project's architecture blueprint (external document, not checked into this
repo). This README covers only what a developer needs to run and understand
the codebase itself.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` config)
- **Animation:** Framer Motion (LazyMotion) + CSS
- **Hosting:** GitHub Pages (static export)
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library (unit)
- **Formatting/Linting:** Prettier (with `prettier-plugin-tailwindcss`) + ESLint

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier — write |
| `npm run format:check` | Prettier — check only (CI) |
| `npm run test` | Vitest (unit) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run verify` | typecheck + lint + format:check + test + content validation — run before every commit |
| `npm run validate:content` | Checks every data file, cross-reference and asset path |
| `npm run manifest` | Regenerates `ASSET_MANIFEST.md` from `data/` |
| `npm run icons` | Regenerates favicon PNGs and the share image |

## Project structure

```
app/            Routes only — no business logic. Composes sections with typed data.
components/
  ui/           Presentation-only primitives (Button, Card, Badge, ...)
  layout/       Navbar, footer, page shell, scroll progress
  animations/   Motion primitives, all reduced-motion aware
  shared/       Multi-consumer components (ProjectCard, CertificateCard, Timeline*)
  sections/     One folder per Home section, content-aware, data via props
  projects/     Project-detail-page-only components
hooks/          Client-only reusable state/behavior
lib/            content.ts (repository/resolvers), github.ts (build-time fetch), seo, structured data, site constants
data/           Typed content — single source of truth per entity
types/          Shared TypeScript types (content, forms, GitHub)
utils/          Pure functions, no side effects
styles/         tokens.css — design system as CSS variables
public/assets/  Images, certificates, downloads — see ASSET_MANIFEST.md
scripts/        Repo maintenance scripts (content/asset validation)
tests/          unit/ (Vitest) and e2e/ (Playwright, added later)
```

**Import rule:** only `app/*` reads content, and it does so through `lib/content.ts`.
Everything else receives content as props. See `ASSET_MANIFEST.md` and
`CONTENT_GUIDE.md` for content-authoring rules.

## Publishing on GitHub Pages

1. Create a GitHub repository named **`portfolio-arthur`** and push this
   project to its `main` branch.
2. In the repository: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which verifies,
   builds and publishes the site to
   `https://<your-user>.github.io/portfolio-arthur/`. It also rebuilds once
   a day to refresh the GitHub repositories section.
4. Optional repository variables (Settings → Secrets and variables →
   Actions → Variables): `FORMSPREE_ID` (contact form), `GA_ID`,
   `CLARITY_ID`.

If the repository has a different name, nothing needs to change — the
workflow derives the base path from the repository name.

## Replacing placeholder images and files

Every image slot shows a clean "blueprint" placeholder until the real file
exists. To publish a real one:

1. Find its row in `ASSET_MANIFEST.md` (path + recommended size).
2. Save the file at exactly that path under `public/`.
3. In the matching `data/*.ts` entry, change `isPlaceholder: true` to
   `false` and delete the `// TODO` comment above it.
4. Run `npm run manifest && npm run verify`.

No component code ever changes — the layout is the same size either way.

## Editing content

All text lives in `data/` (see `CONTENT_GUIDE.md`). Section headings and
call-to-action labels are in `data/sections.ts`; personal info in
`data/person.ts`; projects in `data/projects.ts`.

## Milestone status

- ✅ M0 — Project scaffold (approved)
- ✅ M1 — Data & Types Layer
- ✅ v1.0.0 — Layout, motion, every section and page, SEO, GitHub Pages
  deploy. See `CHANGELOG.md` for decisions, Lighthouse results and the list
  of content Arthur still needs to provide.
