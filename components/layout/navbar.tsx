'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/brand-icons';
import type { NavItem } from '@/types/content';
import { useActiveSection } from '@/hooks/use-active-section';
import { useScrolled } from '@/hooks/use-scrolled';
import { BrandMark } from './brand-mark';
import { cn } from '@/utils/cn';

export interface NavbarProps {
  items: readonly NavItem[];
  name: string;
  initials: string;
  githubUrl: string;
  linkedinUrl: string;
}

/** Anchor items always point at the Home page so they work from any route. */
function resolveHref(item: NavItem) {
  return item.kind === 'anchor' ? `/${item.href}` : item.href;
}

function isRouteActive(pathname: string, item: NavItem) {
  if (item.kind !== 'route') return false;
  if (item.href === '/') return false;
  return pathname.startsWith(item.href);
}

/**
 * Sticky navbar (spec Chapter 3/6): transparent at the top, glass after
 * scrolling, current section highlighted automatically. Collapses into an
 * accessible full-screen menu below the xl breakpoint.
 */
export function Navbar({ items, name, initials, githubUrl, linkedinUrl }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const anchorIds = items.filter((i) => i.kind === 'anchor').map((i) => i.href.slice(1));
  const activeSection = useActiveSection(anchorIds, isHome);

  // Close the mobile menu on navigation ("adjust state on prop change"
  // pattern — no effect, no extra render pass).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const openPalette = () => window.dispatchEvent(new Event('open-command-palette'));

  return (
    <header
      role="banner"
      className={cn(
        'fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || open
          ? 'border-border/70 bg-bg/70 border-b backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 md:h-[4.5rem]"
      >
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${name} — home`}>
          <BrandMark initials={initials} />
          <span className="text-fg hidden text-sm font-semibold tracking-tight sm:inline">
            {name}
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {items.map((item) => {
            const active =
              isHome && item.kind === 'anchor'
                ? activeSection === item.href.slice(1)
                : isRouteActive(pathname, item);
            return (
              <li key={item.id}>
                <Link
                  href={resolveHref(item)}
                  aria-current={active ? (item.kind === 'route' ? 'page' : 'location') : undefined}
                  className={cn(
                    'relative block rounded-full px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-300',
                    active ? 'text-fg' : 'text-fg-muted hover:text-fg',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'bg-fg absolute inset-x-3 -bottom-0.5 h-px origin-left transition-transform duration-500',
                      active ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={openPalette}
            className="border-border text-fg-muted hover:text-fg hover:border-fg/40 hidden items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors md:inline-flex"
            aria-label="Open quick navigation (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <kbd className="font-mono text-[11px] whitespace-nowrap">Ctrl K</kbd>
          </button>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-fg-muted hover:text-fg rounded-full p-2 transition-colors"
          >
            <GithubIcon className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-fg-muted hover:text-fg rounded-full p-2 transition-colors"
          >
            <LinkedinIcon className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="text-fg rounded-full p-2 xl:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-border/70 bg-bg/95 h-[calc(100dvh-4rem)] overflow-y-auto border-t px-5 pt-6 pb-10 xl:hidden"
      >
        <ul className="flex flex-col">
          {items.map((item, index) => (
            <li key={item.id} className="border-border/60 border-b">
              <Link
                ref={index === 0 ? firstLinkRef : undefined}
                href={resolveHref(item)}
                onClick={() => setOpen(false)}
                className="text-fg flex items-baseline justify-between py-4 text-2xl font-semibold tracking-tight"
              >
                {item.label}
                <span className="text-fg-muted font-mono text-xs">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
