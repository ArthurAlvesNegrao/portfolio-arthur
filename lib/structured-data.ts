import type { Person, Project } from '@/types/content';
import { SITE, absoluteUrl } from './site';

/**
 * JSON-LD builders, centralized (architecture review §16.7). Rendered with
 * <JsonLd>, never assembled ad hoc inside components.
 */
export function personJsonLd(person: Person, schools: readonly string[], employer?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.title,
    description: SITE.description,
    url: absoluteUrl('/'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Campinas',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    sameAs: [person.linkedinUrl, person.githubUrl],
    alumniOf: schools.map((name) => ({ '@type': 'EducationalOrganization', name })),
    ...(employer ? { worksFor: { '@type': 'Organization', name: employer } } : {}),
    knowsAbout: [
      'Electrical Engineering',
      'Embedded Systems',
      'Industrial Automation',
      'Industrial Quality',
      'PCB Design',
    ],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.title,
    url: absoluteUrl('/'),
  };
}

export function breadcrumbJsonLd(trail: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function projectJsonLd(project: Project, authorName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}/`),
    author: { '@type': 'Person', name: authorName },
    keywords: project.technologies.join(', '),
  };
}
