import { describe, expect, it } from 'vitest';
import {
  getProjectBySlug,
  getFeaturedProject,
  getCertificateById,
  getCertificatesByIds,
  getCertificatesForProject,
  getScientificEventsForProject,
  resolveTimelineNodeRef,
  getTimeline,
} from '@/lib/content';

describe('lib/content', () => {
  it('getProjectBySlug finds a real project and returns undefined for an unknown slug', () => {
    expect(getProjectBySlug('intelligent-irrigation')?.title).toBe(
      'Intelligent Irrigation for Clay Soils',
    );
    expect(getProjectBySlug('does-not-exist')).toBeUndefined();
  });

  it('getFeaturedProject returns exactly the one project flagged featured', () => {
    const featured = getFeaturedProject();
    expect(featured?.id).toBe('intelligent-irrigation');
  });

  it('getCertificateById resolves a known id and returns undefined for an unknown one', () => {
    expect(getCertificateById('cert-senai-plc')?.issuer).toBe('SENAI');
    expect(getCertificateById('cert-does-not-exist')).toBeUndefined();
  });

  it('getCertificatesByIds resolves multiple ids and silently drops unknown ones', () => {
    const result = getCertificatesByIds(['cert-senai-plc', 'cert-unknown', 'cert-mostra3m']);
    expect(result.map((c) => c.id)).toEqual(['cert-senai-plc', 'cert-mostra3m']);
  });

  it('getCertificatesForProject resolves the irrigation project certificate', () => {
    const result = getCertificatesForProject('intelligent-irrigation');
    expect(result.some((c) => c.id === 'cert-mostra3m')).toBe(true);
  });

  it('getScientificEventsForProject finds every event that references the project', () => {
    const events = getScientificEventsForProject('intelligent-irrigation');
    expect(events.length).toBeGreaterThan(0);
    expect(events.every((e) => e.projectId === 'intelligent-irrigation')).toBe(true);
  });

  it('resolveTimelineNodeRef resolves every non-milestone node in the real timeline data', () => {
    const timeline = getTimeline();
    for (const node of timeline) {
      if (!node.ref) continue;
      const resolved = resolveTimelineNodeRef(node);
      expect(resolved).not.toBeNull();
      if (node.ref.type === 'milestone') {
        expect(resolved?.entity).toBeNull();
      } else {
        expect(resolved?.entity).toBeTruthy();
      }
    }
  });
});
