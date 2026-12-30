/**
 * Confidence tier system for readoutkorea.
 *
 * A single percentage cannot prove an echo. The tier is derived from a
 * triangulation scorecard across three independent lines of evidence:
 *   - semantic/linguistic alignment
 *   - temporal precedence
 *   - mechanistic linkage (citation, committee overlap, agency reference)
 *
 * Tiers:
 *   A — Documented link: explicit citation or documented linkage + global first
 *   B — Likely link: agency/committee linkage + global first + semantic signal
 *   C — Similar wording: semantic or keyword overlap + plausible timing
 *   D — Weak match: may be coincidental
 */

export type ConfidenceTier = 'A' | 'B' | 'C' | 'D';

export type SemanticEvidence = 'strong' | 'moderate' | 'weak' | 'none';
export type TemporalEvidence = 'global-first' | 'same-period' | 'unclear' | 'korea-first';
export type LinkageEvidence = 'citation' | 'committee' | 'agency-reference' | 'none';

export interface EvidenceScorecard {
  semantic: SemanticEvidence;
  temporal: TemporalEvidence;
  linkage: LinkageEvidence;
  alternativeExplanations: string[];
}

export interface EvidenceLabels {
  tier: Record<ConfidenceTier, { en: string; ko: string }>;
  semantic: Record<SemanticEvidence, { en: string; ko: string }>;
  temporal: Record<TemporalEvidence, { en: string; ko: string }>;
  linkage: Record<LinkageEvidence, { en: string; ko: string }>;
}

export const EVIDENCE_LABELS: EvidenceLabels = {
  tier: {
    A: {
      en: 'Documented link — a document connects the two texts, and the global one came first',
      ko: '문서로 확인된 연결 — 두 글을 잇는 문서가 있고, 글로벌 문서가 먼저 나옴',
    },
    B: {
      en: 'Likely link — an official Korean source uses matching wording, and the global text came first',
      ko: '가능성 높은 연결 — 한국 공식 출처에 비슷한 표현이 있고, 글로벌 문서가 먼저 나옴',
    },
    C: {
      en: 'Similar wording — some of the wording matches, but the link is not documented',
      ko: '비슷한 표현 — 표현이 일부 겹치지만, 연결은 문서로 확인되지 않음',
    },
    D: {
      en: 'Weak match — no matching wording on record; it may be a coincidence',
      ko: '약한 일치 — 기록된 일치 표현이 없으며, 우연일 수 있음',
    },
  },
  semantic: {
    strong: { en: 'Strong match in wording', ko: '표현이 많이 겹침' },
    moderate: { en: 'Some matching wording', ko: '표현이 일부 겹침' },
    weak: { en: 'Only general wording matches', ko: '일반적인 표현만 겹침' },
    none: { en: 'No matching wording recorded', ko: '기록된 일치 표현 없음' },
  },
  temporal: {
    'global-first': { en: 'The global text came first', ko: '글로벌 문서가 먼저 나옴' },
    'same-period': { en: 'Both came at about the same time', ko: '비슷한 시기에 나옴' },
    unclear: { en: 'Dates are unclear', ko: '시점이 분명하지 않음' },
    'korea-first': { en: 'The Korean text came first', ko: '한국 문서가 먼저 나옴' },
  },
  linkage: {
    citation: { en: 'The Korean source cites the global text', ko: '한국 출처가 글로벌 문서를 인용함' },
    committee: { en: 'The same committee or experts worked on both', ko: '같은 위원회나 전문가가 양쪽에 참여함' },
    'agency-reference': {
      en: 'Official Korean source with matching ideas, but no recorded citation',
      ko: '한국 공식 출처에 비슷한 개념이 있으나, 인용 기록은 없음',
    },
    none: { en: 'No recorded link', ko: '기록된 연결 없음' },
  },
};

export function assignConfidenceTier(scorecard: EvidenceScorecard): ConfidenceTier {
  const { semantic, temporal, linkage } = scorecard;

  // Tier A: explicit citation or documented linkage + global first
  if ((linkage === 'citation' || linkage === 'committee') && temporal === 'global-first') {
    return 'A';
  }

  // Tier B: agency reference + global first + some semantic signal
  if (linkage === 'agency-reference' && temporal === 'global-first' && semantic !== 'none') {
    return 'B';
  }

  // Tier B also for committee linkage without strong semantic
  if (linkage === 'committee' && temporal === 'global-first') {
    return 'B';
  }

  // Tier C: plausible timing + some semantic signal
  if (temporal !== 'korea-first' && temporal !== 'unclear' && semantic !== 'none') {
    return 'C';
  }

  // Tier C fallback: unclear timing but moderate+ semantic
  if (semantic === 'moderate' || semantic === 'strong') {
    return 'C';
  }

  return 'D';
}

