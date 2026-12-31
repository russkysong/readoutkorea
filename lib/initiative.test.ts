/**
 * lib/initiative.test.ts — corpus-wide first-mover derivations over the
 * published public/patterns-list.json. Pure functions; no rendering.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { corpusInitiative, initiatorsByCategory, initiativeByFamily, topicInitiators } from '@/lib/initiative';
import type { PatternListItem } from '@/lib/patterns-list';
import type { TimingPattern } from '@/lib/initiative';

const corpus = JSON.parse(
  readFileSync(join(__dirname, '../public/patterns-list.json'), 'utf-8'),
) as PatternListItem[];

function fixture(over: Partial<TimingPattern> & Pick<TimingPattern, 'id'>): TimingPattern {
  return { topic: 'T', echoOrigin: [], ...over };
}

describe('initiativeByFamily', () => {
  it('buckets raw origin variants into families and counts dated evidence', () => {
    const rows = initiativeByFamily([
      fixture({ id: 'a', echoOrigin: ['BIS (Bank for International Settlements)'] }),
      fixture({ id: 'b', echoOrigin: ['BIS'] }),
      fixture({ id: 'c', echoOrigin: ['OECD'] }),
      fixture({ id: 'd', echoOrigin: [] }),
    ]);
    const fin = rows.find((r) => r.family === 'Financial');
    const oecd = rows.find((r) => r.family === 'OECD');
    expect(fin?.patternCount).toBe(2);
    expect(oecd?.patternCount).toBe(1);
    // No globalYear in the temporal pack for the fixture ids → no first-year claim.
    expect(fin?.firstYear).toBeNull();
    expect(fin?.globalFirst).toBe(0);
  });

  it('ranks by global-first count, then earliest year, then name', () => {
    const rows = initiativeByFamily(corpus);
    const keys: Array<[number, number, string]> = rows.map((r) => [r.globalFirst, r.firstYear ?? 9999, r.family]);
    const sorted = [...keys].sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2].localeCompare(b[2]));
    expect(keys).toEqual(sorted);
  });

  it('counts the UN family with its earliest dated text', () => {
    const un = initiativeByFamily(corpus).find((r) => r.family === 'UN');
    expect(un).toBeDefined();
    expect(un!.firstYear).toBe(1947);
    expect(un!.globalFirst).toBe(82);
    expect(un!.patternCount).toBe(118);
  });

  it('separates Korea-first counts from global-first', () => {
    const rows = initiativeByFamily(corpus);
    const gf = rows.reduce((s, r) => s + r.globalFirst, 0);
    const kf = rows.reduce((s, r) => s + r.koreaFirst, 0);
    expect(gf).toBe(388); // summariseGaps: global-first patterns
    expect(kf).toBe(141);  // summariseGaps: Korea-first patterns
  });
});

describe('initiatorsByCategory', () => {
  it('assigns each area the family holding its earliest dated text', () => {
    const rows = initiatorsByCategory(corpus);
    const byId = new Map(rows.map((r) => [r.id, r]));
    expect(byId.get('finance')?.initiatorFamily).toBe('Financial');
    expect(byId.get('finance')?.firstYear).toBe(1983);
    expect(byId.get('health')?.initiatorFamily).toBe('WHO');
    expect(byId.get('climate')?.initiatorFamily).toBe('UN');
    expect(byId.get('ai')?.initiatorFamily).toBe('EU');
  });

  it('covers every area id with a label and ranks by pattern count', () => {
    const rows = initiatorsByCategory(corpus);
    const areas = new Set(corpus.map((p) => p.echoCategory));
    expect(rows.length).toBe(areas.size);
    for (const r of rows) {
      expect(r.labelEn).toBeTruthy();
      expect(r.labelKo).toBeTruthy();
    }
    const counts = rows.map((r) => r.patternCount);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
  });
});

describe('topicInitiators', () => {
  it('maps each topic to the earliest dated origin family', () => {
    const rows = topicInitiators(corpus);
    expect(rows.length).toBe(569);
    const withInitiator = rows.filter((r) => r.initiator !== null);
    expect(withInitiator.length).toBe(465);
    const ai = rows.find((r) => r.topic === 'EU proposal on AI liability → Presumed defects in the Korean product liability law');
    expect(ai?.initiatorFamily).toBe('EU');
  });

  it('reports korea-first topics and sorts by topic', () => {
    const rows = topicInitiators(corpus);
    const kf = rows.filter((r) => r.koreaFirst > 0);
    expect(kf.length).toBe(141);
    const topics = rows.map((r) => r.topic);
    expect(topics).toEqual([...topics].sort((a, b) => a.localeCompare(b)));
  });
});

describe('corpusInitiative', () => {
  it('aggregates every derivation and counts undated patterns', () => {
    const c = corpusInitiative(corpus);
    expect(c.initiators.length).toBe(14);
    expect(c.byCategory.length).toBe(14);
    expect(c.topicOrigins.length).toBe(569);
    expect(c.undated).toBe(20); // temporal pack: 569 - 549 dated
  });
});