import { describe, expect, it } from 'vitest';
import { AGENCY_LINK_MIN_SCORE, AGENCY_LINK_MIN_TERMS, assignConfidenceTier, inferScorecardFromFields, type EvidenceScorecard } from '@/lib/confidence-tier';
import { gradeStats } from '@/lib/grade-stats';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

const card = (c: Partial<EvidenceScorecard>): EvidenceScorecard => ({
  semantic: 'none', temporal: 'unclear', linkage: 'none', alternativeExplanations: [], ...c,
});

describe('How we grade describes the rules the code applies', () => {
  it('A: a documented link and the global text first', () => {
    expect(assignConfidenceTier(card({ linkage: 'citation', temporal: 'global-first' }))).toBe('A');
    expect(assignConfidenceTier(card({ linkage: 'committee', temporal: 'global-first' }))).toBe('A');
    expect(assignConfidenceTier(card({ linkage: 'citation', temporal: 'same-period', semantic: 'strong' }))).toBe('C');
  });

  it('B: an official Korean source with matching wording, global text first', () => {
    expect(assignConfidenceTier(card({ linkage: 'agency-reference', temporal: 'global-first', semantic: 'moderate' }))).toBe('B');
    expect(assignConfidenceTier(card({ linkage: 'agency-reference', temporal: 'same-period', semantic: 'strong' }))).toBe('C');
  });

  it('an agency link needs a checked official source, enough matched terms and a high enough score', () => {
    const linkage = (terms: number, confidence: number, verified = true) => inferScorecardFromFields({
      verified, confidence, globalDateText: '2020', koreanDateText: '2024',
      matchedConcepts: Array.from({ length: terms }, () => ({ global: 'term', korean: '용어' })),
      sources: [{ label: 'law', url: 'https://www.law.go.kr/x' }],
    }).linkage;
    expect(linkage(AGENCY_LINK_MIN_TERMS, AGENCY_LINK_MIN_SCORE)).toBe('agency-reference');
    expect(linkage(AGENCY_LINK_MIN_TERMS - 1, AGENCY_LINK_MIN_SCORE)).toBe('none');
    expect(linkage(AGENCY_LINK_MIN_TERMS, AGENCY_LINK_MIN_SCORE - 1)).toBe('none');
    expect(linkage(AGENCY_LINK_MIN_TERMS, AGENCY_LINK_MIN_SCORE, false)).toBe('none');
  });

  it('wording alone never goes above C, and no wording is D', () => {
    for (const temporal of ['global-first', 'same-period', 'unclear', 'korea-first'] as const) {
      expect(assignConfidenceTier(card({ semantic: 'strong', temporal }))).toBe('C');
      expect(assignConfidenceTier(card({ semantic: 'none', temporal }))).toBe('D');
    }
  });

  it('quotes figures that add up', () => {
    const s = gradeStats();
    expect(Object.values(s.tiers).reduce((a, b) => a + b, 0)).toBe(enrichedPatterns.length);
    expect(Object.values(s.timing).reduce((a, b) => a + b, 0)).toBe(enrichedPatterns.length);
    expect(s.dated).toBe(557);
    expect(s.koreanYear2026).toBe(295);
    for (const t of ['A', 'B', 'C', 'D'] as const) {
      expect(enrichedPatterns.find((p) => p.id === s.examples[t].id)?.confidenceTier).toBe(t);
    }
  });

  it('every pattern with no matching wording is tier D, and only those', () => {
    const none = enrichedPatterns.filter((p) => p.evidenceScorecard.semantic === 'none').map((p) => p.id);
    const d = enrichedPatterns.filter((p) => p.confidenceTier === 'D').map((p) => p.id);
    expect(d.sort()).toEqual(none.sort());
  });
});
