import type { Certificate, Education as EducationEntry, SectionCopy } from '@/types/content';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { EducationCard } from './education-card';

export interface EducationProps {
  heading: SectionCopy;
  items: readonly { entry: EducationEntry; certificates: readonly Certificate[] }[];
}

export function Education({ heading, items }: EducationProps) {
  return (
    <Section id="education" labelledBy="education-title">
      <SectionHeading id="education-title" {...heading} />
      <div className="space-y-4">
        {items.map(({ entry, certificates }, index) => (
          <Reveal key={entry.id} delay={index * 0.08}>
            <EducationCard entry={entry} certificates={certificates} defaultOpen={index === 0} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
