'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CornerDownLeft, Search } from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { cn } from '@/utils/cn';

export interface PaletteEntry {
  id: string;
  label: string;
  href: string;
  group: string;
}

/** Case/accent-insensitive match on label or group. Exported for tests. */
export function filterEntries(entries: readonly PaletteEntry[], query: string): PaletteEntry[] {
  const normalize = (value: string) =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const q = normalize(query.trim());
  if (!q) return [...entries];
  return entries.filter((entry) => normalize(`${entry.label} ${entry.group}`).includes(q));
}

/**
 * Quick navigation (spec Chapter 6 easter egg: "Ctrl + K to quickly
 * navigate to any section"). Opens with Ctrl/⌘+K or the navbar button;
 * fully keyboard operable (↑ ↓ Enter Esc) with a focus trap from Modal.
 */
export function CommandPalette({ entries }: { entries: readonly PaletteEntry[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const results = useMemo(() => filterEntries(entries, query), [entries, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setIndex(0);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    // Modal focuses its dialog first; move focus to the search field after.
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  const go = (entry: PaletteEntry | undefined) => {
    if (!entry) return;
    close();
    router.push(entry.href);
  };

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIndex((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIndex((value) => Math.max(value - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      go(results[index]);
    }
  };

  return (
    <Modal
      open={open}
      onClose={close}
      aria-label="Quick navigation"
      className="w-[min(92vw,560px)] max-w-none p-0"
    >
      <div className="border-border flex items-center gap-3 border-b px-4">
        <Search className="text-fg-muted h-4 w-4 shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Jump to a section, page or project…"
          aria-label="Search pages and sections"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[index] ? `${listId}-${results[index].id}` : undefined}
          className="text-fg placeholder:text-fg-muted h-14 w-full bg-transparent text-sm outline-none"
        />
        <kbd className="text-fg-muted border-border rounded border px-1.5 py-0.5 font-mono text-[10px]">
          ESC
        </kbd>
      </div>
      <ul
        id={listId}
        role="listbox"
        aria-label="Results"
        className="max-h-[50vh] overflow-y-auto p-2"
      >
        {results.length === 0 ? (
          <li className="text-fg-muted px-3 py-6 text-center text-sm">No matches for “{query}”.</li>
        ) : (
          results.map((entry, i) => (
            <li
              key={entry.id}
              id={`${listId}-${entry.id}`}
              role="option"
              aria-selected={i === index}
              onMouseEnter={() => setIndex(i)}
              onClick={() => go(entry)}
              className={cn(
                'flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors',
                i === index ? 'bg-fg/[0.08] text-fg' : 'text-fg-secondary',
              )}
            >
              <span>{entry.label}</span>
              <span className="text-fg-muted flex items-center gap-2 font-mono text-[11px] uppercase">
                {entry.group}
                {i === index ? <CornerDownLeft className="h-3 w-3" aria-hidden="true" /> : null}
              </span>
            </li>
          ))
        )}
      </ul>
    </Modal>
  );
}
