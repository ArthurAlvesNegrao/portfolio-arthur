import { Section, SectionHeading } from '@/components/shared/section';
import type { SectionCopy } from '@/types/content';
import { Timeline, type TimelineEntry } from '@/components/shared/timeline';

/** Engineering Journey (spec Chapter 4): the story told as a timeline. */
export function Journey({
  heading,
  entries,
}: {
  heading: SectionCopy;
  entries: readonly TimelineEntry[];
}) {
  return (
    <Section id="journey" labelledBy="journey-title">
      <SectionHeading id="journey-title" {...heading} align="center" />
      <Timeline entries={entries} label="Engineering journey milestones" />
    </Section>
  );
}
