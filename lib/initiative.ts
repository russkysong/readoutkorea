/**
 * Corpus-wide timing evidence: which origin body wrote the earliest dated text
 * for each topic and policy area, and whether Korea's record predates the global
 * document.
 *
 * The thesis of the site is fact-check-first: an origin counts as the *initiator*
 * only when its dated record beats every other dated origin for the same topic
 * or area, or stands alone with a recorded Korean year. Patterns where the Korean
 * side is dated first are called out as Korea-first — the corpus-wide counterpart
 * of the per-pattern "korea-first" evidence label.
 *
 * Data source: the enriched pack graph (lib/pattern-enrichment.ts) joined with
 * data/pattern-temporal.json. Every count here is derived, never hand-written,
 * so `npm run check-data` catches drift.
 */

import patternTemporal from '@/data/pattern-temporal.json';
import { ECHO_CATEGORIES } from '@/lib/echo-categories';
import { enrichedPatterns } from '@/lib/pattern-enrichment';
import { originFamily } from '@/lib/provenance-taxonomy';
import { splitByDates } from '@/lib/timeline';

type TemporalRow = { globalYear?: number; koreanYear?: number };

const TEMPORAL = patternTemporal as Record<string, TemporalRow>;

/**
 * The minimum a pattern must carry for the timing derivations: an id to look up
 * in the temporal pack, a topic to group by, and its recorded origins.
 * EnrichedPattern and PatternListItem both satisfy it, so the same functions
 * serve the server-side corpus and the client-side ledger.
 */
export interface TimingPattern {
  id: string;
  topic: string;
  echoOrigin: string[];
  echoCategory?: string;
}

/** Aggregated per-family timing evidence. */
export interface InitiatorEntry {
  /** Canonical origin family label (originFamily; "Other" stays "Other"). */
  family: string;
  /** Earliest global year recorded for this family across the corpus. */
  firstYear: number | null;
  /** Patterns this family originates. */
  patternCount: number;
  /** Patterns where the family's global text is dated before the Korean side. */
  globalFirst: number;
  /** Patterns where the Korean side is dated before the family's text. */
  koreaFirst: number;
}

/** Per-topic initiator: one origin family per topic, decided by dated evidence. */
export interface TopicOrigin {
  topic: string;
  /** The origin whose dated global text is earliest for this topic. */
  initiator: string | null;
  initiatorFamily: string;
  /** Earliest dated global text among all origins of the topic. */
  earliestYear: number | null;
  /** Patterns where Korea's dated side precedes every dated global side. */
  koreaFirst: number;
}

/** Per-policy-area first mover: the family holding the earliest dated text. */
export interface InitiatorCategoryEntry {
  id: string;
  labelEn: string;
  labelKo: string;
  /** Family with the earliest dated global text in this area ("" without evidence). */
  initiatorFamily: string;
  firstYear: number | null;
  patternCount: number;
  globalFirst: number;
}

export interface CorpusInitiative {
  /** Families ranked by (global-first count desc, first-year asc, name asc). */
  initiators: InitiatorEntry[];
  /** Areas ranked by the same rule, each with its earliest dated family. */
  byCategory: InitiatorCategoryEntry[];
  /** Topics whose earliest dated global text belongs to one family. */
  topicOrigins: TopicOrigin[];
  /** Patterns with no dated years at all (no evidence either way). */
  undated: number;
}

interface FamilyRow {
  family: string;
  firstYear: number | null;
  patternCount: number;
  globalFirst: number;
  koreaFirst: number;
}

/** Group patterns by their recorded topic (trimmed; blanks dropped). */
function byTopic<T extends TimingPattern>(patterns: T[]): Map<string, T[]> {
  const topics = new Map<string, T[]>();
  for (const p of patterns) {
    const topic = (p.topic || '').trim();
    if (!topic) continue;
    const bucket = topics.get(topic);
    if (bucket) bucket.push(p);
    else topics.set(topic, [p]);
  }
  return topics;
}

/**
 * Earliest dated global year among a family's patterns, from the temporal pack.
 * A single known year is never stretched into a pair, so undated patterns are
 * skipped rather than guessed.
 */
function familyFirstYear<T extends TimingPattern>(family: string, patterns: T[]): number | null {
  let earliest: number | null = null;
  for (const p of patterns) {
    if (originFamily(p.echoOrigin[0] ?? '') !== family) continue;
    const y = TEMPORAL[p.id]?.globalYear;
    if (typeof y === 'number' && (earliest === null || y < earliest)) earliest = y;
  }
  return earliest;
}

function countDirectional<T extends TimingPattern>(patterns: T[]) {
  const { dated } = splitByDates(patterns, (p) => TEMPORAL[p.id]);
  return {
    globalFirst: dated.filter((d) => d.gap > 0).length,
    koreaFirst: dated.filter((d) => d.gap < 0).length,
  };
}

