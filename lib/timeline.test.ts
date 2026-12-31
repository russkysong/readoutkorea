import { describe, expect, it } from 'vitest';
import contentDate from '@/data/content-date.json';
import patternTemporal from '@/data/pattern-temporal.json';
import { buildHomeData } from '@/lib/home-data';
import { YEAR_BASIS_LABELS } from '@/lib/echo-timeline';
import { enrichedPatterns } from '@/lib/pattern-enrichment';
import { sortDated, splitByDates, summariseGaps, timeAxis, type Years } from '@/lib/timeline';

const YEARS = patternTemporal as Record<string, Years>;

describe('timeline of dated patterns', () => {
  const { dated, undated } = splitByDates(enrichedPatterns, (p) => YEARS[p.id]);

  it('counts every pattern once, drawn or listed as missing a year', () => {
    expect(dated.length + undated.length).toBe(enrichedPatterns.length);
    expect(undated.every((u) => !u.globalYear || !u.koreanYear)).toBe(true);
  });

  it('reports the figures the record supports', () => {
    expect(summariseGaps(dated)).toEqual({ total: 549, globalFirst: 388, sameYear: 20, koreaFirst: 141, median: 4 });
    expect(undated.length).toBe(20);
    expect(buildHomeData().gaps).toEqual(summariseGaps(dated));
  });

  it('draws the same years the pattern pages state', () => {
    for (const { pattern, globalYear, koreanYear, gap } of dated) {
      const onPage = pattern.echoTimeline;
      expect([onPage?.global?.year, onPage?.korean?.year, onPage?.lagYears], pattern.id).toEqual([globalYear, koreanYear, gap]);
    }
  });

  it('dates the Korean side by something that has happened, with a known label', () => {
    const now = new Date(contentDate.date).getFullYear();
    for (const [id, row] of Object.entries(patternTemporal as Record<string, Years & { koreanYearBasis?: string }>)) {
      expect(row.koreanYear ?? 0, id).toBeLessThanOrEqual(now);
      if (row.koreanYearBasis) expect(Object.keys(YEAR_BASIS_LABELS), id).toContain(row.koreanYearBasis);
    }
  });

  it('states both recorded years in the English and Korean date lines', () => {
    const rows = patternTemporal as Record<string, Years & { datesKo?: string }>;
    for (const p of enrichedPatterns) {
      const row = rows[p.id];
      if (!row?.datesKo) continue;
      for (const year of [row.globalYear, row.koreanYear]) if (year) {
        expect(row.datesKo, p.id).toContain(String(year));
        expect(p.date, p.id).toContain(String(year));
      }
    }
  });

  it('keeps every line inside the axis', () => {
    const axis = timeAxis(dated);
    for (const r of dated) for (const y of [r.globalYear, r.koreanYear]) {
      expect(axis.at(y)).toBeGreaterThanOrEqual(0);
      expect(axis.at(y)).toBeLessThanOrEqual(100);
    }
    expect(axis.ticks.length).toBeLessThanOrEqual(10);
    expect(timeAxis([{ globalYear: 2024, koreanYear: 2024 }])).toMatchObject({ from: 2020, to: 2040 });
  });

  it('never treats one known year as a pair', () => {
    const one = splitByDates([{ id: 'a' }, { id: 'b' }], (p) => (p.id === 'a' ? { koreanYear: 2026 } : undefined));
    expect(one.dated).toEqual([]);
    expect(one.undated).toHaveLength(2);
  });

  it('sorts and takes the median of an even count', () => {
    const rows = splitByDates([{ id: 'a' }, { id: 'b' }], (p) => ({ globalYear: p.id === 'a' ? 2000 : 2010, koreanYear: 2013 })).dated;
    expect(sortDated(rows, 'newest').map((r) => r.pattern.id)).toEqual(['b', 'a']);
    expect(sortDated(rows, 'longest').map((r) => r.pattern.id)).toEqual(['a', 'b']);
    expect(summariseGaps(rows).median).toBe(8);
    expect(summariseGaps([]).median).toBeNull();
  });
});
