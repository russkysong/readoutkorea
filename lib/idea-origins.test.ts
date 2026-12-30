import { describe, expect, it } from 'vitest';
import { ministryGrid, topicGrid } from '@/lib/idea-origins';
import { enrichedPatterns } from '@/lib/pattern-enrichment';
import { ministryOf, originFamily } from '@/lib/provenance-taxonomy';

describe('topicGrid', () => {
  const chart = topicGrid();

  it('places every pattern that names a global body exactly once', () => {
    const ids = chart.rows.flatMap((t) => [...t.cells.values()].flat().map((p) => p.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBe(enrichedPatterns.filter((p) => p.echoOrigin[0]).length);
    expect(chart.included).toBe(ids.length);
  });

  it('marks a main body only when it leads alone', () => {
    for (const t of chart.rows) {
      const most = Math.max(...[...t.cells.values()].map((c) => c.length));
      const leaders = [...t.cells].filter(([, c]) => c.length === most).map(([k]) => k);
      if (t.main) expect(leaders).toEqual([t.main]);
    }
  });

  it('files UN treaties under the UN', () => {
    for (const o of ['UNCITRAL (UN Commission on International Trade Law)', 'CAT', 'CBD', 'Convention on the Rights of the Child'])
      expect(originFamily(o), o).toBe('UN');
    expect(originFamily('UNIDROIT')).toBe('Other');
  });
});

describe('ministryGrid', () => {
  const chart = ministryGrid();

  it('places every pattern that names a body and an agency exactly once', () => {
    const ids = chart.rows.flatMap((r) => [...r.cells.values()].flat().map((p) => p.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBe(enrichedPatterns.filter((p) => p.echoOrigin[0] && ministryOf(p.koreanAgency[0] ?? '')).length);
  });

  it('gives every row a full English name', () => {
    for (const r of chart.rows) expect(r.en).toMatch(/^[A-Z][A-Za-z, -]+ [A-Za-z, -]+$/);
    expect(chart.rows.at(-1)?.en).toBe('Other agencies');
  });

  it('joins a renamed ministry with its current name', () => {
    expect(ministryOf('환경부')).toEqual(ministryOf('기후에너지환경부(MCEE)'));
    expect(ministryOf('산업통상자원부')?.en).toBe('Ministry of Industry and Trade');
    expect(new Set(chart.rows.map((r) => r.en)).size).toBe(chart.rows.length);
  });
});
