import { describe, expect, it } from 'vitest';
import { predictedPatterns } from '@/app/lib/predictedPatterns';
import { FORECAST_REVIEW } from '@/lib/forecast-review';
import {
  FORECAST_RECHECK,
  FORECAST_REVIEWED_ON,
  FORECAST_WRITTEN_ON,
  forecastTimeline,
  forecastTimelineSummary,
  shippedTimeline,
  shippedWatchlist,
  windowReaches,
  windowTouches,
  windowYears,
  watchlistFor,
} from '@/lib/forecast-timeline';

describe('forecast timeline', () => {
  it('stamps every forecast with the written date', () => {
    const timeline = shippedTimeline();
    expect(timeline).toHaveLength(31);
    for (const t of timeline) expect(t.writtenOn).toBe('2026-12-03');
  });

  it('never reviews a forecast before it was written', () => {
    expect(FORECAST_REVIEWED_ON >= FORECAST_WRITTEN_ON).toBe(true);
    expect(FORECAST_RECHECK.on >= FORECAST_REVIEWED_ON).toBe(true);
    for (const id of FORECAST_RECHECK.ids) expect(FORECAST_REVIEW[id], id).toBeTruthy();
  });

  it('parses year windows and reaches by interval, not by literal', () => {
    expect(windowYears('2026–2028')).toEqual([2026, 2028]);
    expect(windowYears('2028–2031')).toEqual([2028, 2031]);
    expect(windowYears('no year here')).toEqual([]);
    // 2027 is inside 2026–2029 even though it is not written in the string
    expect(windowReaches('2026–2029', 2027)).toBe(true);
    expect(windowReaches('2026–2028', 2025)).toBe(false);
    expect(windowReaches('2028–2031', 2027)).toBe(false);
    expect(windowReaches('no year here', 2027)).toBe(false);
  });

  it('builds a timeline entry per forecast with its review verdict', () => {
    const timeline = shippedTimeline();
    expect(timeline.map((t) => t.id)).toEqual(Object.keys(FORECAST_REVIEW).sort());
    for (const t of timeline) expect(t.review).toBe(FORECAST_REVIEW[t.id]);
  });

  it('puts every forecast in one of four groups', () => {
    const s = forecastTimelineSummary();
    expect(s.total).toBe(31);
    expect(s.passed).toBe(8);
    expect(s.adopted).toBe(5);
    expect(s.contradicted).toBe(10);
    expect(s.unsupported).toBe(8);
    expect(s.passed + s.adopted + s.contradicted + s.unsupported).toBe(s.total);
  });

  it('names a window for every open or adopted forecast', () => {
    for (const t of shippedTimeline().filter((f) => f.review === 'passed' || f.review === 'adopted'))
      expect(windowYears(t.estimatedWindow).length, t.id).toBeGreaterThan(0);
  });
});

describe('forecast watchlist', () => {
  it('2027 watchlist leaves out everything adopted or contradicted', () => {
    const watch = shippedWatchlist(2027);
    expect(watch).toHaveLength(13);
    for (const f of watch) {
      expect(['passed', 'unsupported'], f.id).toContain(FORECAST_REVIEW[f.id]);
      expect(windowTouches([f], 2027), f.id).toHaveLength(1);
    }
  });

  it('the 2027 watchlist carries the high-likelihood finance items', () => {
    const ids = shippedWatchlist(2027).map((f) => f.id);
    expect(ids).toContain('pred-defi-kyc-aml'); // high, 2027–2029, unsupported
  });

  it('generic binding works on any subset', () => {
    const subset = predictedPatterns.filter((f) => f.id === 'pred-crypto-tax-carf'); // adopted, 2026–2027
    expect(watchlistFor(subset, 2027)).toEqual([]);
    expect(windowTouches(subset, 2027)).toHaveLength(1);
  });

  it('timeline entries throw when a forecast has no verdict', () => {
    expect(() => forecastTimeline([{ id: 'pred-unknown' } as never])).toThrow(/no review verdict/);
  });
});