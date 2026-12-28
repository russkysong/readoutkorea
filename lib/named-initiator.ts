/**
 * Named-initiator extraction: for each pattern, the concrete actor or
 * instrument that first tried and initiated the agenda — beyond the body-level
 * origin families of lib/initiative.ts.
 *
 * The evidence is already in the corpus; this module only derives and ranks it:
 *   1. `agenda_arc.startedWhere` — curated starting point (9 patterns).
 *   2. Named instruments in the global text (Paris Agreement, Sendai Framework,
 *      Agenda 2030 / SDGs, Basel II/III, …) — the program the text names.
 *   3. Named intermediaries from the mechanistic evidence — the bridging actor
 *      documented for tier-A patterns (22 of 39; zero in B/C/D).
 *
 * Every count is derived from the enriched pack, so `npm run check-data`
 * catches drift and no data file needs hand-editing.
 */

import patternTemporal from '@/data/pattern-temporal.json';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';

type TemporalRow = { globalYear?: number; koreanYear?: number };
const TEMPORAL = patternTemporal as Record<string, TemporalRow>;

/** What the named initiator is: a starting point, a program, or a bridging actor. */
export type NamedInitiatorKind = 'startedWhere' | 'instrument' | 'intermediary';

export interface NamedInitiator {
  kind: NamedInitiatorKind;
  /** The name as recorded: e.g. "Paris Agreement", "FATF", a startedWhere string. */
  name: string;
  /** Earliest dated global year for this pattern's record, when the temporal pack has one. */
  year: number | null;
}

/** A named instrument/program recognized in the global text. */
export interface ProgramInitiative {
  label: string;
  /** Patterns whose global text or echo title names this program. */
  patternCount: number;
  /** Patterns where the program is named AND a tier-A grade was assigned. */
  tierA: number;
  /** Earliest dated global year among the patterns naming this program. */
  earliestYear: number | null;
}

/** A named intermediary actor from the mechanistic evidence. */
export interface IntermediaryLeader {
  name: string;
  patternCount: number;
  /** How many of those patterns are tier A (the only tier carrying intermediaries). */
  tierA: number;
  /** Earliest dated global year among the patterns naming this actor. */
  earliestYear: number | null;
}

export interface NamedInitiatorSummary {
  /** Patterns with any named initiator, split by kind. */
  byKind: Record<NamedInitiatorKind, number>;
  /** Patterns with at least one named initiator (deduplicated). */
  total: number;
  /** Tier-A patterns carrying a named initiator (the headline figure). */
  tierAWith: number;
  tierAPatterns: number;
  /** Programs ranked by pattern count desc, earliest year asc, label asc. */
  programs: ProgramInitiative[];
  /** Intermediary actors ranked by pattern count desc, earliest year asc, name asc. */
  intermediaries: IntermediaryLeader[];
}

/**
 * The named instruments/programs this corpus recognizes. Order is the display
 * order for ties; matching is case-insensitive over the pattern's global text
 * and echo title.
 */
export const PROGRAM_INSTRUMENTS: Array<{ label: string; pattern: RegExp }> = [
  { label: 'Paris Agreement', pattern: /Paris Agreement/i },
  { label: 'Agenda 2030 / SDGs', pattern: /Agenda 2030|2030 Agenda|Sustainable Development Goals|\bSDGs?\b/i },
  { label: 'Sendai Framework', pattern: /Sendai Framework/i },
  { label: 'Basel II / III', pattern: /Basel (II|III)/i },
  { label: 'Kyoto Protocol', pattern: /Kyoto Protocol/i },
  { label: 'Montreal Protocol', pattern: /Montreal Protocol/i },
  { label: 'New Urban Agenda', pattern: /New Urban Agenda/i },
  { label: 'Addis Ababa (FfD)', pattern: /Addis Ababa/i },
  { label: 'TRIPS', pattern: /\bTRIPS\b/ },
  { label: 'GATS', pattern: /\bGATS\b/ },
  { label: 'CEDAW', pattern: /CEDAW/ },
  { label: 'Ramsar', pattern: /Ramsar/ },
  { label: 'World Heritage', pattern: /World Heritage/ },
];

/** The named instrument(s) a pattern's global text names, in canonical order. */
export function namedInstruments(p: Pick<EnrichedPattern, 'globalText' | 'echoTitle'>): string[] {
  const text = `${p.globalText ?? ''} ${p.echoTitle ?? ''}`;
  return PROGRAM_INSTRUMENTS.filter((i) => i.pattern.test(text)).map((i) => i.label);
}

