import { describe, expect, it } from 'vitest';
import { globalStandardsSummary } from './global-standards';
import { firstMoverSummary } from './first-mover';

describe('globalStandardsSummary', () => {
  const s = globalStandardsSummary();

  it('koreaLed lists only negative-lag patterns, most negative first', () => {
    expect(s.koreaLed.length).toBeGreaterThan(0);
    for (const o of s.koreaLed) expect(o.lagYears).toBeLessThan(0);
    const lags = s.koreaLed.map((o) => o.lagYears);
    expect(lags).toEqual([...lags].sort((a, b) => a - b));
  });

  it('koreaLed agrees with firstMoverSummary.koreaLeads count when truncated', () => {
    const fm = firstMoverSummary();
    expect(s.koreaLed.length).toBeLessThanOrEqual(fm.koreaLeads);
  });

  it('sameYear lists zero-lag patterns, deterministically ordered', () => {
    expect(s.sameYear.length).toBeGreaterThan(0);
    for (const o of s.sameYear) expect(o.lagYears).toBe(0);
    const ids = s.sameYear.map((o) => o.id);
    expect(ids).toEqual([...ids].sort());
  });

  it('longWaits lists only 50y+ standards, longest first', () => {
    expect(s.longWaits.length).toBeGreaterThan(0);
    for (const o of s.longWaits) expect(o.lagYears).toBeGreaterThanOrEqual(50);
    const lags = s.longWaits.map((o) => o.lagYears);
    expect(lags).toEqual([...lags].sort((a, b) => b - a));
    // The deepest order in the corpus is an ILO labor standard.
    expect(s.longWaits[0].id).toBe('ilo-labor-1');
  });

  it('carries measured/total corpus figures consistent with firstMoverSummary', () => {
    const fm = firstMoverSummary();
    expect(s.measured).toBe(fm.withLag);
    expect(s.total).toBe(fm.total);
  });

  it('each order carries a title and tier', () => {
    for (const o of [...s.koreaLed, ...s.sameYear, ...s.longWaits]) {
      expect(o.title.length).toBeGreaterThan(2);
      expect(['A', 'B', 'C', 'D']).toContain(o.tier);
    }
  });
});