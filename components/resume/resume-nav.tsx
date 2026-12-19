'use client';

import { useActiveSection } from '@/hooks/use-active-section';
import { cn } from '@/utils/cn';

/** Sticky in-page navigation for the resume (spec Chapter 5 "Resume Navigation"). */
export function ResumeNav({ sections }: { sections: readonly { id: string; label: string }[] }) {
  const active = useActiveSection(sections.map((section) => section.id));
  return (
    <nav aria-label="Resume sections" className="no-print sticky top-24 hidden lg:block">
      <ul className="border-border space-y-1 border-l">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? 'location' : undefined}
              className={cn(
                '-ml-px block border-l py-1.5 pl-4 text-sm transition-colors',
                active === section.id
                  ? 'border-fg text-fg'
                  : 'text-fg-muted hover:text-fg border-transparent',
              )}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
