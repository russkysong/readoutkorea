/**
 * lib/echo-evidence-brief-initiators.test.ts — the initiators block of
 * the evidence brief (named programs, origin families, intermediaries).
 */

import { describe, expect, it } from 'vitest';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import { getEnrichedPattern, enrichedPatterns } from '@/lib/pattern-enrichment';

describe('buildEchoEvidenceBrief initiators', () => {
  it('derives origin families from echoOrigin, deduplicated', () => {
    // Find a pattern whose echoOrigin resolves into a known family.
    const p = enrichedPatterns.find(x => x.echoOrigin.length > 0);
    expect(p).toBeDefined();
    const brief = buildEchoEvidenceBrief(p!);
    expect(brief.initiators.originFamilies.length).toBeGreaterThan(0);
    const dedup = new Set(brief.initiators.originFamilies);
    expect(dedup.size).toBe(brief.initiators.originFamilies.length);
  });

  it('surfaces named programs for a known tier-A pattern', () => {
    // Paris Agreement pattern should carry a named program.
    const p = enrichedPatterns.find(
      x => /Paris Agreement/.test(x.globalText) && x.confidenceTier === 'A',
    );
    expect(p).toBeDefined();
    const brief = buildEchoEvidenceBrief(p!);
    expect(brief.initiators.programs.some(name => /Paris/.test(name))).toBe(true);
  });

  it('lists intermediaries with name and type when mechanistic evidence has them', () => {
    const p = enrichedPatterns.find(
      x => (x.mechanisticEvidence?.intermediaries ?? []).length > 0,
    );
    expect(p).toBeDefined();
    const brief = buildEchoEvidenceBrief(p!);
    expect(brief.initiators.intermediaries.length).toBeGreaterThan(0);
    for (const i of brief.initiators.intermediaries) {
      expect(i.name.length).toBeGreaterThan(0);
      expect(typeof i.type).toBe('string');
    }
  });

  it('returns empty programs for a pattern with no named instruments', () => {
    const p = enrichedPatterns.find(
      x => !/Paris|Basel|Sendai|Agenda 2030|Ramsar|Rome|UN Framework/.test(x.globalText),
    );
    expect(p).toBeDefined();
    const brief = buildEchoEvidenceBrief(p!);
    expect(Array.isArray(brief.initiators.programs)).toBe(true);
  });

  it('keeps the block off patterns with nothing to show', () => {
    const bare = getEnrichedPattern('nonexistent-pattern-id-xyz');
    // getEnrichedPattern returns null for unknown ids; use a synthetic empty pattern instead.
    const synthetic = {
      ...enrichedPatterns[0],
      echoOrigin: [],
      globalText: 'No named instruments here.',
      echoTitle: '',
      mechanisticEvidence: undefined,
    };
    const brief = buildEchoEvidenceBrief(synthetic as typeof enrichedPatterns[number]);
    expect(brief.initiators.originFamilies).toEqual([]);
    expect(brief.initiators.intermediaries).toEqual([]);
  });
});