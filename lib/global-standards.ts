/**
 * Standing global standards — the conventions, benchmarks and treaties the
 * corpus tracks, grouped by how Korea responded. Every figure is computed
 * from the corpus at build time (echoTimeline.lagYears), so drift is caught
 * by tests, never hand-edited.
 *
 * Groups:
 *  - koreaLed:   Korea wrote the law BEFORE the standard took hold (lag < 0)
 *  - sameYear:   adopted in the year the standard took effect (lag === 0)
 *  - longWaits:  the slowest to catch up — 50+ years to Korean law
 */

import { firstMoverSummary } from '@/lib/first-mover';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

export interface StandardStat {
  id: string;
  title: string;
  tier: string;
  lagYears: number;
  /** Named Korean law / policy instrument that adopted the standard, when recorded. */
  koreanLaw?: string;
  origin?: string;
  /** Derived "how and why" chain: origin → law → agency → mechanism. */
  narrative?: string;
}

export interface GlobalStandardsSummary {
  /** Korea set the standard before it took hold globally. */
  koreaLed: StandardStat[];
  /** Standards Korea adopted in the very same year. */
  sameYear: StandardStat[];
  /** The longest waits — standards 50+ years in the making. */
  longWaits: StandardStat[];
  /** How many patterns total carry a computable lag. */
  measured: number;
  total: number;
}

function lawOf(p: (typeof enrichedPatterns)[number]): string | undefined {
  const label = p.koreanSourceLabelKo;
  return label && label.length > 2 && label.length < 120 ? label : undefined;
}

/** Derived "how and why" chain from corpus fields — never hand-written prose. */
function narrativeOf(p: (typeof enrichedPatterns)[number]): string | undefined {
  const parts: string[] = [];
  if (p.echoOrigin?.length) parts.push(`Origin: ${p.echoOrigin.join(' / ')}.`);
  const law = lawOf(p);
  if (law) parts.push(`Korea wrote it into law as ${law}.`);
  if (p.koreanAgency?.length) parts.push(`Administered by ${p.koreanAgency.join(' / ')}.`);
  if (p.influenceMechanism?.length) parts.push(`Mechanism: ${p.influenceMechanism.join(' / ')}.`);
  if (parts.length < 2) return undefined;
  return parts.join(' ');
}

export function globalStandardsSummary(): GlobalStandardsSummary {
  const fm = firstMoverSummary();
  const byId = new Map(enrichedPatterns.map((p) => [p.id, p]));

  const stat = (id: string, lag: number): StandardStat | null => {
    const p = byId.get(id);
    if (!p) return null;
    const s: StandardStat = {
      id,
      title: p.echoTitle || p.id,
      tier: p.confidenceTier,
      lagYears: lag,
    };
    const law = lawOf(p);
    if (law) s.koreanLaw = law;
    const origin = p.echoOrigin?.join(' · ');
    if (origin) s.origin = origin;
    const narrative = narrativeOf(p);
    if (narrative) s.narrative = narrative;
    return s;
  };

  const koreaLed = fm.fastest
    .filter((f) => f.lagYears < 0)
    .map((f) => stat(f.id, f.lagYears))
    .filter((s): s is StandardStat => s !== null);

  // Same-year adoptions: not in firstMoverSummary (it only keeps lags), derive here.
  const sameYear: StandardStat[] = [];
  for (const p of enrichedPatterns) {
    const lag = p.echoTimeline?.lagYears;
    if (lag === 0) {
      const s = stat(p.id, 0);
      if (s) sameYear.push(s);
    }
  }
  sameYear.sort((a, b) => a.id.localeCompare(b.id));

  const longWaits = fm.slowest
    .filter((s) => s.lagYears >= 50)
    .map((s) => stat(s.id, s.lagYears))
    .filter((s): s is StandardStat => s !== null);

  return {
    koreaLed,
    sameYear,
    longWaits,
    measured: fm.withLag,
    total: fm.total,
  };
}