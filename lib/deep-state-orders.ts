/**
 * "The deep state" — the standing global orders the corpus tracks, grouped by
 * how Korea answered them. Every figure is computed from the corpus at build
 * time (echoTimeline.lagYears), so drift is caught by tests, never hand-edited.
 *
 * Groups:
 *  - koreaLed:   Korea wrote the law BEFORE the order was issued (lag < 0)
 *  - sameYear:   adopted in the year the order arrived (lag === 0)
 *  - longWaits:  the deepest orders — 50+ years from order to Korean law
 */

import { firstMoverSummary } from '@/lib/first-mover';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

export interface OrderStat {
  id: string;
  title: string;
  tier: string;
  lagYears: number;
  /** Named Korean law / policy instrument that copied the order, when recorded. */
  koreanLaw?: string;
  origin?: string;
  /** Derived "how and why" chain: origin → law → agency → mechanism. */
  narrative?: string;
}

export interface DeepStateSummary {
  /** Korea led the world on these orders. */
  koreaLed: OrderStat[];
  /** Orders Korea answered in the very same year. */
  sameYear: OrderStat[];
  /** The longest waits — orders 50+ years deep. */
  longWaits: OrderStat[];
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
  if (law) parts.push(`Korea copied it as ${law}.`);
  if (p.koreanAgency?.length) parts.push(`Administered by ${p.koreanAgency.join(' / ')}.`);
  if (p.influenceMechanism?.length) parts.push(`Mechanism: ${p.influenceMechanism.join(' / ')}.`);
  if (parts.length < 2) return undefined;
  return parts.join(' ');
}

export function deepStateSummary(): DeepStateSummary {
  const fm = firstMoverSummary();
  const byId = new Map(enrichedPatterns.map((p) => [p.id, p]));

  const stat = (id: string, lag: number): OrderStat | null => {
    const p = byId.get(id);
    if (!p) return null;
    const s: OrderStat = {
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
    .filter((s): s is OrderStat => s !== null);

  // Same-year orders: not in firstMoverSummary (it only keeps lags), derive here.
  const sameYear: OrderStat[] = [];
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
    .filter((s): s is OrderStat => s !== null);

  return {
    koreaLed,
    sameYear,
    longWaits,
    measured: fm.withLag,
    total: fm.total,
  };
}