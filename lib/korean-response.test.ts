import { describe, it, expect } from 'vitest';
import {
  agencyFamily,
  agencyFamilyLabel,
  koreanResponseSummary,
  OTHER_AGENCY_FAMILY,
  type KoreanResponseSummary,
} from './korean-response';
import { enrichedPatterns } from './pattern-enrichment';

const summary: KoreanResponseSummary = koreanResponseSummary(enrichedPatterns);

describe('korean-response — agency family normalization', () => {
  it('maps well-known labels to their families', () => {
    expect(agencyFamily('보건복지부')).toBe('health');
    expect(agencyFamily('교육부')).toBe('education');
    expect(agencyFamily('기상청')).toBe('climate-env');
    expect(agencyFamily('금융감독원')).toBe('financial');
    expect(agencyFamily('한국은행')).toBe('financial');
    expect(agencyFamily('국세청')).toBe('tax');
    expect(agencyFamily('관세청')).toBe('tax');
    expect(agencyFamily('고용노동부')).toBe('labor');
    expect(agencyFamily('법무부')).toBe('justice');
    expect(agencyFamily('외교부')).toBe('foreign');
    expect(agencyFamily('행정안전부')).toBe('central-admin');
    expect(agencyFamily('환경부')).toBe('climate-env');
    expect(agencyFamily('산업통상자원부')).toBe('energy-industry');
    expect(agencyFamily('과학기술정보통신부')).toBe('science-ict');
    expect(agencyFamily('공정거래위원회')).toBe('trade-competition');
    expect(agencyFamily('중소벤처기업부')).toBe('energy-industry');
    expect(agencyFamily('문화체육관광부')).toBe('culture');
    expect(agencyFamily('국방부')).toBe('defense');
    expect(agencyFamily('기획재정부')).toBe('budget');
    expect(agencyFamily('감사원')).toBe('national');
  });

  it('ignores parentheticals (ministry names with historical parentheticals still match)', () => {
    expect(agencyFamily('산업통상자원부 (중소벤처기업부)').startsWith('energy')).toBe(true);
    // A parenthetical-only label still resolves through its outer body.
    expect(agencyFamily('보건복지부(질병관리청)')).toBe('health');
  });

  it('falls back to Other for unknown labels', () => {
    expect(agencyFamily('')).toBe(OTHER_AGENCY_FAMILY);
    expect(agencyFamily('한무슨연구소')).toBe(OTHER_AGENCY_FAMILY);
  });

  it('labels families bilingually', () => {
    expect(agencyFamilyLabel('health', false)).toBe('보건복지');
    expect(agencyFamilyLabel('health', true)).toBe('Health & welfare');
    expect(agencyFamilyLabel(OTHER_AGENCY_FAMILY, false)).toBe('기타 기관');
    expect(agencyFamilyLabel(OTHER_AGENCY_FAMILY, true)).toBe('Other agencies');
  });
});

describe('korean-response — corpus summary (569-pattern corpus)', () => {
  it('covers every pattern with koreanAgency and totals the corpus', () => {
    expect(summary.corpus).toBe(enrichedPatterns.length);
    expect(summary.withAgency).toBeLessThanOrEqual(summary.corpus);
    // The agency layer is broad: at least two thirds of the corpus names one.
    expect(summary.withAgency / summary.corpus).toBeGreaterThan(2 / 3);
  });

  it('collapses the raw labels into far fewer canonical agencies', () => {
    expect(summary.rawLabels).toBeGreaterThan(summary.canonicalAgencies);
    // Raw fragmentation is real (112 labels at the census); canonical is a scoreboard.
    expect(summary.canonicalAgencies).toBeLessThan(summary.rawLabels);
    expect(summary.canonicalAgencies).toBeGreaterThan(10);
  });

  it('names the headline agencies with counts and tiers', () => {
    const top = summary.agencies[0];
    expect(top).toBeDefined();
    expect(top.patternCount).toBeGreaterThan(0);
    expect(top.patternCount).toBeLessThanOrEqual(summary.withAgency);
    expect(top.tierA).toBeLessThanOrEqual(top.patternCount);
    expect(top.examples.length).toBeGreaterThan(0);
    expect(top.examples.length).toBeLessThanOrEqual(3);
    // Every agency name is non-empty and paren-free.
    for (const row of summary.agencies) {
      expect(row.agency.length).toBeGreaterThan(0);
      expect(row.agency).not.toContain('(');
      expect(row.patternCount).toBeGreaterThan(0);
    }
  });

  it('is sorted: count desc, then earliest year asc, then name', () => {
    const rows = summary.agencies;
    for (let i = 1; i < rows.length; i++) {
      const prev = rows[i - 1];
      const cur = rows[i];
      const better =
        prev.patternCount > cur.patternCount ||
        (prev.patternCount === cur.patternCount &&
          ((prev.earliestKoreanYear ?? 9999) < (cur.earliestKoreanYear ?? 9999) ||
            ((prev.earliestKoreanYear ?? 9999) === (cur.earliestKoreanYear ?? 9999) &&
              prev.agency.localeCompare(cur.agency) <= 0)));
      expect(better, `${prev.agency} before ${cur.agency}`).toBe(true);
    }
  });

  it('reports Korea-first counts that never exceed pattern counts', () => {
    for (const row of summary.agencies) {
      expect(row.koreaFirst).toBeGreaterThanOrEqual(0);
      expect(row.koreaFirst).toBeLessThanOrEqual(row.patternCount);
      if (row.koreaFirst > 0) {
        expect(row.earliestKoreanYear, `${row.agency} koreaFirst without a year`).not.toBeNull();
      }
    }
  });

  it('derives family rows that partition the with-agency patterns', () => {
    const famSum = summary.families.reduce((s, f) => s + f.patternCount, 0);
    // One lead agency per pattern → family rows partition exactly.
    expect(famSum).toBe(summary.withAgency);
    for (const f of summary.families) {
      expect(f.agencies).toBeGreaterThan(0);
      expect(f.patternCount).toBeGreaterThanOrEqual(f.agencies);
    }
    // Most patterns land in a real family, not Other.
    const other = summary.families.find((f) => f.key === OTHER_AGENCY_FAMILY);
    if (other) expect(other.patternCount / summary.withAgency).toBeLessThan(0.35);
  });
});