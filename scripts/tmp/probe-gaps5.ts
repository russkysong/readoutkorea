
import patterns from '@/public/patterns-list.json';
const P = patterns as any[];
console.log('total', P.length);
console.log('keys', Object.keys(P[0]).join(','));
const origin: Record<string, number> = {};
for (const p of P) { const o = (p.globalOrigin ?? p.echoOrigin ?? p.origin ?? 'none') as string; origin[o] = (origin[o]||0)+1; }
const sorted = Object.entries(origin).sort((a,b)=>b[1]-a[1]);
console.log('distinct origins', sorted.length);
console.log('top20', JSON.stringify(sorted.slice(0,20)));
console.log('singleton-or-pair', JSON.stringify(sorted.filter(([k,v])=>v<=2).slice(0,40)));
// tier distribution
const tier: Record<string, number> = {};
for (const p of P) { const t = (p.tier ?? p.qualityTier ?? 'none') as string; tier[t] = (tier[t]||0)+1; }
console.log('tiers', JSON.stringify(tier));
// year distribution of global origin
const years: Record<string, number> = {};
for (const p of P) { const y = String(p.globalOriginYear ?? p.originYear ?? '').slice(0,4); if (/^\d{4}$/.test(y)) years[y]=(years[y]||0)+1; }
const ys = Object.entries(years).sort();
console.log('year range', ys[0], ys[ys.length-1]);
console.log('post2015', JSON.stringify(ys.filter(([y])=>+y>=2015)));
console.log('post2020', JSON.stringify(ys.filter(([y])=>+y>=2020)));
// missing fields
let noTier=0, noCite=0, noEvidence=0, noDates=0;
for (const p of P) {
  if (!p.tier && !p.qualityTier) noTier++;
  if (!(p.citation || p.citations?.length || p.sources?.length)) noCite++;
  if (!p.mechanisticEvidence && !p.intermediaries?.length && !p.evidence) noEvidence++;
  if (!p.koreaYear && !p.koreanYear && !p.koreaAdoptedYear) noDates++;
}
console.log('missing: tier',noTier,'cite',noCite,'evidence',noEvidence,'koreaYear',noDates);

