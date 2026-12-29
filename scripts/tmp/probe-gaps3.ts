/**
 * scripts/tmp/probe-gaps3.ts — how many patterns carry a Korean-side agency,
 * and how many render a named-initiator block on their pattern page.
 */
import { enrichedPatterns } from '@/lib/pattern-enrichment';

const total = enrichedPatterns.length;
const withAgency = enrichedPatterns.filter((p) => p.koreanAgency?.length > 0).length;
const withLawLabel = enrichedPatterns.filter(
  (p) => p.koreanSourceLabelKo && p.koreanSourceLabelKo.length > 2 && p.koreanSourceLabelKo.length < 120,
).length;
const withInfluence = enrichedPatterns.filter((p) => p.influenceMechanism?.length > 0).length;

console.log('total:', total);
console.log('with koreanAgency:', withAgency);
console.log('with koreanSourceLabelKo (law label):', withLawLabel);
console.log('with influenceMechanism:', withInfluence);

// agency family census: what do the names look like?
const fam = new Map<string, number>();
for (const p of enrichedPatterns) {
  for (const a of p.koreanAgency ?? []) {
    const clean = a.replace(/\s*\(.*\)\s*$/, '').trim();
    fam.set(clean, (fam.get(clean) ?? 0) + 1);
  }
}
const sorted = [...fam.entries()].sort((a, b) => b[1] - a[1]);
console.log('\ndistinct agency labels:', sorted.length);
console.log('top 20:', sorted.slice(0, 20).map(([k, v]) => `${k}(${v})`).join(', '));
console.log('bottom 10:', sorted.slice(-10).map(([k, v]) => `${k}(${v})`).join(', '));

// pattern-page initiator coverage estimate (mirror of brief's hide logic)
const named = enrichedPatterns.filter((p) => {
  const started = p.agendaArc?.startedWhere?.trim();
  const instr = (p.globalText ?? '') + ' ' + (p.echoTitle ?? '');
  const intermed = (p.mechanisticEvidence?.intermediaries?.length ?? 0) > 0;
  return Boolean(started || intermed || instr);
}).length;
console.log('\nrough named-initiator candidates:', named);