import { afterEach, describe, expect, it } from 'vitest';
import { assetPath } from '@/utils/asset-path';
import { formatPeriod, formatYearMonth } from '@/utils/format-date';

describe('assetPath', () => {
  const original = process.env.NEXT_PUBLIC_BASE_PATH;
  afterEach(() => {
    process.env.NEXT_PUBLIC_BASE_PATH = original;
  });

  it('prefixes root-relative paths with the basePath', () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '/portfolio-arthur';
    expect(assetPath('/assets/a.jpg')).toBe('/portfolio-arthur/assets/a.jpg');
    expect(assetPath('assets/a.jpg')).toBe('/portfolio-arthur/assets/a.jpg');
  });

  it('leaves absolute URLs untouched', () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '/portfolio-arthur';
    expect(assetPath('https://example.com/a.png')).toBe('https://example.com/a.png');
    expect(assetPath('mailto:a@b.c')).toBe('mailto:a@b.c');
  });
});

describe('format-date', () => {
  it('formats year-month and bare years', () => {
    expect(formatYearMonth('2025-08')).toBe('Aug 2025');
    expect(formatYearMonth('2024')).toBe('2024');
  });

  it('renders open ranges as Present', () => {
    expect(formatPeriod({ start: '2025-08' })).toBe('Aug 2025 — Present');
  });

  it('marks future end dates as expected', () => {
    const now = new Date(2026, 11, 1);
    expect(formatPeriod({ start: '2024', end: '2028-12' }, now)).toBe('2024 — Dec 2028 (expected)');
    expect(formatPeriod({ start: '2022', end: '2023-12' }, now)).toBe('2022 — Dec 2023');
  });

  it('collapses single-year ranges', () => {
    expect(formatPeriod({ start: '2024', end: '2024' })).toBe('2024');
  });
});
