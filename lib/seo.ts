import type { Metadata } from 'next';
import { SITE, absoluteUrl } from './site';

/**
 * Builds per-route metadata on top of the root defaults (architecture
 * review §16.2: a helper for Next's native metadata API, not a parallel
 * system). Every route exports `metadata` or `generateMetadata` using this.
 */
export function buildMetadata({
  title,
  description = SITE.description,
  path = '/',
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: title ?? SITE.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: title ? `${title} | ${SITE.name}` : SITE.title,
      description,
      siteName: SITE.name,
      locale: 'en_US',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: title ? `${title} | ${SITE.name}` : SITE.title,
      description,
    },
  };
}
