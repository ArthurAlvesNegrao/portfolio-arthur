/**
 * Prefixes a public-folder path with the deployment basePath.
 *
 * next/link applies basePath automatically, but next/image and plain
 * <a href> to files in /public do not (Next.js docs: basePath → Images).
 * Every MediaAsset `src` in data/*.ts is written root-relative
 * ("/assets/..."), so this is the one place that knows the site may live
 * under a sub-path on GitHub Pages.
 */
export function assetPath(src: string): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:') || src.startsWith('mailto:')) {
    return src;
  }
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const normalized = src.startsWith('/') ? src : `/${src}`;
  return `${base}${normalized}`;
}
