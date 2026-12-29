/**
 * The forecast timeline — clean written dates and a watchlist for what is due
 * next. Two jobs:
 *
 * 1. PROVE the track record: every forecast carries FORECAST_WRITTEN_ON, the
 *    date it was first written down (git: 2026-12-03 public snapshot, 17bd35f),
 *    so "we predicted X" is a claim with a timestamp, not a vibe.
 * 2. WATCH 2027: which forecasts have an expected window that reaches 2027 and
 *    are not yet settled (neither passed nor contradicted). Those are the open
 *    questions to re-check against law.go.kr when 2027 arrives.
 *
 * Pure functions over data/predicted-patterns.json + lib/forecast-review.ts.
 * Tests live in forecast-timeline.test.ts and enforce: every forecast has a
 * written date; written date is never after the review date; watchlist members
 * are exactly the unsettled ones whose window touches 2027.
 */
import { predictedPatterns, type PredictedPattern } from '@/app/lib/predictedPatterns';
import { FORECAST_REVIEW, type ForecastReview } from '@/lib/forecast-review';

/**
 * ISO date each forecast batch was first written down. One batch: the public
 * snapshot commit 17bd35f (2026-12-03) already contains all 31 predictions, so
 * they all share this date. New forecast batches get a new entry here.
 */
export const FORECAST_WRITTEN_ON = '2026-12-03';

/** Date FORECAST_REVIEW was checked against published Korean law. */
export const FORECAST_REVIEWED_ON = '2026-12-28';

/** Year literals named in a window, e.g. '2026–2028' → [2026, 2028]. */
export function windowYears(estimatedWindow: string): number[] {
  return [...estimatedWindow.matchAll(/(20\d{2})/g)].map((m) => Number(m[1]));
}

/**
 * A window "reaches" a year when the year falls inside the range it names
 * ('2026–2029' reaches 2027 even though 2027 is not written in it). A window
 * naming no year reaches nothing.
 */
export function windowReaches(estimatedWindow: string, year: number): boolean {
  const years = windowYears(estimatedWindow);
  return years.length > 0 && Math.min(...years) <= year && year <= Math.max(...years);
}

export interface ForecastTimelineEntry {
  id: string;
  topic: string;
  writtenOn: string;
  review: ForecastReview;
  likelihood: PredictedPattern['prediction']['likelihood'];
  estimatedWindow: string;
}

/** Every forecast with its written date and review verdict, id-sorted. */
export function forecastTimeline<T extends { id: string }>(forecasts: T[]): ForecastTimelineEntry[] {
  return forecasts
    .map((f) => {
      const review = FORECAST_REVIEW[f.id];
      if (!review) throw new Error(`forecast ${f.id} has no review verdict`);
      const pred = f as unknown as PredictedPattern;
      return {
        id: f.id,
        topic: pred.topic,
        writtenOn: FORECAST_WRITTEN_ON,
        review,
        likelihood: pred.prediction.likelihood,
        estimatedWindow: pred.prediction.estimatedWindow,
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

/** Forecasts whose expected window reaches the given year. */
export function windowTouches(forecasts: PredictedPattern[], year: number): PredictedPattern[] {
  return forecasts.filter((f) => windowReaches(f.prediction.estimatedWindow, year));
}

/** A forecast is settled once the review says it passed or was contradicted. */
export function isSettled(review: ForecastReview): boolean {
  return review === 'passed' || review === 'contradicted';
}

/**
 * The watchlist for a year: unsettled forecasts (adopted = codified but not
 * yet a corpus pattern; unsupported = no Korean law yet, either way) whose
 * expected window reaches that year. These are what to re-check.
 */
export function watchlistFor(forecasts: PredictedPattern[], year: number): PredictedPattern[] {
  return windowTouches(forecasts, year).filter((f) => !isSettled(FORECAST_REVIEW[f.id]));
}

/** Aggregate counts for the timeline scoreboard. */
export function forecastTimelineSummary() {
  const counts: Record<ForecastReview, number> = { passed: 0, adopted: 0, contradicted: 0, unsupported: 0 };
  for (const id of Object.keys(FORECAST_REVIEW)) counts[FORECAST_REVIEW[id]] += 1;
  return {
    total: Object.keys(FORECAST_REVIEW).length,
    writtenOn: FORECAST_WRITTEN_ON,
    reviewedOn: FORECAST_REVIEWED_ON,
    settled: counts.passed + counts.contradicted,
    cameReal: counts.passed + counts.adopted,
    ...counts,
  };
}

/** Convenience binding over the shipped forecast set. */
export function shippedTimeline() {
  return forecastTimeline(predictedPatterns);
}

export function shippedWatchlist(year: number) {
  return watchlistFor(predictedPatterns, year);
}