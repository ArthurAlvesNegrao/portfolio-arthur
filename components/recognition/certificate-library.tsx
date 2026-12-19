'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Certificate } from '@/types/content';
import { CertificateCard } from '@/components/shared/certificate-card';
import { cn } from '@/utils/cn';

/** Filters certificates by free text (title/issuer/date) and category. Exported for tests. */
export function filterCertificates(
  certificates: readonly Certificate[],
  query: string,
  category: string,
): Certificate[] {
  const q = query.trim().toLowerCase();
  return certificates.filter(
    (certificate) =>
      (category === 'all' || certificate.category === category) &&
      (!q ||
        `${certificate.title} ${certificate.issuer} ${certificate.date}`.toLowerCase().includes(q)),
  );
}

/** Searchable certificate library (spec Chapter 5). */
export function CertificateLibrary({ certificates }: { certificates: readonly Certificate[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const categories = useMemo(
    () => ['all', ...new Set(certificates.map((c) => c.category))],
    [certificates],
  );
  const results = filterCertificates(certificates, query, category);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm capitalize transition-colors',
                category === value
                  ? 'border-fg bg-fg text-bg'
                  : 'border-border text-fg-secondary hover:border-fg/40 hover:text-fg',
              )}
            >
              {value}
            </button>
          ))}
        </div>
        <label className="border-border bg-bg-secondary focus-within:border-fg/50 flex items-center gap-2 rounded-full border px-4 py-2 md:w-72">
          <Search aria-hidden="true" className="text-fg-muted h-4 w-4" />
          <span className="sr-only">Search certificates</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search certificates"
            className="text-fg placeholder:text-fg-muted w-full bg-transparent text-sm outline-none"
          />
        </label>
      </div>
      <p aria-live="polite" className="text-fg-muted mb-4 font-mono text-xs">
        {results.length} {results.length === 1 ? 'certificate' : 'certificates'}
      </p>
      {results.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((certificate) => (
            <li key={certificate.id}>
              <CertificateCard certificate={certificate} variant="grid" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-fg-secondary py-12 text-center">No certificates match this search.</p>
      )}
    </div>
  );
}
