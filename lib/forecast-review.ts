/**
 * Editorial check of each forecast against the site's own record and, where the
 * record is silent, against published Korean law (December 2026).
 * Home shows only `passed`. A forecast with no entry here counts as unreviewed.
 *
 * passed: the forecast holds up and Korea has not adopted it. Not a success.
 * adopted: Korea had already passed it into law when checked, so it predicted nothing.
 * contradicted: its basis was withdrawn, or the record or the law contradicts it.
 * unsupported: not enough support either way.
 */
export type ForecastReview = 'passed' | 'contradicted' | 'adopted' | 'unsupported';

export const FORECAST_REVIEW: Record<string, ForecastReview> = {
  'pred-stablecoin-framework': 'passed',
  'pred-esg-supply-chain': 'passed',
  'pred-digital-product-passport': 'passed',
  'pred-cbam': 'passed',
  'pred-platform-work': 'passed',
  'pred-who-ihr': 'passed',
  'pred-cyber-resilience': 'passed',
  'pred-ai-safety-redteaming': 'passed',

  'pred-digital-id-wallet': 'contradicted',
  'pred-algorithmic-transparency': 'contradicted',
  'pred-open-banking-psd3': 'contradicted',
  'pred-cbdc-cross-border': 'contradicted',
  'pred-greenwashing-regulation': 'contradicted',
  'pred-ai-training-transparency': 'contradicted',
  'pred-tnfd': 'contradicted',
  'pred-age-verification': 'contradicted',
  'pred-ai-liability': 'contradicted',
  'pred-automated-decision-optout': 'contradicted',

  'pred-ai-content-labeling': 'adopted',
  'pred-ai-medical-device': 'adopted',
  'pred-crypto-tax-carf': 'adopted',
  'pred-tokenized-securities': 'adopted',
  'pred-quantum-safe-crypto': 'adopted',

  'pred-biometric-kyc': 'unsupported',
  'pred-ai-training-optout': 'unsupported',
  'pred-defi-regulation': 'unsupported',
  'pred-defi-kyc-aml': 'unsupported',
  'pred-digital-inheritance': 'unsupported',
  'pred-ai-workplace-surveillance': 'unsupported',
  'pred-digital-euro-won-interop': 'unsupported',
  'pred-neurorights': 'unsupported',
};

export function passedForecasts<T extends { id: string }>(forecasts: T[]): T[] {
  return forecasts.filter((f) => FORECAST_REVIEW[f.id] === 'passed');
}

/**
 * Of the adopted forecasts, which ones the corpus already covered as a pattern
 * (corroboration) and which the review round promoted into new patterns.
 * The remaining adopted forecast (pred-quantum-safe-crypto) was already in
 * the corpus as quantum-nist-1 before the forecasts were written.
 */
export const FORECAST_PROMOTION: Record<string, 'corroborated' | 'promoted' | 'pre-existing'> = {
  'pred-ai-content-labeling': 'corroborated',
  'pred-crypto-tax-carf': 'corroborated',
  'pred-ai-medical-device': 'corroborated',
  'pred-tokenized-securities': 'promoted',
  'pred-quantum-safe-crypto': 'pre-existing',
};

/**
 * The corpus pattern an adopted forecast corroborates: its `-1` id when it
 * exists in the corpus, else a corpus id given per id.
 */
const CORROBORATED_PATTERN_ID: Record<string, string> = {
  'pred-ai-content-labeling': 'ai-002',
  'pred-crypto-tax-carf': 'crypto-tax-1',
  'pred-ai-medical-device': 'imdrf-medical-1',
};

/**
 * For every adopted forecast: the corpus pattern it corroborates, plus its
 * fate (corroborated / promoted / pre-existing). Promoted forecasts resolve
 * to their own `-1` pattern id when present. Ids with no corpus match and no
 * mapping are dropped — the map must not point at anything that does not exist.
 */
export function promotedPatternIds(corpusIds: Iterable<string>): Record<string, { kind: 'corroborated' | 'promoted' | 'pre-existing'; patternId: string }> {
  const ids = new Set(corpusIds);
  const out: Record<string, { kind: 'corroborated' | 'promoted' | 'pre-existing'; patternId: string }> = {};
  for (const [forecastId, kind] of Object.entries(FORECAST_PROMOTION)) {
    const candidate =
      CORROBORATED_PATTERN_ID[forecastId] ?? (ids.has(`${forecastId}-1`) ? `${forecastId}-1` : null);
    if (candidate && ids.has(candidate)) out[forecastId] = { kind, patternId: candidate };
  }
  return out;
}