/** Bucket patterns by origin family and measure each bucket's dated evidence. */
function familyRows<T extends TimingPattern>(patterns: T[]): FamilyRow[] {
  const families = new Map<string, T[]>();
  for (const p of patterns) {
    const family = originFamily(p.echoOrigin[0] ?? '');
    const bucket = families.get(family);
    if (bucket) bucket.push(p);
    else families.set(family, [p]);
  }
  return [...families.entries()].map(([family, ps]) => {
    const { globalFirst, koreaFirst } = countDirectional(ps);
    return {
      family,
      firstYear: familyFirstYear(family, ps),
      patternCount: ps.length,
      globalFirst,
      koreaFirst,
    };
  });
}

/** Evidence order: global-first count desc, then earliest recorded year, then name. */
function byEvidence(a: { firstYear: number | null; globalFirst: number; family: string },
                       b: { firstYear: number | null; globalFirst: number; family: string }): number {
  return (
    b.globalFirst - a.globalFirst ||
    (a.firstYear ?? 9999) - (b.firstYear ?? 9999) ||
    a.family.localeCompare(b.family)
  );
}

/**
 * Per-family initiation ledger: how many patterns each global body originates,
 * and in how many of them its text is the earlier side. Ranked by evidence
 * (global-first count, then earliest recorded year) rather than by volume alone
 * — the ordering answers "who tried and initiated this".
 */
export function initiativeByFamily(patterns: TimingPattern[] = enrichedPatterns): InitiatorEntry[] {
  return familyRows(patterns).sort(byEvidence);
}

/**
 * Per-policy-area first mover: for each area, the family whose dated global text
 * is earliest, with how much dated evidence sits behind it. Areas with no dated
 * evidence keep their row but carry no initiator.
 */
export function initiatorsByCategory(patterns: TimingPattern[] = enrichedPatterns): InitiatorCategoryEntry[] {
  const labelOf = new Map<string, (typeof ECHO_CATEGORIES)[number]>(ECHO_CATEGORIES.map((c) => [c.id, c]));
  const areas = new Map<string, TimingPattern[]>();
  for (const p of patterns) {
    const id = p.echoCategory ?? '';
    if (!id) continue;
    const bucket = areas.get(id);
    if (bucket) bucket.push(p);
    else areas.set(id, [p]);
  }
  return [...areas.entries()]
    .map(([id, ps]) => {
      const label = labelOf.get(id);
      const rows = familyRows(ps).sort(byEvidence);
      const top = rows[0];
      return {
        id,
        labelEn: label?.labelEn ?? id,
        labelKo: label?.labelKo ?? id,
        initiatorFamily: top?.family ?? '',
        firstYear: top?.firstYear ?? null,
        patternCount: ps.length,
        globalFirst: top?.globalFirst ?? 0,
      };
    })
    .sort((a, b) => b.patternCount - a.patternCount || a.labelEn.localeCompare(b.labelEn));
}

/**
 * Per-topic initiator: for each topic, the origin family whose dated global text
 * is earliest. Only dated evidence decides; ties fall back to family name so the
 * mapping is stable across rebuilds.
 */
export function topicInitiators(patterns: TimingPattern[] = enrichedPatterns): TopicOrigin[] {
  const result: TopicOrigin[] = [];
  for (const [topic, ps] of byTopic(patterns)) {
    // Earliest dated global text per family for this topic.
    let initiator: string | null = null;
    let initiatorFamily = '';
    let earliestYear: number | null = null;
    for (const p of ps) {
      const raw = p.echoOrigin[0] ?? '';
      if (!raw) continue;
      const y = TEMPORAL[p.id]?.globalYear;
      if (typeof y !== 'number') continue;
      const family = originFamily(raw);
      if (earliestYear === null || y < earliestYear || (y === earliestYear && family < initiatorFamily)) {
        earliestYear = y;
        initiator = raw;
        initiatorFamily = family;
      }
    }
    const koreaFirst = ps.filter((p) => {
      const row = TEMPORAL[p.id];
      return typeof row?.globalYear === 'number' && typeof row.koreanYear === 'number' && row.koreanYear < row.globalYear;
    }).length;
    result.push({ topic, initiator, initiatorFamily, earliestYear, koreaFirst });
  }
  result.sort((a, b) => a.topic.localeCompare(b.topic));
  return result;
}

/** Every corpus-wide timing derivation in one call, for pages and tests. */
export function corpusInitiative(patterns: TimingPattern[] = enrichedPatterns): CorpusInitiative {
  const { dated } = splitByDates(patterns, (p) => TEMPORAL[p.id]);
  return {
    initiators: initiativeByFamily(patterns),
    byCategory: initiatorsByCategory(patterns),
    topicOrigins: topicInitiators(patterns),
    undated: patterns.length - dated.length,
  };
}