/**
 * The named initiator for one pattern, by precedence:
 *   startedWhere (curated) > named instrument > named intermediary.
 * Returns null when the pattern names no concrete initiator.
 */
export function namedInitiatorFor(p: EnrichedPattern): NamedInitiator | null {
  const year = typeof TEMPORAL[p.id]?.globalYear === 'number' ? TEMPORAL[p.id].globalYear! : null;

  const started = p.agendaArc?.startedWhere?.trim();
  if (started) return { kind: 'startedWhere', name: started, year };

  const instrument = namedInstruments(p)[0];
  if (instrument) return { kind: 'instrument', name: instrument, year };

  const intermediary = p.mechanisticEvidence?.intermediaries?.[0]?.name?.trim();
  if (intermediary) return { kind: 'intermediary', name: intermediary, year };

  return null;
}

/** Corpus-wide named-initiator summary for the ledger and tests. */
export function namedInitiatorSummary(
  patterns: EnrichedPattern[] = enrichedPatterns,
): NamedInitiatorSummary {
  // The three layers are counted independently, not as first-match:
  // startedWhere exists on every pattern (curated or derived), while programs
  // and intermediaries are the discriminating named-initiator signals.
  const byKind: Record<NamedInitiatorKind, number> = { startedWhere: 0, instrument: 0, intermediary: 0 };
  let total = 0;
  let tierAWith = 0;
  let tierAPatterns = 0;

  const programs = new Map<string, ProgramInitiative>();
  const intermediaries = new Map<string, IntermediaryLeader>();

  const note = (map: Map<string, { patternCount: number; earliestYear: number | null }>, name: string, year: number | null) => {
    const row = map.get(name) ?? { patternCount: 0, earliestYear: null };
    row.patternCount += 1;
    if (year !== null && (row.earliestYear === null || year < row.earliestYear)) row.earliestYear = year;
    map.set(name, row);
  };

  for (const p of patterns) {
    const tierA = p.confidenceTier === 'A';
    if (tierA) tierAPatterns++;
    const year = typeof TEMPORAL[p.id]?.globalYear === 'number' ? TEMPORAL[p.id].globalYear! : null;

    const instruments = namedInstruments(p);
    const intermedNames = (p.mechanisticEvidence?.intermediaries ?? [])
      .map((i) => i.name?.trim())
      .filter((n): n is string => Boolean(n));
    const started = p.agendaArc?.startedWhere?.trim();

    // Any layer counts as "named".
    if (started || instruments.length || intermedNames.length) {
      total++;
      if (tierA) tierAWith++;
    }
    if (started) byKind.startedWhere++;
    if (instruments.length) byKind.instrument++;
    if (intermedNames.length) byKind.intermediary++;

    for (const label of instruments) {
      const row = programs.get(label) ?? { label, patternCount: 0, tierA: 0, earliestYear: null };
      row.patternCount++;
      if (tierA) row.tierA++;
      if (year !== null && (row.earliestYear === null || year < row.earliestYear)) row.earliestYear = year;
      programs.set(label, row);
    }
    for (const name of intermedNames) {
      const row = intermediaries.get(name) ?? { name, patternCount: 0, tierA: 0, earliestYear: null };
      row.patternCount++;
      if (tierA) row.tierA++;
      if (year !== null && (row.earliestYear === null || year < row.earliestYear)) row.earliestYear = year;
      intermediaries.set(name, row);
    }
  }

  /** Shared ranking: pattern count desc, then earliest year asc, then label asc. */
  const byEvidence = (a: { patternCount: number; earliestYear: number | null; key: string },
                      b: { patternCount: number; earliestYear: number | null; key: string }): number =>
    b.patternCount - a.patternCount ||
    (a.earliestYear ?? 9999) - (b.earliestYear ?? 9999) ||
    a.key.localeCompare(b.key);

  return {
    byKind,
    total,
    tierAWith,
    tierAPatterns,
    programs: [...programs.values()]
      .map(({ label, ...r }) => ({ ...r, key: label }))
      .sort(byEvidence)
      .map(({ key, ...r }) => ({ ...r, label: key })),
    intermediaries: [...intermediaries.values()]
      .map(({ name, ...r }) => ({ ...r, key: name }))
      .sort(byEvidence)
      .map(({ key, ...r }) => ({ ...r, name: key })),
  };
}