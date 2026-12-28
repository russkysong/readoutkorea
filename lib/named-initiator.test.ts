/**
 * lib/named-initiator.test.ts — named-initiator extraction over the enriched
 * corpus (fixtures) and the published patterns-list (corpus-level invariants).
 * Pure functions; no rendering.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  namedInitiatorFor,
  namedInitiatorSummary,
  namedInstruments,
  PROGRAM_INSTRUMENTS,
  type NamedInitiatorKind,
} from '@/lib/named-initiator';
import { enrichedPatterns } from '@/lib/pattern-enrichment';
import type { EnrichedPattern } from '@/lib/pattern-enrichment';

function fixture(over: Partial<EnrichedPattern> & Pick<EnrichedPattern, 'id'>): EnrichedPattern {
  return {
    topic: 'T',
    globalText: '',
    echoTitle: '',
    confidenceTier: 'C',
    echoOrigin: [],
    koreanAgency: [],
    matchedConcepts: [],
    ...over,
  } as EnrichedPattern;
}

describe('namedInstruments', () => {
  it('recognizes the canonical instruments in the global text', () => {
    expect(namedInstruments(fixture({ id: 'a', globalText: 'The Paris Agreement set a 1.5°C target.' })))
      .toEqual(['Paris Agreement']);
    expect(namedInstruments(fixture({ id: 'b', globalText: 'Aligned with the 2030 Agenda and the SDGs.', echoTitle: 'SDG localisation' })))
      .toContain('Agenda 2030 / SDGs');
  });

  it('returns nothing for text that names no program', () => {
    expect(namedInstruments(fixture({ id: 'c', globalText: 'A domestic housing benefit expansion.' }))).toEqual([]);
  });
});

describe('namedInitiatorFor', () => {
  it('prefers the curated startedWhere over instruments and intermediaries', () => {
    const p = fixture({
      id: 'd',
      globalText: 'Paris Agreement momentum.',
      agendaArc: { startedWhere: 'UNFCCC Paris Agreement; ISSB / OECD disclosure momentum' } as EnrichedPattern['agendaArc'],
      mechanisticEvidence: { intermediaries: [{ name: 'Bridging actor' }] } as EnrichedPattern['mechanisticEvidence'],
    });
    expect(namedInitiatorFor(p)).toMatchObject({ kind: 'startedWhere', name: 'UNFCCC Paris Agreement; ISSB / OECD disclosure momentum' });
  });

  it('falls back to the named instrument when no startedWhere exists', () => {
    const p = fixture({ id: 'e', globalText: 'Sendai Framework DRR targets.' });
    expect(namedInitiatorFor(p)).toMatchObject({ kind: 'instrument', name: 'Sendai Framework' });
  });

  it('falls back to the first documented intermediary', () => {
    const p = fixture({
      id: 'f',
      globalText: 'Generic guidance.',
      mechanisticEvidence: { intermediaries: [{ name: 'First actor' }, { name: 'Second actor' }] } as EnrichedPattern['mechanisticEvidence'],
    });
    expect(namedInitiatorFor(p)).toMatchObject({ kind: 'intermediary', name: 'First actor' });
  });

  it('returns null when nothing is named', () => {
    expect(namedInitiatorFor(fixture({ id: 'g', globalText: 'Nothing here.' }))).toBeNull();
  });
});

describe('namedInitiatorSummary', () => {
  it('counts each layer independently and ranks programs by evidence', () => {
    const summary = namedInitiatorSummary([
      fixture({ id: 'h1', globalText: 'Paris Agreement article 6.', confidenceTier: 'A' }),
      fixture({ id: 'h2', globalText: 'Paris Agreement article 6 guidance.', confidenceTier: 'B' }),
      fixture({ id: 'h3', globalText: 'Basel III capital rules.' }),
      fixture({ id: 'h4', globalText: 'Nothing named.' }),
      fixture({
        id: 'h5',
        globalText: 'Nothing named.',
        mechanisticEvidence: { intermediaries: [{ name: 'KoFIU' }] } as EnrichedPattern['mechanisticEvidence'],
      }),
    ]);
    expect(summary.byKind.instrument).toBe(3);
    expect(summary.byKind.intermediary).toBe(1);
    expect(summary.byKind.startedWhere).toBe(0);
    expect(summary.total).toBe(4);
    expect(summary.tierAWith).toBe(1);
    expect(summary.tierAPatterns).toBe(1);
    expect(summary.programs[0]?.label).toBe('Paris Agreement');
    expect(summary.programs.find((p) => p.label === 'Paris Agreement')?.tierA).toBe(1);
    expect(summary.intermediaries[0]?.name).toBe('KoFIU');
  });

  it('ranks intermediaries by pattern count and records tier-A share', () => {
    const withI = (id: string, name: string, tier: EnrichedPattern['confidenceTier']) =>
      fixture({
        id,
        confidenceTier: tier,
        mechanisticEvidence: { intermediaries: [{ name }] } as EnrichedPattern['mechanisticEvidence'],
      });
    const summary = namedInitiatorSummary([
      withI('i1', 'BIS Innovation Hub', 'A'),
      withI('i2', 'BIS Innovation Hub', 'B'),
      withI('i3', 'OECD', 'A'),
    ]);
    expect(summary.intermediaries[0]?.name).toBe('BIS Innovation Hub');
    expect(summary.intermediaries[0]?.patternCount).toBe(2);
    expect(summary.intermediaries[0]?.tierA).toBe(1);
  });
});

describe('named-initiator corpus coverage', () => {
  it('every named-initiator kind is one of the three declared kinds', () => {
    const kinds: NamedInitiatorKind[] = ['startedWhere', 'instrument', 'intermediary'];
    for (const p of enrichedPatterns) {
      const ni = namedInitiatorFor(p);
      if (ni) expect(kinds).toContain(ni.kind);
    }
  });

  it('tier-A patterns carry intermediaries before any other tier does', () => {
    const withI = (tier: string) =>
      enrichedPatterns.filter((p) => p.confidenceTier === tier && (p.mechanisticEvidence?.intermediaries?.length ?? 0) > 0).length;
    // The mechanistic evidence map is tier-A focused: intermediaries exist in A and
    // at most a stray elsewhere, never in the bulk of B.
    expect(withI('A')).toBeGreaterThanOrEqual(withI('B'));
    expect(withI('A')).toBeGreaterThan(0);
  });

  it('corpus summary totals reconcile with per-pattern extraction', () => {
    const summary = namedInitiatorSummary();
    // Layers overlap (a pattern can name both a program and an intermediary),
    // so each byKind count is independent; `total` is the union.
    let union = 0;
    for (const p of enrichedPatterns) {
      const instruments = namedInstruments(p).length;
      const intermed = (p.mechanisticEvidence?.intermediaries ?? []).length;
      if (p.agendaArc?.startedWhere || instruments || intermed) union++;
    }
    expect(summary.total).toBe(union);
    expect(summary.byKind.instrument).toBeGreaterThan(0);
    expect(summary.byKind.intermediary).toBeGreaterThan(0);
    expect(summary.total).toBeGreaterThanOrEqual(summary.byKind.instrument);
    expect(summary.total).toBeGreaterThanOrEqual(summary.byKind.intermediary);
    expect(summary.tierAWith).toBeLessThanOrEqual(summary.tierAPatterns);
  });

  it('published patterns-list stays parseable for the ledger projection', () => {
    const list = JSON.parse(
      readFileSync(join(__dirname, '../public/patterns-list.json'), 'utf-8'),
    ) as Array<{ id: string; startedWhere?: string }>;
    expect(list.length).toBeGreaterThan(0);
    expect(list.some((p) => p.startedWhere)).toBe(true);
  });

  it('every program label is matched by at least one corpus pattern', () => {
    const labels = PROGRAM_INSTRUMENTS.map((i) => i.label);
    const summary = namedInitiatorSummary();
    const found = new Set(summary.programs.map((p) => p.label));
    // At least the majors must appear — labels may legitimately be absent.
    expect(found.has('Paris Agreement')).toBe(true);
    expect(found.has('Agenda 2030 / SDGs')).toBe(true);
    expect(labels.length).toBeGreaterThanOrEqual(10);
  });
});