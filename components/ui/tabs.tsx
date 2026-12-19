'use client';

import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface TabItem<T extends string> {
  id: T;
  label: string;
}

export interface TabsProps<T extends string> {
  tabs: TabItem<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (id: T) => void;
  /** Render the panel content for the currently active tab. */
  children: (activeId: T) => ReactNode;
  className?: string;
}

/**
 * Generic tabs primitive — used by Resume section nav, Gallery category
 * filters, and the certificate library (spec Chapter 5). Fully keyboard
 * navigable (Left/Right/Home/End) per the accessibility requirements in
 * the architecture review §16.6.
 */
export function Tabs<T extends string>({
  tabs,
  value,
  defaultValue,
  onChange,
  children,
  className,
}: TabsProps<T>) {
  const groupId = useId();
  const firstTab = tabs[0];
  const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue ?? firstTab?.id);
  const activeId = value ?? internalValue ?? firstTab?.id;

  function select(id: T) {
    setInternalValue(id);
    onChange?.(id);
  }

  function handleKeyDown(event: React.KeyboardEvent, index: number) {
    if (tabs.length === 0) return;
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const next = tabs[nextIndex];
      if (next) {
        select(next.id);
        document.getElementById(`${groupId}-tab-${next.id}`)?.focus();
      }
    }
  }

  if (!activeId) return null;

  return (
    <div className={className}>
      <div role="tablist" className="border-border flex gap-2 border-b">
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              id={`${groupId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`${groupId}-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                'focus-visible:ring-fg focus-visible:ring-2 focus-visible:outline-none',
                'border-b-2 px-4 py-2.5 text-sm font-medium transition-colors duration-300',
                isActive
                  ? 'border-fg text-fg'
                  : 'text-fg-muted hover:text-fg-secondary border-transparent',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        id={`${groupId}-panel-${activeId}`}
        role="tabpanel"
        aria-labelledby={`${groupId}-tab-${activeId}`}
        className="pt-6"
      >
        {children(activeId)}
      </div>
    </div>
  );
}
