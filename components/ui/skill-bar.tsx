import { ProgressBar } from './progress-bar';

export interface SkillBarProps {
  name: string;
  /** 0-100 */
  level: number;
  className?: string;
}

/** Labeled skill row — composes ProgressBar, adds the name + percentage. */
export function SkillBar({ name, level, className }: SkillBarProps) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-fg text-sm font-medium">{name}</span>
        <span className="text-fg-muted text-xs">{Math.round(level)}%</span>
      </div>
      <ProgressBar value={level} aria-label={`${name} proficiency`} />
    </div>
  );
}
