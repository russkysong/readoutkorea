import { describe, expect, it } from 'vitest';
import { agencyLabel, ministryName } from '@/lib/ministry-names';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

describe('ministry names', () => {
  it('puts the direct translation first and the common name in brackets', () => {
    expect(agencyLabel('법무부')).toBe('Ministry of Legal Affairs (Ministry of Justice)');
    expect(agencyLabel('법무부 (Ministry of Justice)')).toBe('Ministry of Legal Affairs (Ministry of Justice)');
    expect(agencyLabel('교육부')).toBe('Ministry of Education');
  });

  it('names the lead agency of every pattern in English', () => {
    const missing = enrichedPatterns.map((p) => p.koreanAgency[0]).filter((a) => a && /[가-힣]/.test(agencyLabel(a.split('/')[0])));
    expect([...new Set(missing)]).toEqual([]);
  });

  it('keeps the brackets for names that differ', () => {
    for (const p of enrichedPatterns) for (const a of p.koreanAgency) {
      const n = ministryName(a.split('/')[0]);
      if (n?.common) expect(n.common).not.toBe(n.en);
    }
  });
});
