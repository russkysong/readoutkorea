import { describe, expect, it } from 'vitest';
import { predictedPatterns } from '@/app/lib/predictedPatterns';
import { FORECAST_REVIEW, FORECAST_PROMOTION, passedForecasts, promotedPatternIds } from '@/lib/forecast-review';
import { buildHomeData } from '@/lib/home-data';
import { patterns } from '@/lib/patterns';

describe('forecast review', () => {
  it('covers every forecast and names no other', () => {
    expect(Object.keys(FORECAST_REVIEW).sort()).toEqual(predictedPatterns.map((p) => p.id).sort());
  });

  it('hides a forecast nobody has reviewed', () => {
    expect(passedForecasts([{ id: 'pred-new' }, { id: 'pred-cbam' }])).toEqual([{ id: 'pred-cbam' }]);
  });

  it('puts only passed forecasts on Home', () => {
    const shown = buildHomeData().forecasts;
    expect(shown.length).toBe(8);
    for (const f of shown) expect(FORECAST_REVIEW[f.id], f.id).toBe('passed');
  });
});

describe('forecast promotion links', () => {
  it('names only adopted forecasts', () => {
    for (const id of Object.keys(FORECAST_PROMOTION)) {
      expect(FORECAST_REVIEW[id], id).toBe('adopted');
    }
    for (const [id, review] of Object.entries(FORECAST_REVIEW)) {
      if (review === 'adopted') expect(FORECAST_PROMOTION[id], id).toBeTruthy();
    }
  });

  it('resolves every promoted forecast to a real corpus pattern', () => {
    const corpusIds = patterns.map((p) => p.id);
    const resolved = promotedPatternIds(corpusIds);
    // pred-quantum-safe-crypto is the pre-existing case: no `${id}-1` in the
    // corpus, so promotedPatternIds drops it rather than inventing a target.
    const expected = Object.keys(FORECAST_PROMOTION).filter((id) => id !== 'pred-quantum-safe-crypto').sort();
    expect(Object.keys(resolved).sort()).toEqual(expected);
    const idSet = new Set(corpusIds);
    for (const [forecastId, r] of Object.entries(resolved)) {
      expect(corpusIds, `${forecastId} → ${r.patternId}`).toContain(r.patternId);
      expect(idSet.has(r.patternId), `${forecastId} → ${r.patternId}`).toBe(true);
      // the corroborated pattern must be a DIFFERENT pattern, not itself
      if (r.kind === 'corroborated') expect(r.patternId).not.toBe(`${forecastId}-1`);
      if (r.kind === 'promoted') expect(r.patternId).toBe(`${forecastId}-1`);
    }
  });

  it('drops an entry whose target is missing from the corpus', () => {
    const resolved = promotedPatternIds(['ai-002', 'pred-tokenized-securities-1']);
    expect(resolved).toEqual({
      'pred-ai-content-labeling': { kind: 'corroborated', patternId: 'ai-002' },
      'pred-tokenized-securities': { kind: 'promoted', patternId: 'pred-tokenized-securities-1' },
    });
  });
});
