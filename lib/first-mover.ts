/**
 * lib/first-mover.ts — corpus-wide first-mover lag statistics.
 *
 * 560/572 patterns carry a computable global -> Korea lag (EvidenceQA
 * shows it per pattern). This module aggregates the same data into one
 * ledger section: how fast Korea typically adopts, where the outliers
 * are, and which tier-A patterns moved fast.
 *
 * Derived from `enrichedPatterns` — no hand-edited data.
 */

import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';

export interface LagBucketStat {
  key: '<=0' | '1-2' | '3-5' | '6-10' | '>10';
  count: number;
}

export interface OutlierStat {
  id: string;
  title: string;
  lagYears: number;
  tier: string;
}

export interface FirstMoverSummary {
  /** Patterns with a computable lag. */
  withLag: number;
  total: number;
  /** Median lag in years (null when nothing is computable). */
  medianLag: number | null;
  /** Korea moved first (negative lag). */
  koreaLeads: number;
  /** Same-year adoption. */
  sameYear: number;
  /** Lagged adoption (positive lag). */
  lagged: number;
  buckets: LagBucketStat[];
  /** Fastest adoptions (most negative lags first). */
  fastest: OutlierStat[];
  /** Slowest adoptions (largest lags first). */
  slowest: OutlierStat[];
}

const LAG_PATTERN_LIMIT = 5;

function outlier(p: EnrichedPattern, lag: number): OutlierStat | null {
  if (!p.id) return null;
  return { id: p.id, title: p.echoTitle || p.id, lagYears: lag, tier: p.confidenceTier };
}

export function firstMoverSummary(): FirstMoverSummary {
  const lags: { lag: number; p: EnrichedPattern }[] = [];
  for (const p of enrichedPatterns) {
    const lag = p.echoTimeline?.lagYears ?? null;
    if (lag != null) lags.push({ lag, p });
  }

  const koreaLeads = lags.filter(l => l.lag < 0).length;
  const sameYear = lags.filter(l => l.lag === 0).length;
  const lagged = lags.filter(l => l.lag > 0).length;

  const bucketDefs: LagBucketStat['key'][] = ['<=0', '1-2', '3-5', '6-10', '>10'];
  const counts: Record<LagBucketStat['key'], number> = {
    '<=0': 0, '1-2': 0, '3-5': 0, '6-10': 0, '>10': 0,
  };
  for (const { lag } of lags) {
    if (lag <= 0) counts['<=0']++;
    else if (lag <= 2) counts['1-2']++;
    else if (lag <= 5) counts['3-5']++;
    else if (lag <= 10) counts['6-10']++;
    else counts['>10']++;
  }
  const buckets: LagBucketStat[] = bucketDefs.map(key => ({ key, count: counts[key] }));

  const sorted = [...lags].sort((a, b) => a.lag - b.lag);
  const medianLag = sorted.length ? sorted[Math.floor(sorted.length / 2)].lag : null;

  const pick = (list: typeof sorted, n: number) =>
    list
      .map(l => outlier(l.p, l.lag))
      .filter((o): o is OutlierStat => o !== null)
      .slice(0, n);

  return {
    withLag: lags.length,
    total: enrichedPatterns.length,
    medianLag,
    koreaLeads,
    sameYear,
    lagged,
    buckets,
    fastest: pick(sorted, LAG_PATTERN_LIMIT),
    slowest: pick([...sorted].reverse(), LAG_PATTERN_LIMIT),
  };
}