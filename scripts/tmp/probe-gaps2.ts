/**
 * scripts/tmp/probe-gaps2.ts — measure where agenda-arc quality is uneven.
 */
import { enrichedPatterns } from '@/lib/pattern-enrichment';

type Prov = 'curated' | 'structured' | 'derived';

const rows = enrichedPatterns.map((p) => ({
  id: p.id,
  tier: p.confidenceTier,
  prov: p.agendaArc?.provenance ?? 'none',
  stages: p.agendaArc?.stages?.length ?? 0,
}));

const census: Record<string, { n: number; tierA: number; avgStages: number }> = {
  curated: { n: 0, tierA: 0, avgStages: 0 },
  structured: { n: 0, tierA: 0, avgStages: 0 },
  derived: { n: 0, tierA: 0, avgStages: 0 },
  none: { n: 0, tierA: 0, avgStages: 0 },
};
for (const r of rows) {
  const c = census[r.prov as Prov] ?? (census[r.prov as Prov] = { n: 0, tierA: 0, avgStages: 0 });
  c.n++;
  if (r.tier === 'A') c.tierA++;
  c.avgStages += r.stages;
}
for (const [k, v] of Object.entries(census)) {
  console.log(k, JSON.stringify(v), 'avgStages:', (v.avgStages / (v.n || 1)).toFixed(1));
}

// tier-A patterns that lack a curated/structured arc (derived only)
const weakTierA = rows.filter((r) => r.tier === 'A' && r.prov === 'derived');
console.log('\ntier-A on derived arcs:', weakTierA.length);
console.log(weakTierA.map((r) => r.id).join(', '));

// stage counts distribution
const dist: Record<number, number> = {};
for (const r of rows) dist[r.stages] = (dist[r.stages] ?? 0) + 1;
console.log('\nstage-count distribution:', dist);

// patterns with the thinnest arcs among tier A
console.log('\ntier-A thinnest arcs:', rows
  .filter((r) => r.tier === 'A')
  .sort((a, b) => a.stages - b.stages)
  .slice(0, 12)
  .map((r) => `${r.id}:${r.stages}:${r.prov}`)
  .join(' '));