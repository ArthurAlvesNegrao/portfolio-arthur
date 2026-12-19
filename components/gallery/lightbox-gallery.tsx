'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '@/types/content';
import { Modal } from '@/components/ui/modal';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { cn } from '@/utils/cn';

export interface LightboxGalleryProps {
  items: readonly GalleryItem[];
  /** Grid density. */
  columns?: 2 | 3 | 4;
  /** Hide per-item captions on the grid (still shown in the lightbox). */
  compact?: boolean;
}

/**
 * Image grid + lightbox (spec Chapter 6 "Gallery": lazy load → fade →
 * scale → lightbox, keyboard support, swipe on mobile). Shared by the
 * Gallery page and every project's gallery.
 */
export function LightboxGallery({ items, columns = 3, compact }: LightboxGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const current = index === null ? null : items[index];

  const step = useCallback(
    (delta: number) =>
      setIndex((value) => (value === null ? value : (value + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, step]);

  const grid = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  }[columns];

  return (
    <>
      <ul className={cn('grid gap-4', grid)}>
        {items.map((item, i) => (
          <li key={item.id}>
            <figure>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group rounded-image relative block w-full overflow-hidden text-left"
                aria-label={`Open image: ${item.asset.alt}`}
              >
                <PlaceholderImage
                  asset={item.asset}
                  width={4}
                  height={3}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  zoomOnHover
                  className="w-full"
                />
                <span className="bg-bg/70 text-fg absolute top-3 right-3 rounded-full p-2 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </button>
              {!compact ? (
                <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="text-fg-secondary text-sm">{item.context}</span>
                  {item.date ? (
                    <span className="text-fg-muted shrink-0 font-mono text-xs">{item.date}</span>
                  ) : null}
                </figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>

      <Modal
        open={current !== null && current !== undefined}
        onClose={() => setIndex(null)}
        aria-label="Image viewer"
        className="bg-bg w-[min(94vw,1100px)] max-w-none p-0"
      >
        {current ? (
          <div
            onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX;
              if (touchStart !== null && end !== undefined && Math.abs(end - touchStart) > 50)
                step(end < touchStart ? 1 : -1);
              setTouchStart(null);
            }}
          >
            <div className="relative">
              <PlaceholderImage
                key={current.id}
                asset={current.asset}
                width={16}
                height={10}
                sizes="94vw"
                className="w-full rounded-none border-0"
              />
              <button
                type="button"
                onClick={() => setIndex(null)}
                aria-label="Close image viewer"
                className="bg-bg/70 text-fg absolute top-3 right-3 rounded-full p-2 backdrop-blur-md"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="text-fg text-sm font-medium">{current.asset.alt}</p>
                <p className="text-fg-muted mt-1 text-xs">
                  {current.context}
                  {current.date ? ` · ${current.date}` : ''}
                  {current.href ? (
                    <>
                      {' · '}
                      <Link
                        href={current.href}
                        className="text-fg-secondary hover:text-fg inline-flex items-center gap-0.5 underline-offset-2 hover:underline"
                      >
                        Related project <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </Link>
                    </>
                  ) : null}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-fg-muted font-mono text-xs" aria-live="polite">
                  {(index ?? 0) + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="border-border hover:border-fg/40 text-fg rounded-full border p-2"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="border-border hover:border-fg/40 text-fg rounded-full border p-2"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
