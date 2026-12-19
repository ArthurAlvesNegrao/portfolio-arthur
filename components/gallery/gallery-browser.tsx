'use client';

import { useMemo, useState } from 'react';
import type { GalleryCategory, GalleryItem } from '@/types/content';
import { LightboxGallery } from './lightbox-gallery';
import { cn } from '@/utils/cn';

const LABELS: Record<GalleryCategory | 'all', string> = {
  all: 'All',
  projects: 'Projects',
  'science-fairs': 'Science fairs',
  industrial: 'Industrial',
  academic: 'Academic',
  certificates: 'Certificates',
};

/** Category filter over the derived gallery (spec Chapter 5 "Gallery"). */
export function GalleryBrowser({ items }: { items: readonly GalleryItem[] }) {
  const [category, setCategory] = useState<GalleryCategory | 'all'>('all');
  const categories = useMemo(
    () => ['all', ...new Set(items.map((item) => item.category))] as const,
    [items],
  );
  const visible = category === 'all' ? items : items.filter((item) => item.category === category);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {categories.map((value) => {
          const count =
            value === 'all' ? items.length : items.filter((item) => item.category === value).length;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm transition-colors',
                category === value
                  ? 'border-fg bg-fg text-bg'
                  : 'border-border text-fg-secondary hover:border-fg/40 hover:text-fg',
              )}
            >
              {LABELS[value]} <span className="font-mono text-xs opacity-60">{count}</span>
            </button>
          );
        })}
      </div>
      <LightboxGallery key={category} items={visible} />
    </div>
  );
}
