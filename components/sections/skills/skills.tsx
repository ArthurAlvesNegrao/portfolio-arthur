import type { SectionCopy, SkillCategory } from '@/types/content';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/reveal';
import { Section, SectionHeading } from '@/components/shared/section';
import { SkillMeter } from '@/components/shared/skill-meter';

/**
 * Engineering dashboard (spec Chapter 5): categories that carry a level
 * render as animated meters; the rest render as badges — no invented
 * precision for tools and soft skills.
 */
export function Skills({
  heading,
  categories,
}: {
  heading: SectionCopy;
  categories: readonly SkillCategory[];
}) {
  const metered = categories.filter((category) =>
    category.skills.some((skill) => skill.level !== undefined),
  );
  const listed = categories.filter((category) =>
    category.skills.every((skill) => skill.level === undefined),
  );

  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading id="skills-title" {...heading} />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {metered.map((category) => (
          <Reveal
            key={category.id}
            className="border-border bg-surface/50 rounded-card border p-6 md:p-8"
          >
            <h3 className="text-fg-muted mb-6 font-mono text-xs tracking-[0.18em] uppercase">
              {category.name}
            </h3>
            <div className="space-y-5">
              {category.skills.map((skill, index) => (
                <SkillMeter
                  key={skill.id}
                  name={skill.name}
                  level={skill.level ?? 0}
                  index={index}
                />
              ))}
            </div>
            <p className="text-fg-muted mt-6 text-xs">Self-assessment.</p>
          </Reveal>
        ))}
        <div className="grid gap-6">
          {listed.map((category, index) => (
            <Reveal
              key={category.id}
              delay={index * 0.08}
              className="border-border bg-surface/50 rounded-card border p-6 md:p-8"
            >
              <h3 className="text-fg-muted mb-5 font-mono text-xs tracking-[0.18em] uppercase">
                {category.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill.id}>
                    <Badge className="text-sm">{skill.name}</Badge>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
