/**
 * lib/first-mover.test.ts — first-mover lag statistics.
 */

import { describe, expect, it } from 'vitest';
import { firstMoverSummary } from '@/lib/first-mover';

describe('firstMoverSummary', () => {
  const s = firstMoverSummary();

  it('covers most of the corpus', () => {
    expect(s.total).toBeGreaterThan(500);
    expect(s.withLag / s.total).toBeGreaterThan(0.9);
  });

  it('buckets sum to withLag', () => {
    expect(s.buckets.reduce((a, b) => a + b.count, 0)).toBe(s.withLag);
    expect(s.koreaLeads + s.sameYear + s.lagged).toBe(s.withLag);
  });

  it('has a sane median', () => {
    expect(s.medianLag).not.toBeNull();
    expect(s.medianLag!).toBeGreaterThanOrEqual(0);
    expect(s.medianLag!).toBeLessThanOrEqual(20);
  });

  it('fastest list is sorted most-negative first', () => {
    for (let i = 1; i < s.fastest.length; i++) {
      expect(s.fastest[i].lagYears).toBeGreaterThanOrEqual(s.fastest[i - 1].lagYears);
    }
    expect(s.fastest[0].lagYears).toBeLessThanOrEqual(0);
  });

  it('slowest list is sorted most-positive first', () => {
    for (let i = 1; i < s.slowest.length; i++) {
      expect(s.slowest[i].lagYears).toBeLessThanOrEqual(s.slowest[i - 1].lagYears);
    }
    expect(s.slowest[0].lagYears).toBeGreaterThan(10);
  });

  it('known Korea-lead and long-lag patterns appear', () => {
    const ids = [...s.fastest, ...s.slowest].map(o => o.id);
    // busan SDG localization and C40 Gyeonggi are known Korea-lead cases;
    // ILO labor conventions are the long-lag tail.
    expect(ids).toContain('busan-sdg-localization');
    expect(ids.some(id => /^ilo-/.test(id))).toBe(true);
  });

  it('outliers carry titles and tiers', () => {
    for (const o of [...s.fastest, ...s.slowest]) {
      expect(o.id.length).toBeGreaterThan(0);
      expect(o.tier.length).toBeGreaterThan(0);
    }
  });
});