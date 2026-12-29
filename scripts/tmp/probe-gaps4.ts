/**
 * scripts/tmp/probe-gaps4.ts — agency label census with the exact shapes
 * the normalization module will face (slashes, parentheses, English names).
 */
import { enrichedPatterns } from '@/lib/pattern-enrichment';

const fam = new Map<string, number>();
const patternsWith = new Map<string, string[]>();
for (const p of enrichedPatterns) {
  for (const a of p.koreanAgency ?? []) {
    fam.set(a, (fam.get(a) ?? 0) + 1);
    if (!patternsWith.has(a)) patternsWith.set(a, []);
    patternsWith.get(a)!.push(p.id);
  }
}
const sorted = [...fam.entries()].sort((a, b) => b[1] - a[1]);
console.log('raw distinct agency strings:', sorted.length);
console.log('\nfull census:');
for (const [label, n] of sorted) console.log(`${n}\t${label}`);