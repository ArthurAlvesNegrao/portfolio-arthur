import Image from 'next/image';
import { ImageIcon, FileText, User } from 'lucide-react';
import type { MediaAsset } from '@/types/content';
import { resolveAlt } from '@/utils/image-placeholder';
import { assetPath } from '@/utils/asset-path';
import { cn } from '@/utils/cn';

export interface PlaceholderImageProps {
  asset: MediaAsset;
  className?: string;
  /** Forwarded to next/image. Required unless `fill` is used. */
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  /** Picks the icon shown while the real asset is pending. */
  kind?: 'image' | 'portrait' | 'document';
  /** Hover zoom (spec Chapter 6: images scale 1.00 → 1.05). */
  zoomOnHover?: boolean;
}

/**
 * The one place that decides how to render a MediaAsset. Per
 * CONTENT_GUIDE.md: no section component branches on `asset.isPlaceholder`
 * itself; it just renders `<PlaceholderImage asset={...} />`.
 *
 * While an asset is pending, it renders a deliberate "blueprint" panel —
 * grid, crop marks and a caption — so the page reads as intentional and
 * the layout never shifts when the real file lands (spec: "Never break the
 * layout").
 */
export function PlaceholderImage({
  asset,
  className,
  width,
  height,
  fill,
  sizes,
  priority,
  kind = 'image',
  zoomOnHover,
}: PlaceholderImageProps) {
  const alt = resolveAlt(asset);

  if (asset.isPlaceholder) {
    const Icon = kind === 'portrait' ? User : kind === 'document' ? FileText : ImageIcon;
    return (
      <div
        role="img"
        aria-label={alt}
        data-placeholder="true"
        className={cn(
          'bg-bg-secondary rounded-image border-border relative flex flex-col items-center justify-center gap-3 overflow-hidden border p-6 text-center',
          fill && 'absolute inset-0',
          className,
        )}
        style={!fill && width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.04) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        {[
          'top-3 left-3 border-t border-l',
          'top-3 right-3 border-t border-r',
          'bottom-3 left-3 border-b border-l',
          'bottom-3 right-3 border-b border-r',
        ].map((corner) => (
          <span
            key={corner}
            aria-hidden="true"
            className={cn('border-fg-muted/60 absolute h-3 w-3', corner)}
          />
        ))}
        <Icon className="text-fg-muted relative h-7 w-7" strokeWidth={1.25} aria-hidden="true" />
        <span className="text-fg-muted relative max-w-[18rem] text-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded-image relative overflow-hidden',
        fill && 'absolute inset-0',
        className,
      )}
    >
      <Image
        src={assetPath(asset.src)}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        className={cn(
          'h-full w-full object-cover',
          zoomOnHover && 'transition-transform duration-500 ease-out group-hover:scale-105',
        )}
      />
    </div>
  );
}
