import type { MediaAsset } from '@/types/content';

/**
 * Centralizes the "is this asset still a placeholder" pattern so no
 * component hand-writes a placeholder <Image> + TODO comment per instance
 * (see CONTENT_GUIDE.md). Pure functions only — no filesystem access here;
 * that belongs to scripts/validate-content.ts, which runs in Node, not in
 * the browser/edge runtime where these may also be called.
 */

export function isPlaceholderAsset(asset: MediaAsset): boolean {
  return asset.isPlaceholder;
}

/**
 * A short, human-readable label for placeholder UI (badges, dashed
 * borders, etc.) in components/ui/placeholder-image.tsx.
 */
export function placeholderLabel(asset: MediaAsset): string {
  const filename = asset.src.split('/').pop() ?? asset.src;
  return `Image pending: ${filename}`;
}

/**
 * Alt text should never silently be empty — falls back to a generic but
 * honest description rather than an empty string, which would be worse
 * for accessibility than a placeholder graphic with no alt text at all.
 */
export function resolveAlt(asset: MediaAsset): string {
  return asset.alt.trim().length > 0 ? asset.alt : 'Image placeholder — description pending';
}
