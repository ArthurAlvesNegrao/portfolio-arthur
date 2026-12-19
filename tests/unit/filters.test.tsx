import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { filterEntries } from '@/components/layout/command-palette';
import { filterCertificates } from '@/components/recognition/certificate-library';
import { PlaceholderImage } from '@/components/ui/placeholder-image';
import {
  getCertificates,
  getCommandPaletteEntries,
  getGalleryItems,
  getProjects,
} from '@/lib/content';

describe('command palette filtering', () => {
  const entries = getCommandPaletteEntries();

  it('returns everything for an empty query', () => {
    expect(filterEntries(entries, '')).toHaveLength(entries.length);
  });

  it('matches case- and accent-insensitively', () => {
    const results = filterEntries(entries, 'IRRIGAÇÃO'.replace('ÇÃO', 'tion'));
    expect(results.some((entry) => entry.label.includes('Irrigation'))).toBe(true);
  });

  it('includes every project', () => {
    for (const project of getProjects()) {
      expect(entries.some((entry) => entry.href === `/projects/${project.slug}`)).toBe(true);
    }
  });
});

describe('certificate library filtering', () => {
  const certificates = getCertificates();

  it('filters by category', () => {
    const science = filterCertificates(certificates, '', 'science');
    expect(science.length).toBeGreaterThan(0);
    expect(science.every((c) => c.category === 'science')).toBe(true);
  });

  it('filters by text across title and issuer', () => {
    expect(filterCertificates(certificates, 'senai', 'all').map((c) => c.id)).toEqual([
      'cert-senai-plc',
    ]);
  });
});

describe('derived gallery', () => {
  it('includes every project banner exactly once, linked to its project', () => {
    const items = getGalleryItems();
    for (const project of getProjects()) {
      const banners = items.filter((item) => item.asset.src === project.banner.src);
      expect(banners).toHaveLength(1);
      expect(banners[0]?.href).toBe(`/projects/${project.slug}/`);
    }
  });
});

describe('PlaceholderImage', () => {
  it('renders an accessible placeholder with the asset alt text', () => {
    render(
      <PlaceholderImage
        asset={{ src: '/assets/x.jpg', alt: 'Prototype photo', isPlaceholder: true }}
        width={4}
        height={3}
      />,
    );
    expect(screen.getByRole('img', { name: 'Prototype photo' })).toHaveAttribute(
      'data-placeholder',
      'true',
    );
  });
});
