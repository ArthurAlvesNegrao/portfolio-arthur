'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { m, useScroll, useSpring } from 'framer-motion';
import { useIntersectionOnce } from '@/hooks/use-intersection-once';
import { cn } from '@/utils/cn';

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  description: string;
  /** Resolved link to the entity this milestone refers to, if any. */
  href?: string;
  linkLabel?: string;
}

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const [ref, inView] = useIntersectionOnce<HTMLLIElement>({
    rootMargin: '0px 0px -20% 0px',
    threshold: 0.2,
  });
  const left = index % 2 === 0;

  return (
    <li ref={ref} className="relative grid gap-4 pl-10 md:grid-cols-2 md:gap-16 md:pl-0">
      {/* Node: appears → connects → lights up (spec Chapter 6). */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-1.5 left-[7px] h-[11px] w-[11px] rounded-full border transition-all duration-700 md:left-1/2 md:-translate-x-1/2',
          inView
            ? 'border-fg bg-fg shadow-[0_0_0_6px_rgb(255_255_255/0.08),0_0_24px_rgb(255_255_255/0.35)]'
            : 'border-border bg-bg',
        )}
      />
      <div
        className={cn(
          'transition-[opacity,transform] duration-700 ease-out',
          left ? 'md:pr-4 md:text-right' : 'md:col-start-2 md:pl-4',
          inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
        data-reveal=""
      >
        <p className="text-fg-muted font-mono text-xs tracking-[0.2em]">{entry.year}</p>
        <h3 className="text-fg mt-2 text-xl font-semibold tracking-tight">{entry.title}</h3>
        <p className="text-fg-secondary mt-2 text-sm leading-relaxed">{entry.description}</p>
        {entry.href ? (
          <Link
            href={entry.href}
            className="group text-fg mt-3 inline-flex items-center gap-1.5 text-sm font-medium"
          >
            {entry.linkLabel ?? 'Learn more'}
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        ) : null}
      </div>
    </li>
  );
}

/**
 * Engineering Journey timeline. The spine "grows" with scroll and each
 * node lights up when reached. Shared by the Home Journey section and the
 * Recognition page's scientific timeline.
 */
export function Timeline({ entries, label }: { entries: readonly TimelineEntry[]; label: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div ref={containerRef} className="relative">
      <div
        aria-hidden="true"
        className="bg-border absolute top-0 bottom-0 left-[12px] w-px md:left-1/2"
      />
      <m.div
        aria-hidden="true"
        style={{ scaleY }}
        className="from-fg via-fg/70 absolute top-0 bottom-0 left-[12px] w-px origin-top bg-gradient-to-b to-transparent md:left-1/2"
      />
      <ol aria-label={label} className="relative space-y-12 md:space-y-10">
        {entries.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} index={index} />
        ))}
      </ol>
    </div>
  );
}
