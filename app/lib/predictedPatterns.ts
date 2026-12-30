/**
 * Predicted "not-yet" echoes — governance trends other countries have codified
 * that Korea hasn't yet, but likely will. These are FORECASTS, not confirmed law.
 *
 * Source of truth: data/predicted-patterns.json, imported here so the 31-record set ships as a static module (no runtime fetch).
 */
import predictedPatternsJson from '@/data/predicted-patterns.json';

export type PredictedLikelihood = 'very high' | 'high' | 'medium';

export interface PredictedPrediction {
  likelihood: PredictedLikelihood;
  rationale: string;
  expectedVector: string;
  watchSignals: string[];
  estimatedWindow: string;
}

export interface PredictedPattern {
  id: string;
  topic: string;
  status: 'predicted';
  echoCategory: string;
  globalTrend: string;
  globalEvidence: string[];
  echoOrigin: string[];
  defactoAdoption: string;
  defactoEvidence: string[];
  domesticGapText: string;
  domesticGapEvidence: string[];
  prediction: PredictedPrediction;
}

export const predictedPatterns: PredictedPattern[] = predictedPatternsJson as PredictedPattern[];

/** Rank for likelihood sorting — very high first. */
export const LIKELIHOOD_RANK: Record<PredictedLikelihood, number> = {
  'very high': 0,
  high: 1,
  medium: 2,
};

/**
 * Category labels for the predicted set. The prediction JSON uses a mix of the
 * standard echo-category ids and forecast-specific ones (regulatory-emulation,
 * standard-adoption), so this map is self-contained rather than importing
 * ECHO_CATEGORIES.
 */
export const PREDICTED_CATEGORY_LABELS: Record<string, { en: string; ko: string }> = {
  ai: { en: 'Technology & AI', ko: '기술·AI' },
  finance: { en: 'Money & tax', ko: '금융·세금' },
  esg: { en: 'Business & sustainability', ko: '기업·지속가능성' },
  'digital-id': { en: 'Privacy & digital ID', ko: '개인정보·디지털 신분증' },
  'regulatory-emulation': { en: 'Following foreign laws', ko: '해외 법 따라가기' },
  'standard-adoption': { en: 'Adopting global standards', ko: '국제 표준 도입' },
};

export function predictedCategoryLabel(id: string, isEnglish: boolean): string {
  const c = PREDICTED_CATEGORY_LABELS[id];
  return c ? (isEnglish ? c.en : c.ko) : id;
}
