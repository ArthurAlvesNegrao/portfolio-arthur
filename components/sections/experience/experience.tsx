import type { Experience as ExperienceEntry, SectionCopy } from '@/types/content';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { ExperienceCard } from '@/components/shared/experience-card';

export function Experience({
  heading,
  items,
}: {
  heading: SectionCopy;
  items: readonly ExperienceEntry[];
}) {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading id="experience-title" {...heading} />
      <div className="space-y-6">
        {items.map((item) => (
          <Reveal key={item.id}>
            <ExperienceCard experience={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
