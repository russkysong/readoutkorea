/**
 * Family network: per-origin-family aggregation that ties the three
 * evidence layers together — origin bodies (this module), named programs
 * and intermediary actors (lib/named-initiator). Each family row answers
 * "which global bodies started this kind of pattern, through which named
 * programs, and who in Korea intermediated it".
 *
 * Derived from the enriched corpus + the named-initiator table, so
 * `npm run check-data` catches drift and nothing is hand-edited.
 */

import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { originFamily, OTHER_FAMILY } from '@/lib/provenance-taxonomy';
import { namedInstruments } from '@/lib/named-initiator';
import patternTemporal from '@/data/pattern-temporal.json';

type TemporalRow = { globalYear?: number };
const TEMPORAL = patternTemporal as Record<string, TemporalRow>;

/** Human label for a family key (the taxonomy keys are already display-ready). */
export function familyLabel(family: string): string {
  return family === OTHER_FAMILY ? 'Other' : family;
}

export interface FamilyNetworkStat {
  family: string;
  /** Patterns whose echoOrigin resolves to this family. */
  patternCount: number;
  /** Of those, how many carry a tier-A grade. */
  tierA: number;
  /** Earliest dated global year among member patterns. */
  earliestGlobalYear: number | null;
  /** Named programs (named-initiator table) seen in member patterns, most frequent first. */
  topPrograms: Array<{ name: string; count: number }>;
  /** Named Korean intermediary actors seen in member patterns, most frequent first. */
  topIntermediaries: Array<{ name: string; count: number }>;
  /** Representative pattern id: highest tier, earliest year, then id. */
  representativeId: string | null;
}

export interface FamilyNetworkSummary {
  families: FamilyNetworkStat[];
  /** Total family rows (15 — every corpus pattern resolves to a family). */
  familyCount: number;
  /** Sum of tier-A across families; equals corpus tier-A when each pattern has one family. */
  tierAPatterns: number;
}

const TIER_RANK: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

function pickRepresentative(patterns: EnrichedPattern[]): string | null {
  let best: EnrichedPattern | null = null;
  for (const p of patterns) {
    if (!best) { best = p; continue; }
    const tp = TIER_RANK[p.confidenceTier] ?? 9;
    const tb = TIER_RANK[best.confidenceTier] ?? 9;
    if (tp !== tb) { if (tp < tb) best = p; continue; }
    const yp = TEMPORAL[p.id]?.globalYear ?? 9999;
    const yb = TEMPORAL[best.id]?.globalYear ?? 9999;
    if (yp !== yb) { if (yp < yb) best = p; continue; }
    if (p.id < best.id) best = p;
  }
  return best?.id ?? null;
}

function topN(
  counts: Map<string, number>,
  n: number,
): Array<{ name: string; count: number }> {
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, n);
}

/**
 * Build the per-family network table. Families rank by pattern count desc,
 * then tier-A desc, then name asc, so the ranking is stable.
 */
export function familyNetworkSummary(
  patterns: EnrichedPattern[] = enrichedPatterns,
  topNPerFamily = 3,
): FamilyNetworkSummary {
  interface Acc {
    patterns: Set<string>;
    members: EnrichedPattern[];
    tierA: number;
    earliest: number | null;
    programs: Map<string, number>;
    intermediaries: Map<string, number>;
  }
  const fams = new Map<string, Acc>();

  for (const p of patterns) {
    const year = TEMPORAL[p.id]?.globalYear ?? null;
    for (const raw of p.echoOrigin ?? []) {
      const f = originFamily(raw);
      if (!fams.has(f)) {
        fams.set(f, { patterns: new Set(), members: [], tierA: 0, earliest: null, programs: new Map(), intermediaries: new Map() });
      }
      const acc = fams.get(f)!;
      if (acc.patterns.has(p.id)) continue; // one pattern can cite several origins of the same family
      acc.patterns.add(p.id);
      acc.members.push(p);
      if (p.confidenceTier === 'A') acc.tierA++;
      if (year !== null && (acc.earliest === null || year < acc.earliest)) acc.earliest = year;
      for (const label of namedInstruments(p)) acc.programs.set(label, (acc.programs.get(label) ?? 0) + 1);
      for (const i of p.mechanisticEvidence?.intermediaries ?? []) {
        const n = i.name?.trim();
        if (n) acc.intermediaries.set(n, (acc.intermediaries.get(n) ?? 0) + 1);
      }
    }
  }

  const families: FamilyNetworkStat[] = [];
  for (const [family, acc] of fams) {
    families.push({
      family,
      patternCount: acc.patterns.size,
      tierA: acc.tierA,
      earliestGlobalYear: acc.earliest,
      topPrograms: topN(acc.programs, topNPerFamily),
      topIntermediaries: topN(acc.intermediaries, topNPerFamily),
      representativeId: pickRepresentative(acc.members),
    });
  }
  families.sort(
    (a, b) =>
      b.patternCount - a.patternCount || b.tierA - a.tierA || a.family.localeCompare(b.family),
  );

  return {
    families,
    familyCount: families.length,
    tierAPatterns: families.reduce((n, f) => n + f.tierA, 0),
  };
}