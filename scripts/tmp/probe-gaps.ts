/**
 * scripts/tmp/probe-gaps.ts — readoutkorea catchup probe.
 *
 * Measures the candidate gaps for the next round:
 *   1. Corpus coverage of the five §1b research citations (who is missing
 *      from lib/research-facts.ts and why).
 *   2. Agenda-arc coverage: how many corpus patterns actually carry a
 *      resolved arc (curated / structured / derived) and render it.
 *   3. The standing-standards headline figures (koreaLed / sameYear /
 *      longWaits) as they stand at HEAD.
 */

import { researchFacts } from '@/lib/research-facts';
import { globalStandardsSummary } from '@/lib/global-standards';
import { enrichedPatterns } from '@/lib/pattern-enrichment';
import { namedInitiatorSummary } from '@/lib/named-initiator';
import { firstMoverSummary } from '@/lib/first-mover';

const facts = researchFacts();
const gs = globalStandardsSummary();
const fm = firstMoverSummary();
const ni = namedInitiatorSummary();

console.log('=== research facts ===');
console.log('citations rendered:', facts.citations.map((c) => c.label));
console.log('median lag:', facts.medianLagYears, '| lagged:', facts.lagged, '/', facts.total);
console.log('tierA with initiator:', facts.tierAWithInitiator, '/', facts.tierAPatterns);
console.log('clusters:', facts.clusters);

console.log('\n=== agenda arcs ===');
let withArc = 0;
const kinds = { capability: 0, soft_law: 0, pilot: 0, recommendation: 0, legislation: 0 };
const noPurpose = [];
for (const p of enrichedPatterns) {
  const arc = p.agendaArc;
  if (!arc) continue;
  withArc++;
  if (!arc.purpose?.trim()) noPurpose.push(p.id);
  for (const s of arc.stages ?? []) {
    if (s.kind in kinds) kinds[s.kind as keyof typeof kinds]++;
  }
}
console.log('patterns:', enrichedPatterns.length, '| with agendaArc:', withArc);
console.log('stage-kind census:', kinds);
console.log('arcs missing purpose:', noPurpose.length, noPurpose.slice(0, 8));

console.log('\n=== standing standards ===');
console.log('measured:', gs.measured, '/', gs.total);
console.log('koreaLed:', gs.koreaLed.map((o) => `${o.id}(${o.lagYears})`));
console.log('sameYear:', gs.sameYear.length, '| longWaits:', gs.longWaits.map((o) => `${o.id}(${o.lagYears})`));

console.log('\n=== first-mover ===');
console.log('median:', fm.medianLag, '| koreaLeads:', fm.koreaLeads, '| sameYear:', fm.sameYear, '| lagged:', fm.lagged);
console.log('buckets:', fm.buckets.map((b) => `${b.key}:${b.count}`).join(' '));
console.log('programs:', ni.programs.map((p) => `${p.label}(${p.patternCount})`).join(', '));
console.log('intermediaries top5:', ni.intermediaries.slice(0, 5).map((i) => `${i.name}(${i.patternCount})`).join(', '));