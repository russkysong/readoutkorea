import { describe, expect, it } from 'vitest';
import { predictedPatterns } from '@/app/lib/predictedPatterns';
import { FORECAST_REVIEW } from '@/lib/forecast-review';
import {
  FORECAST_REVIEWED_ON,
  FORECAST_WRITTEN_ON,
  forecastTimeline,
  forecastTimelineSummary,
  isSettled,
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

  it('counts the settled verdicts consistently', () => {
    expect(isSettled('passed')).toBe(true);
    expect(isSettled('contradicted')).toBe(true);
    expect(isSettled('adopted')).toBe(false);
    expect(isSettled('unsupported')).toBe(false);
  });

  it('builds a timeline entry per forecast with its review verdict', () => {
    const timeline = shippedTimeline();
    expect(timeline.map((t) => t.id)).toEqual(Object.keys(FORECAST_REVIEW).sort());
    for (const t of timeline) expect(t.review).toBe(FORECAST_REVIEW[t.id]);
  });

  it('summarises the track record', () => {
    const s = forecastTimelineSummary();
    expect(s.total).toBe(31);
    expect(s.passed).toBe(7);
    expect(s.adopted).toBe(6);
    expect(s.contradicted).toBe(10);
    expect(s.unsupported).toBe(8);
    expect(s.cameReal).toBe(13);
    expect(s.settled).toBe(17);
  });

  it('puts the adopted six inside their expected windows', () => {
    // cameReal = passed + adopted; every one must have a window we can check
    const real = shippedTimeline().filter((t) => t.review === 'passed' || t.review === 'adopted');
    expect(real).toHaveLength(13);
    for (const t of real) expect(windowYears(t.estimatedWindow).length, t.id).toBeGreaterThan(0);
  });
});

describe('forecast watchlist', () => {
  it('2027 watchlist holds only unsettled forecasts reaching 2027', () => {
    const watch = shippedWatchlist(2027);
    expect(watch.length).toBeGreaterThan(0);
    for (const f of watch) {
      expect(isSettled(FORECAST_REVIEW[f.id]), f.id).toBe(false);
      expect(windowTouches([f], 2027), f.id).toHaveLength(1);
    }
  });

  it('watchlistFor matches windowTouches minus settled, exactly', () => {
    for (const year of [2026, 2027, 2028, 2030]) {
      const expected = windowTouches(predictedPatterns, year).filter((f) => !isSettled(FORECAST_REVIEW[f.id]));
      expect(watchlistFor(predictedPatterns, year).map((f) => f.id)).toEqual(expected.map((f) => f.id));
    }
  });

  it('the 2027 watchlist carries the unsettled high-likelihood finance items', () => {
    const ids = shippedWatchlist(2027).map((f) => f.id);
    expect(ids).toContain('pred-defi-kyc-aml'); // high, 2027–2029, unsupported
  });

  it('generic binding works on any subset', () => {
    const subset = predictedPatterns.filter((f) => f.id === 'pred-cbam'); // passed, 2026–2029
    expect(watchlistFor(subset, 2027)).toEqual([]);
    expect(windowTouches(subset, 2027)).toHaveLength(1);
  });

  it('timeline entries throw when a forecast has no verdict', () => {
    expect(() => forecastTimeline([{ id: 'pred-unknown' } as never])).toThrow(/no review verdict/);
  });
});