/** What an official Korean source needs before it counts as an agency link; the How we grade page quotes both. */
export const AGENCY_LINK_MIN_TERMS = 2;
export const AGENCY_LINK_MIN_SCORE = 70;

/** Other explanations offered for every pattern, with their Korean wording. */
export const ALTERNATIVE_KO: Record<string, string> = {
  'Parallel domestic policy development is possible.': '국내 정책이 따로 같은 방향으로 발전했을 수 있습니다.',
  'Industry or market pressure may have driven similar language.': '업계나 시장의 압력으로 비슷한 표현이 나왔을 수 있습니다.',
  'A common external shock (e.g., financial crisis, pandemic) could explain parallel adoption.': '금융위기나 감염병 같은 공통의 외부 충격 때문에 비슷한 시기에 도입했을 수 있습니다.',
};

export function inferScorecardFromFields(params: {
  verified: boolean;
  confidence: number;
  matchedConcepts: { global: string; korean: string }[];
  sources: { label: string; url: string }[];
  globalDateText: string;
  koreanDateText: string;
  /** Prefer explicit temporal pack years when curated. */
  explicitYears?: { globalYear?: number; koreanYear?: number };
  mechanistic?: {
    hasCitation?: boolean;
    hasCommitteeOverlap?: boolean;
  };
}): EvidenceScorecard {
  const { verified, confidence, matchedConcepts, sources, globalDateText, koreanDateText, explicitYears, mechanistic } = params;

  // Semantic
  let semantic: SemanticEvidence = 'none';
  if (matchedConcepts.length >= 3 || confidence >= 80) semantic = 'strong';
  else if (matchedConcepts.length >= 1 || confidence >= 50) semantic = 'moderate';
  else if (confidence > 0) semantic = 'weak';

  // Temporal precedence. Prefer curated pack years; else parse date texts.
  // When both sides share one year_range, fall back to the span of years:
  // multi-year range ⇒ global precedent predates the Korean echo.
  const globalYear = explicitYears ? explicitYears.globalYear : extractYear(globalDateText);
  const koreanYear = explicitYears ? explicitYears.koreanYear : extractYear(koreanDateText);
  let temporal: TemporalEvidence = 'unclear';
  if (globalYear && koreanYear && globalYear !== koreanYear) {
    temporal = koreanYear > globalYear ? 'global-first' : 'korea-first';
  } else if (globalYear && koreanYear && globalYear === koreanYear) {
    temporal = 'same-period';
  } else if (!explicitYears) {
    const years = extractYears(`${globalDateText} ${koreanDateText}`);
    if (years.length > 0) {
      temporal = Math.max(...years) > Math.min(...years) ? 'global-first' : 'same-period';
    }
  }

  // Linkage: prefer strongest mechanistic signal, then fall back to source-domain heuristics.
  // The agency-reference heuristic is gated on a minimum evidence bar (≥2 matched
  // concepts AND ≥70 editorial confidence): a verified law.go.kr source alone is
  // not enough to call a pattern a "likely link" (B), or a 0-concept / low-
  // confidence record would out-tier a concept-rich sibling on the stricter echo
  // scorecard path. Below the bar, linkage stays 'none' and the record falls to C.
  let linkage: LinkageEvidence = 'none';
  if (mechanistic?.hasCitation) {
    linkage = 'citation';
  } else if (mechanistic?.hasCommitteeOverlap) {
    linkage = 'committee';
  } else if (verified && matchedConcepts.length >= AGENCY_LINK_MIN_TERMS && confidence >= AGENCY_LINK_MIN_SCORE) {
    const sourceText = sources.map(s => `${s.label} ${s.url}`).join(' ').toLowerCase();
    if (sourceText.includes('law.go.kr') || sourceText.includes('assembly.go.kr') || sourceText.includes('court.go.kr')) {
      linkage = 'agency-reference';
    } else if (sourceText.includes('bok.or.kr') || sourceText.includes('fsc.go.kr') || sourceText.includes('kdca.go.kr')) {
      linkage = 'agency-reference';
    }
  }

  // Alternative explanations
  const alternativeExplanations = Object.keys(ALTERNATIVE_KO);

  return { semantic, temporal, linkage, alternativeExplanations };
}

function extractYear(text: string): number | null {
  const match = text.match(/\b(19|20)\d{2}\b/);
  return match ? parseInt(match[0], 10) : null;
}

function extractYears(text: string): number[] {
  const matches = text.match(/\b(19|20)\d{2}\b/g);
  return matches ? matches.map(y => parseInt(y, 10)) : [];
}
