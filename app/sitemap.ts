import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/content';
import { BUILD_DATE, absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/',
    '/projects/',
    '/resume/',
    '/recognition/',
    '/gallery/',
    '/downloads/',
    '/toolbox/',
  ];
  return [
    ...pages.map((path) => ({
      url: absoluteUrl(path),
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
    })),
    ...getProjects().map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}/`),
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly' as const,
      priority: project.featured ? 0.9 : 0.6,
    })),
  ];
}
