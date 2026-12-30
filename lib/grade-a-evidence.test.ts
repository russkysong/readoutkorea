import { describe, expect, it } from 'vitest';
import { enrichedPatterns, namesGlobalText } from '@/lib/pattern-enrichment';

const gradeA = enrichedPatterns.filter((p) => p.confidenceTier === 'A');

describe('grade A evidence', () => {
  it('rests on a Korean passage that names the global text, or a named committee link', () => {
    const unsupported = gradeA.filter(
      (p) =>
        !p.mechanisticEvidence?.citations?.some(namesGlobalText) &&
        !p.mechanisticEvidence?.committeeOverlap?.length,
    );
    expect(unsupported.map((p) => p.id)).toEqual([]);
  });

  it('ignores a citation that only shows the global text exists', () => {
    const base = { source: 's', url: 'https://www.law.go.kr/', quote: 'Names the OECD standard.' };
    expect(namesGlobalText({ ...base, side: 'global', namesGlobal: 'OECD' })).toBe(false);
    expect(namesGlobalText({ ...base, side: 'korean' })).toBe(false);
    expect(namesGlobalText({ ...base, side: 'korean', quoteKo: '다른 문장', namesGlobal: 'OECD' })).toBe(false);
    expect(namesGlobalText({ ...base, side: 'korean', namesGlobal: 'OECD' })).toBe(true);
  });

  it('shows the same named passage on the pattern page', () => {
    for (const p of gradeA) {
      const shown = p.quoteBank?.korean.map((q) => q.text) ?? [];
      const cited = p.mechanisticEvidence?.citations?.filter(namesGlobalText).map((c) => c.quoteKo ?? c.quote) ?? [];
      expect(cited.some((c) => shown.includes(c)), p.id).toBe(true);
    }
  });
});
