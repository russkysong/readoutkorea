/**
 * lib/family-network.test.ts — per-origin-family aggregation over the
 * enriched corpus. Pure functions; no rendering.
 */

import { describe, expect, it } from 'vitest';
import { familyNetworkSummary, familyLabel } from '@/lib/family-network';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

describe('familyNetworkSummary', () => {
  const summary = familyNetworkSummary();

  it('covers every family in the corpus with positive counts', () => {
    expect(summary.familyCount).toBeGreaterThan(10);
    for (const f of summary.families) {
      expect(f.patternCount).toBeGreaterThan(0);
      expect(f.tierA).toBeLessThanOrEqual(f.patternCount);
    }
  });

  it('ranks families by pattern count desc, then tier-A desc', () => {
    for (let i = 1; i < summary.families.length; i++) {
      const prev = summary.families[i - 1];
      const cur = summary.families[i];
      expect(prev.patternCount >= cur.patternCount).toBe(true);
      if (prev.patternCount === cur.patternCount) {
        expect(prev.tierA >= cur.tierA).toBe(true);
      }
    }
  });

  it('gives the big families their known programs and intermediaries', () => {
    const byFam = new Map(summary.families.map((f) => [f.family, f]));
    const un = byFam.get('UN');
    expect(un).toBeDefined();
    expect(un!.topPrograms.length).toBeGreaterThan(0);
    // UN is the biggest family; Paris/SDGs should surface among its programs.
    expect(un!.topPrograms.some((p) => /Paris|Agenda 2030/.test(p.name))).toBe(true);

    const fin = byFam.get('Financial');
    expect(fin).toBeDefined();
    expect(fin!.topPrograms.some((p) => /Basel/.test(p.name))).toBe(true);
    expect(fin!.topIntermediaries.some((i) => /KoFIU/.test(i.name))).toBe(true);
  });

  it('picks a representative that exists in the corpus', () => {
    const ids = new Set(enrichedPatterns.map((p) => p.id));
    for (const f of summary.families) {
      expect(f.representativeId).not.toBeNull();
      expect(ids.has(f.representativeId!)).toBe(true);
    }
  });

  it('reports earliest years within the temporal pack range', () => {
    for (const f of summary.families) {
      if (f.earliestGlobalYear !== null) {
        expect(f.earliestGlobalYear).toBeGreaterThanOrEqual(1900);
        expect(f.earliestGlobalYear).toBeLessThanOrEqual(new Date().getFullYear());
      }
    }
    // At least the old bodies date back far.
    expect(summary.families.some((f) => (f.earliestGlobalYear ?? 9999) < 1960)).toBe(true);
  });

  it('caps top lists at the requested width', () => {
    const tight = familyNetworkSummary(enrichedPatterns, 1);
    for (const f of tight.families) {
      expect(f.topPrograms.length).toBeLessThanOrEqual(1);
      expect(f.topIntermediaries.length).toBeLessThanOrEqual(1);
    }
  });
});

describe('familyLabel', () => {
  it('passes taxonomy keys through and names the Other bucket', () => {
    expect(familyLabel('UN')).toBe('UN');
    expect(familyLabel('Financial')).toBe('Financial');
    expect(familyLabel('Other')).toBe('Other');
  });
});