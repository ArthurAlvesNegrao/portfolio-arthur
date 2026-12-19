import { cn } from '@/utils/cn';

/** Monochrome monogram used in the navbar, footer and favicon. */
export function BrandMark({ initials, className }: { initials: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'border-fg/70 text-fg relative inline-flex h-9 w-9 items-center justify-center rounded-[10px] border text-[13px] font-extrabold tracking-wide',
        className,
      )}
    >
      {initials}
      <span className="bg-fg absolute top-1/2 -right-[3px] h-[5px] w-[5px] -translate-y-1/2 rounded-full" />
    </span>
  );
}
