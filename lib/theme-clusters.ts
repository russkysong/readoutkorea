/**
 * Theme clusters: the corpus partitioned by multilingual-e5-small embeddings
 * (k-means + silhouette, k chosen by silhouette score). Every pattern belongs to exactly one cluster —
 * the cluster sizes sum to the full corpus with zero duplicates.
 *
 * This module derives what the ledger shows per cluster: size, tier-A count,
 * top origin families, named programs and representative pattern.
 *
 * Everything is derived from data/themes.json + the enriched corpus, so
 * `npm run check-data` catches drift and nothing needs hand-editing.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import themesData from '@/data/themes.json';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { namedInstruments } from '@/lib/named-initiator';
import { originFamily } from '@/lib/provenance-taxonomy';
import patternTemporal from '@/data/pattern-temporal.json';

type TemporalRow = { globalYear?: number; koreanYear?: number };
const TEMPORAL = patternTemporal as Record<string, TemporalRow>;

/** Plain names for the groups, keyed by representative pattern. A test fails when a regrouping leaves one unnamed. */
const GROUP_NAMES: Record<string, { en: string; ko: string }> = {
  'unhcr-refugee-convention-1': { en: 'Rights, work and refugees', ko: '인권·노동·난민' },
  'arms-trade-treaty-1': { en: 'Trade, weapons and space', ko: '무역·무기·우주' },
  'unfccc-ndc-1': { en: 'Climate change', ko: '기후변화' },
  'imo-ballast-water-1': { en: 'Oceans and pollution', ko: '바다·오염' },
  'ifrs-sustainability-1': { en: 'Company reporting and insurance', ko: '기업 공시·보험' },
  'wco-safe-framework-1': { en: 'Safety and customs', ko: '안전·세관' },
  'oecd-crs-1': { en: 'Banking and tax', ko: '은행·세금' },
  'who-pandemic-agreement-3': { en: 'Public health', ko: '공중보건' },
  'unesco-sdg4-education-1': { en: 'Education and public services', ko: '교육·공공서비스' },
  'ai-framework-1': { en: 'AI and digital rules', ko: 'AI·디지털 규칙' },
  'iaea-nuclear-1': { en: 'Energy and nuclear safety', ko: '에너지·원자력 안전' },
  'codex-food-1': { en: 'Food safety', ko: '식품 안전' },
  'imdrf-medical-1': { en: 'Medical devices', ko: '의료기기' },
  'wada-code-1': { en: 'Anti-doping in sport', ko: '스포츠 도핑 방지' },
};

/** Raw cluster record as stored in data/themes.json. */
interface RawCluster {
  id: number;
  label: string;
  representativeId: string;
  size: number;
  topTerms: string[];
  patternIds: string[];
}

/** One ledger-ready theme cluster with derived evidence. */
export interface ThemeClusterStat {
  id: number;
  label: string;
  /** The plain name readers see. */
  name: { en: string; ko: string };
  /** The representative pattern's echo title — the canonical instance. */
  representativeTitle: string;
  /** The representative pattern's id — links the cluster to its canonical record. */
  representativeId: string;
  size: number;
  /** Members carrying a tier-A grade (the strongest evidence). */
  tierA: number;
  /** Top three origin families among members, with member counts. */
  topOrigins: Array<{ family: string; count: number }>;
  /** Named programs (from the named-initiator table) mentioned by members. */
  programs: string[];
  /** Earliest dated global year among members. */
  earliestGlobalYear: number | null;
  /** Earliest dated Korean year among members. */
  earliestKoreanYear: number | null;
}

export interface ThemeClustersSummary {
  clusters: ThemeClusterStat[];
  /** Total members across clusters (== corpus size when the export is in sync). */
  totalMembers: number;
  /** Corpus patterns with no cluster (drift sentinel; 0 when partition is clean). */
  unclustered: number;
  /** Patterns that appear in more than one cluster (should be 0). */
  duplicated: number;
  /** Corpus patterns carrying a tier-A grade overall. */
  tierAPatterns: number;
}

/** The raw cluster table (kept for tests and the corpus invariants). */
export function rawThemeClusters(): RawCluster[] {
  return (themesData as { clusters: RawCluster[] }).clusters ?? [];
}

function originCensus(patterns: EnrichedPattern[]): Array<{ family: string; count: number }> {
  const fams = new Map<string, number>();
  for (const p of patterns) {
    for (const raw of p.echoOrigin ?? []) {
      const f = originFamily(raw);
      fams.set(f, (fams.get(f) ?? 0) + 1);
    }
  }
  return [...fams.entries()]
    .map(([family, count]) => ({ family, count }))
    .sort((a, b) => b.count - a.count || a.family.localeCompare(b.family))
    .slice(0, 3);
}

function earliest(patterns: EnrichedPattern[], key: 'globalYear' | 'koreanYear'): number | null {
  let best: number | null = null;
  for (const p of patterns) {
    const y = TEMPORAL[p.id]?.[key];
    if (typeof y === 'number' && (best === null || y < best)) best = y;
  }
  return best;
}

/**
 * Build the ledger-ready cluster table. Larger clusters first; ties broken by
 * tier-A count desc then label asc, so the ranking is stable.
 */
export function themeClusterStats(
  patterns: EnrichedPattern[] = enrichedPatterns,
): ThemeClustersSummary {
  const byId = new Map(patterns.map((p) => [p.id, p]));
  const clusters = rawThemeClusters();

  const seen = new Set<string>();
  let duplicated = 0;

  const stats: ThemeClusterStat[] = [];
  for (const c of clusters) {
    const members = c.patternIds.map((id) => byId.get(id)).filter((p): p is EnrichedPattern => Boolean(p));
    for (const id of c.patternIds) {
      if (seen.has(id)) duplicated++;
      seen.add(id);
    }

    const programs = new Set<string>();
    for (const p of members) for (const label of namedInstruments(p)) programs.add(label);

    const rep = byId.get(c.representativeId);
    stats.push({
      id: c.id,
      label: c.label,
      name: GROUP_NAMES[c.representativeId] ?? { en: c.label, ko: c.label },
      representativeTitle: rep?.echoTitle ?? c.representativeId,
      representativeId: c.representativeId,
      size: members.length || c.size,
      tierA: members.filter((p) => p.confidenceTier === 'A').length,
      topOrigins: originCensus(members),
      programs: [...programs].sort(),
      earliestGlobalYear: earliest(members, 'globalYear'),
      earliestKoreanYear: earliest(members, 'koreanYear'),
    });
  }

  stats.sort(
    (a, b) =>
      b.size - a.size || b.tierA - a.tierA || a.label.localeCompare(b.label),
  );

  return {
    clusters: stats,
    totalMembers: stats.reduce((n, s) => n + s.size, 0),
    unclustered: patterns.length - seen.size,
    duplicated,
    tierAPatterns: patterns.filter((p) => p.confidenceTier === 'A').length,
  };
}