import type { Metadata } from 'next';
import { Cpu, Database, FlaskConical, Gauge, LayoutGrid, PenTool, Terminal } from 'lucide-react';
import { PageHeader, Section } from '@/components/shared/section';
import { Reveal } from '@/components/animations/reveal';
import { JsonLd } from '@/components/shared/json-ld';
import { interactiveCardClasses } from '@/components/shared/interactive-card';
import { getToolCategories } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { sectionCopy } from '@/data/sections';
import { cn } from '@/utils/cn';

export const metadata: Metadata = buildMetadata({
  title: 'Engineering Toolbox',
  description: sectionCopy.toolboxPage.description,
  path: '/toolbox/',
});

const ICONS = [Cpu, PenTool, FlaskConical, LayoutGrid, Gauge, Database, Terminal];

/** Engineering Toolbox (spec Chapter 5): floating cards by category. */
export default function ToolboxPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Toolbox', path: '/toolbox/' },
        ])}
      />
      <PageHeader {...sectionCopy.toolboxPage} />
      <Section className="pt-0 md:pt-0">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {getToolCategories().map((category, index) => {
            const Icon = ICONS[index % ICONS.length] ?? Cpu;
            return (
              <li key={category.id}>
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <article className={cn(interactiveCardClasses, 'h-full p-6 md:p-8')}>
                    <Icon
                      aria-hidden="true"
                      className="text-fg-secondary h-5 w-5"
                      strokeWidth={1.5}
                    />
                    <h2 className="text-fg mt-6 text-lg font-semibold tracking-tight">
                      {category.name}
                    </h2>
                    <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
                      {category.description}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {category.tools.map((tool) => (
                        <li
                          key={tool}
                          className="border-border bg-bg-secondary text-fg rounded-lg border px-3 py-1.5 font-mono text-xs"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
