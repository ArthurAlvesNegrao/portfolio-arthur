import type { Metadata } from 'next';
import { Clock, Download, FileText } from 'lucide-react';
import { PageHeader, Section } from '@/components/shared/section';
import { Reveal } from '@/components/animations/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { getAllDownloads } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { sectionCopy } from '@/data/sections';
import { assetPath } from '@/utils/asset-path';

export const metadata: Metadata = buildMetadata({
  title: 'Downloads',
  description: sectionCopy.downloadsPage.description,
  path: '/downloads/',
});

/**
 * Download Center (spec Chapter 5). A file that has not been published
 * yet is listed as "coming soon" instead of linking to a 404.
 */
export default function DownloadsPage() {
  const downloads = getAllDownloads();
  const groups = [...new Set(downloads.map((download) => download.group))];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Downloads', path: '/downloads/' },
        ])}
      />
      <PageHeader {...sectionCopy.downloadsPage} />
      <Section className="pt-0 md:pt-0">
        <div className="space-y-12">
          {groups.map((group) => (
            <Reveal key={group}>
              <h2 className="text-fg-muted mb-4 font-mono text-xs tracking-[0.2em] uppercase">
                {group}
              </h2>
              <ul className="border-border divide-border rounded-card divide-y border">
                {downloads
                  .filter((download) => download.group === group)
                  .map((download) => {
                    const available = !download.file.isPlaceholder;
                    const extension = download.file.src.split('.').pop()?.toUpperCase();
                    return (
                      <li key={download.id} className="flex items-center justify-between gap-4 p-5">
                        <div className="flex items-center gap-4">
                          <span
                            aria-hidden="true"
                            className="border-border bg-bg-secondary flex h-10 w-10 items-center justify-center rounded-xl border"
                          >
                            <FileText className="text-fg-secondary h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-fg text-sm font-medium">{download.label}</p>
                            <p className="text-fg-muted font-mono text-[11px]">{extension}</p>
                          </div>
                        </div>
                        {available ? (
                          <a
                            href={assetPath(download.file.src)}
                            download
                            className="border-border hover:border-fg hover:bg-fg hover:text-bg text-fg inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors"
                          >
                            <Download aria-hidden="true" className="h-3.5 w-3.5" /> Download
                          </a>
                        ) : (
                          <span className="text-fg-muted inline-flex items-center gap-1.5 text-xs">
                            <Clock aria-hidden="true" className="h-3.5 w-3.5" /> Coming soon
                          </span>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
