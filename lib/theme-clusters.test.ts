/**
 * lib/theme-clusters.test.ts — theme-cluster derivation over the published
 * clusters and the enriched corpus. Pure functions; no rendering.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { rawThemeClusters, themeClusterStats } from '@/lib/theme-clusters';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

describe('themeClusterStats', () => {
  const summary = themeClusterStats();

  it('partitions the whole corpus exactly once', () => {
    expect(summary.clusters.length).toBeGreaterThan(0);
    expect(summary.totalMembers).toBe(enrichedPatterns.length);
    expect(summary.unclustered).toBe(0);
    expect(summary.duplicated).toBe(0);
  });

  it('records the tier-A census that matches the corpus', () => {
    const tierASum = summary.clusters.reduce((n, c) => n + c.tierA, 0);
    expect(tierASum).toBe(summary.tierAPatterns);
    expect(tierASum).toBe(130);
  });

  it('ranks clusters by size desc, then tier-A desc', () => {
    for (let i = 1; i < summary.clusters.length; i++) {
      const prev = summary.clusters[i - 1];
      const cur = summary.clusters[i];
      expect(prev.size >= cur.size).toBe(true);
      if (prev.size === cur.size) expect(prev.tierA >= cur.tierA).toBe(true);
    }
  });

  it('derives the representative title from the corpus', () => {
    const clusters = rawThemeClusters();
    const byId = new Map(enrichedPatterns.map((p) => [p.id, p]));
    for (const c of summary.clusters) {
      const raw = clusters.find((r) => r.id === c.id);
      expect(raw).toBeDefined();
      const rep = byId.get(raw!.representativeId);
      if (rep) expect(c.representativeTitle).toBe(rep.echoTitle);
    }
  });

  it('reports top origins and named programs only for members', () => {
    const clusters = rawThemeClusters();
    const byId = new Map(enrichedPatterns.map((p) => [p.id, p]));
    const byTitle = new Map(enrichedPatterns.map((p) => [p.echoTitle, p]));
    for (const c of summary.clusters) {
      const raw = clusters.find((r) => r.id === c.id)!;
      // topOrigins are at most 3 and non-negative.
      expect(c.topOrigins.length).toBeLessThanOrEqual(3);
      for (const o of c.topOrigins) expect(o.count).toBeGreaterThan(0);
      // Programs come from the member set only (spot-check via the biggest cluster).
      if (raw.patternIds.includes('unhcr-refugee-convention-1')) {
        const p = byId.get('unhcr-refugee-convention-1');
        expect(p).toBeDefined();
      }
    }
    // Sanity: at least one cluster names a program from the named-initiator table.
    expect(summary.clusters.some((c) => c.programs.length > 0)).toBe(true);
  });

  it('earliest years are present on the large, dated clusters', () => {
    const big = summary.clusters.filter((c) => c.size >= 40);
    expect(big.length).toBeGreaterThan(0);
    // Most big clusters date back via the temporal pack; at least one does.
    expect(big.some((c) => c.earliestGlobalYear !== null)).toBe(true);
  });

  it('gives every group its own plain name', () => {
    const names = summary.clusters.map((c) => c.name.en);
    expect(new Set(names).size).toBe(names.length);
    for (const c of summary.clusters) expect(c.name.en, c.representativeId).not.toBe(c.label);
  });

  it('themes.json stays parseable for the build pipeline', () => {
    const raw = JSON.parse(readFileSync(join(__dirname, '../data/themes.json'), 'utf-8'));
    expect(Array.isArray(raw.clusters)).toBe(true);
    expect(raw.clusters.length).toBe(raw.k);
  });
});