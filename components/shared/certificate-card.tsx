import { Award, Download } from 'lucide-react';
import type { Certificate } from '@/types/content';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import { formatYearMonth } from '@/utils/format-date';
import { assetPath } from '@/utils/asset-path';
import { cn } from '@/utils/cn';

export interface CertificateCardProps {
  certificate: Certificate;
  /**
   * compact  — one line, for lists inside Education/Project pages
   * expanded — row with icon and download, for the Resume
   * grid     — thumbnail card, for the Certificate Library
   */
  variant?: 'compact' | 'expanded' | 'grid';
  className?: string;
}

const categoryLabel: Record<Certificate['category'], string> = {
  engineering: 'Engineering',
  science: 'Science',
  programming: 'Programming',
  industrial: 'Industrial',
  professional: 'Professional',
  academic: 'Academic',
};

/**
 * The single certificate component (architecture review §16.2). No section
 * implements its own certificate markup — it picks a variant here.
 * Downloads only render for certificates whose file actually exists.
 */
export function CertificateCard({
  certificate,
  variant = 'expanded',
  className,
}: CertificateCardProps) {
  const available = !certificate.file.isPlaceholder;
  const meta = `${certificate.issuer} · ${formatYearMonth(certificate.date)}`;

  if (variant === 'compact') {
    return (
      <div className={cn('flex items-start gap-3', className)}>
        <Award className="text-fg-muted mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-fg text-sm font-medium">{certificate.title}</p>
          <p className="text-fg-muted text-xs">{meta}</p>
        </div>
      </div>
    );
  }

  const download = available ? (
    <a
      href={assetPath(certificate.file.src)}
      download
      className="text-fg-secondary hover:text-fg inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
    >
      <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
    </a>
  ) : (
    <span className="text-fg-muted text-xs">Scan coming soon</span>
  );

  if (variant === 'grid') {
    return (
      <article
        className={cn(
          'border-border bg-surface/60 rounded-card flex h-full flex-col overflow-hidden border',
          className,
        )}
      >
        <PlaceholderImage
          asset={certificate.file}
          width={4}
          height={3}
          kind="document"
          className="rounded-none border-0 border-b"
        />
        <div className="flex flex-1 flex-col p-5">
          <p className="text-fg-muted font-mono text-[11px] tracking-[0.18em] uppercase">
            {categoryLabel[certificate.category]}
          </p>
          <h3 className="text-fg mt-2 text-base leading-snug font-semibold">{certificate.title}</h3>
          <p className="text-fg-muted mt-1 text-sm">{meta}</p>
          <div className="mt-auto pt-4">{download}</div>
        </div>
      </article>
    );
  }

  return (
    <div
      className={cn(
        'border-border flex items-center justify-between gap-4 border-b py-3.5 last:border-b-0',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <Award className="text-fg-muted mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-fg text-sm font-medium">{certificate.title}</p>
          <p className="text-fg-muted text-xs">{meta}</p>
        </div>
      </div>
      <div className="shrink-0">{download}</div>
    </div>
  );
}
