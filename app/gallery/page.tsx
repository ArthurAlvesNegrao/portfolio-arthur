import type { Metadata } from 'next';
import { PageHeader, Section } from '@/components/shared/section';
import { JsonLd } from '@/components/shared/json-ld';
import { GalleryBrowser } from '@/components/gallery/gallery-browser';
import { getGalleryItems } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { sectionCopy } from '@/data/sections';

export const metadata: Metadata = buildMetadata({
  title: 'Gallery',
  description: sectionCopy.galleryPage.description,
  path: '/gallery/',
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery/' },
        ])}
      />
      <PageHeader {...sectionCopy.galleryPage} />
      <Section className="pt-0 md:pt-0">
        <GalleryBrowser items={getGalleryItems()} />
      </Section>
    </>
  );
}
