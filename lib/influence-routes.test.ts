import { describe, expect, it } from 'vitest';
import { influenceRoute, influenceRouteNames } from '@/lib/influence-routes';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

describe('influence routes', () => {
  it('gives every short recorded mechanism a plain name', () => {
    const terms = new Set(enrichedPatterns.flatMap((p) => p.influenceMechanism).filter((m) => m.split(' ').length <= 3));
    expect([...terms].filter((m) => influenceRoute(m).key === 'Other')).toEqual([]);
  });

  it('merges mechanisms that share a name', () => {
    expect(influenceRouteNames(['emulation', 'regulatory emulation'])).toEqual(['Copying other countries']);
  });
});
