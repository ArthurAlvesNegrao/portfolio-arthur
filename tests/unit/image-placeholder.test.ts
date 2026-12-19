import { describe, expect, it } from 'vitest';
import { isPlaceholderAsset, placeholderLabel, resolveAlt } from '@/utils/image-placeholder';
import type { MediaAsset } from '@/types/content';

describe('image-placeholder utils', () => {
  const placeholder: MediaAsset = {
    src: '/assets/profile/hero-profile.jpg',
    alt: 'Professional portrait',
    isPlaceholder: true,
  };
  const real: MediaAsset = {
    src: '/assets/profile/hero-profile.jpg',
    alt: 'Professional portrait',
    isPlaceholder: false,
  };

  it('isPlaceholderAsset reflects the flag', () => {
    expect(isPlaceholderAsset(placeholder)).toBe(true);
    expect(isPlaceholderAsset(real)).toBe(false);
  });

  it('placeholderLabel includes the filename', () => {
    expect(placeholderLabel(placeholder)).toContain('hero-profile.jpg');
  });

  it('resolveAlt returns the given alt text when present', () => {
    expect(resolveAlt(placeholder)).toBe('Professional portrait');
  });

  it('resolveAlt falls back when alt is empty', () => {
    expect(resolveAlt({ ...placeholder, alt: '   ' })).toBe(
      'Image placeholder — description pending',
    );
  });
});
