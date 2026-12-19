import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.title,
    short_name: SITE.shortName,
    description: SITE.description,
    start_url: `${SITE.basePath}/`,
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    icons: [
      { src: `${SITE.basePath}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${SITE.basePath}/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
  };
}
