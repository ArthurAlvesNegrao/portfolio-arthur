import type { NextConfig } from 'next';

/**
 * Deployment target: GitHub Pages, repository "portfolio-arthur".
 *
 * GitHub Pages serves static files only, so the whole site is a static
 * export (`output: 'export'`): every route is pre-rendered to HTML at build
 * time. That rules out route handlers, server actions, ISR and the default
 * image optimizer — see CHANGELOG "M2–M9" for how each one was replaced.
 *
 * The site lives under a sub-path (https://<user>.github.io/portfolio-arthur),
 * so `basePath` is set from NEXT_PUBLIC_BASE_PATH. Locally it defaults to the
 * same value, so `npm run build` output matches production exactly. Set
 * NEXT_PUBLIC_BASE_PATH='' if the site ever moves to a custom domain root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio-arthur';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  // `/resume` is written as `/resume/index.html`, which GitHub Pages serves
  // without needing server-side rewrites.
  trailingSlash: true,
  images: {
    // No image server on GitHub Pages. Assets are pre-sized (see
    // ASSET_MANIFEST.md) and served as-is.
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
