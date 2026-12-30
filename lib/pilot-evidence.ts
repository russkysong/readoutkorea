/** Pilot evidence validation. */
import { getPilotCitations, longestGlobalQuote, longestKoreanQuote } from '@/lib/pilot-echo-evidence';
import { PILOT_PATTERN_IDS, type PilotPatternId } from '@/lib/pilot-patterns';

export const MIN_GLOBAL_QUOTE = 100;
/** Korean says as much in fewer characters. */
export const MIN_KOREAN_QUOTE = 60;

export interface PilotEvidenceValidation {
  patternId: string;
  ok: boolean;
  citationCount: number;
  hasGlobalQuote: boolean;
  hasKoreanQuote: boolean;
  errors: string[];
}

export function validatePilotEvidence(patternId: PilotPatternId): PilotEvidenceValidation {
  const errors: string[] = [];
  const citations = getPilotCitations(patternId);

  if (citations.length < 2) {
    errors.push(`expected ≥2 citations, got ${citations.length}`);
  }

  for (const [i, c] of citations.entries()) {
    if (!c.quote?.trim() || !c.url?.trim()) {
      errors.push(`citation[${i}] missing quote or url`);
    }
  }

  const global = longestGlobalQuote(citations);
  const korean = longestKoreanQuote(citations);
  const hasGlobalQuote = (global?.quote.trim().length ?? 0) >= MIN_GLOBAL_QUOTE;
  const hasKoreanQuote = ((korean?.quoteKo ?? korean?.quote)?.trim().length ?? 0) >= MIN_KOREAN_QUOTE;

  if (!hasGlobalQuote) errors.push(`missing substantive global-source quote (≥${MIN_GLOBAL_QUOTE} chars)`);
  if (!hasKoreanQuote) errors.push(`missing substantive Korean-source quote (≥${MIN_KOREAN_QUOTE} chars)`);

  return {
    patternId,
    ok: errors.length === 0,
    citationCount: citations.length,
    hasGlobalQuote,
    hasKoreanQuote,
    errors,
  };
}

export function validateAllPilotEvidence(): PilotEvidenceValidation[] {
  return PILOT_PATTERN_IDS.map(id => validatePilotEvidence(id));
}