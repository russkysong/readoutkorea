'use client';

import { agencyLabel } from '@/lib/ministry-names';
import { influenceRouteNames } from '@/lib/influence-routes';
import Link from 'next/link';
import { useMemo } from 'react';
import { useLocale } from '@/lib/locale-context';
import { usePatternList } from '@/lib/use-pattern-list';
import type { EnrichedPattern } from '@/lib/pattern-enrichment';
import { ECHO_CATEGORIES } from '@/lib/echo-categories';
import { canonicalOrigin, collapseOrigins } from '@/lib/origin-normalize';
import { initiativeByFamily, initiatorsByCategory } from '@/lib/initiative';
import { agencyFamilyLabel, koreanResponseSummary } from '@/lib/korean-response';
import type { NamedInitiatorSummary } from '@/lib/named-initiator';
import type { ThemeClustersSummary } from '@/lib/theme-clusters';
import type { FamilyNetworkSummary } from '@/lib/family-network';
import { familyLabel } from '@/lib/family-network';
import dynamic from 'next/dynamic';
import BarRows from '@/components/BarRows';
import PageHeader from '@/components/PageHeader';

// Lazy — keeps recharts (~250 kB) out of the /ledger first-load bundle.
const TimelineBarChart = dynamic(() => import('@/components/TimelineBarChart'), {
  ssr: false,
  loading: () => <div className="h-[220px]" />,
});
import EpistemicBanner from '@/components/EpistemicBanner';
import EchoHeroCard from '@/components/EchoHeroCard';
import TierBadge from '@/components/TierBadge';
import { TIER_A_COUNT } from '@/lib/navigation';
import { facingTitle } from '@/lib/facing-title';
import { langOf } from '@/components/Facing';

function StatHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-4">
      <h3 className="font-semibold text-ink-100">{title}</h3>
      <p className="text-sm text-ink-500">{note}</p>
    </div>
  );
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function textTerms(text: string, terms: string[]): string[] {
  const lower = text.toLowerCase();
  return [...new Set(terms.filter(term => term.length > 1 && lower.includes(term.toLowerCase())))]
    .sort((a, b) => b.length - a.length)
    .slice(0, 10);
}

function HighlightedText({ text, terms, className }: { text: string; terms: string[]; className: string }) {
  if (terms.length === 0) return <>{text}</>;
  const matcher = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  return (
    <>
      {text.split(matcher).map((part, index) => {
        const matched = terms.some(term => term.toLowerCase() === part.toLowerCase());
        if (!matched) return <span key={`${part}-${index}`}>{part}</span>;
        return (
          <mark key={`${part}-${index}`} className={className}>
            {part}
          </mark>
        );
      })}
    </>
  );
}

export interface NetworkStat {
  network: string;
  count: number;
  percentage: number;
  patterns: string[];
}

export default function LedgerContent({
  hero,
  networkAnalysis,
  namedInitiators,
  themeClusters,
  familyNetwork,
  koreanResponse,
}: {
  hero: EnrichedPattern | null;
  networkAnalysis: NetworkStat[];
  /** Named-initiator summary (programs + intermediaries), computed server-side. */
  namedInitiators: NamedInitiatorSummary;
  /** Embedding-derived theme clusters, computed server-side. */
  themeClusters: ThemeClustersSummary;
  /** Per-origin-family aggregation, computed server-side. */
  familyNetwork: FamilyNetworkSummary;
  /** The Korean-side agency scoreboard, computed server-side. */
  koreanResponse: ReturnType<typeof koreanResponseSummary>;
}) {
  const { isEnglish } = useLocale();
  const { patterns, loading } = usePatternList();

  // ── Core Metrics ─────────────────────────────────
  const verifiedCount = patterns.filter(p => p.sourceVerified).length;
  const tierACount = patterns.filter(p => p.confidenceTier === 'A').length;
  const tierBCount = patterns.filter(p => p.confidenceTier === 'B').length;

  // ── Category Breakdown ──────────────────────────
  const categoryBreakdown = useMemo(() => {
    const result: Array<{ id: string; labelEn: string; labelKo: string; count: number; tierA: number; tierB: number; tierC: number; tierD: number; verified: number }> = [];
    for (const cat of ECHO_CATEGORIES) {
      const catPatterns = patterns.filter(p => p.echoCategory === cat.id);
      if (catPatterns.length === 0) continue;
      result.push({
        id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, count: catPatterns.length,
        tierA: catPatterns.filter(p => p.confidenceTier === 'A').length,
        tierB: catPatterns.filter(p => p.confidenceTier === 'B').length,
        tierC: catPatterns.filter(p => p.confidenceTier === 'C').length,
        tierD: catPatterns.filter(p => p.confidenceTier === 'D').length,
        verified: catPatterns.filter(p => p.sourceVerified).length,
      });
    }
    return result;
  }, [patterns]);

  // ── Origin Distribution ──────────────────────────
  // Raw echoOrigin strings carry ~195 label variants of the same bodies
  // ("OECD" vs its full parenthetical), which splits one institution's counts
  // across several rows. Collapse to canonical family labels first.
  const originDist = useMemo(() => {
    return collapseOrigins(patterns.flatMap(p => p.echoOrigin));
  }, [patterns]);

  // ── Influence Mechanism Distribution ─────────────
  const mechanismDist = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patterns) {
      for (const m of influenceRouteNames(p.influenceMechanism, isEnglish)) counts.set(m, (counts.get(m) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [patterns, isEnglish]);

  // ── Tier A ──────────────────────
  const topEchoes = useMemo(() => {
    return patterns
      .filter(p => p.confidenceTier === 'A')
      .sort((a, b) => b.confidence - a.confidence || a.id.localeCompare(b.id));
  }, [patterns]);

  const exactEchoes = useMemo(() => {
    return patterns
      .map(p => {
        const conceptTerms = p.matchedConcepts.flatMap(c => [c.global, c.korean]);
        const fallbackTerms = p.relatedKeywords.slice(0, 12);
        const terms = conceptTerms.length > 0 ? conceptTerms : fallbackTerms;
        return {
          ...p,
          strength: p.echoStrength,
          globalTerms: textTerms(p.globalText, terms),
          globalKoTerms: textTerms(p.globalTextKo, terms),
          koreanTerms: textTerms(p.koreanText, terms),
          conceptTerms: [...new Set(terms)].slice(0, 8),
        };
      })
      .sort((a, b) => {
        const conceptDelta = b.matchedConcepts.length - a.matchedConcepts.length;
        if (conceptDelta !== 0) return conceptDelta;
        return b.strength - a.strength;
      })
      .slice(0, 8);
  }, [patterns]);

  // ── Year Timeline ──
  const timelineData = useMemo(() => {
    const yearCounts: Record<number, number> = {};
    for (const p of patterns) {
      const range = p.yearRange || p.date;
      const years = range.match(/\b(19|20)\d{2}\b/g);
      if (years) {
        const start = parseInt(years[0]);
        const end = parseInt(years[years.length - 1]);
        for (let y = start; y <= end; y++) {
          yearCounts[y] = (yearCounts[y] || 0) + 1;
        }
      }
    }
    return Object.entries(yearCounts)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([year, count]) => ({ year: Number(year), count }));
  }, [patterns]);

  // ── Origin→Category Flow ──
  const originCategoryFlow = useMemo(() => {
    const topOrigins = originDist.slice(0, 6).map(([o]) => o);
    const topCats = categoryBreakdown.slice(0, 5).map(c => c.id);
    const matrix: Record<string, Record<string, number>> = {};
    for (const o of topOrigins) matrix[o] = {};
    for (const p of patterns) {
      const seen = new Set<string>();
      for (const o of p.echoOrigin) {
        const family = canonicalOrigin(o);
        if (!topOrigins.includes(family) || seen.has(family)) continue;
        seen.add(family);
        const cat = p.echoCategory;
        if (!topCats.includes(cat)) continue;
        matrix[family][cat] = (matrix[family][cat] || 0) + 1;
      }
    }
    return { origins: topOrigins, categories: topCats, matrix };
  }, [patterns, originDist, categoryBreakdown]);

  // ── Who initiated this ──
  // Corpus-wide first-mover evidence: per-family and per-area earliest dated
  // global texts. Ranked by dated evidence, not volume alone.
  const initiatorRows = useMemo(() => initiativeByFamily(patterns), [patterns]);
  const areaInitiators = useMemo(() => initiatorsByCategory(patterns), [patterns]);

  // ── Coverage Gaps ──
  const coverageGaps = useMemo(() => {
    return ECHO_CATEGORIES
      .map(cat => {
        const catPatterns = patterns.filter(p => p.echoCategory === cat.id);
        if (catPatterns.length === 0) return { id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, gap: 'empty' as const, count: 0 };
        const noConcepts = catPatterns.filter(p => p.matchedConcepts.length === 0).length;
        const noConf = catPatterns.filter(p => p.confidence === 0).length;
        const unverified = catPatterns.filter(p => !p.sourceVerified).length;
        if (noConcepts === catPatterns.length) return { id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, gap: 'no-concepts' as const, count: catPatterns.length };
        if (unverified > 0 || noConf > 0) return { id: cat.id, labelEn: cat.labelEn, labelKo: cat.labelKo, gap: 'partial' as const, count: catPatterns.length, unverified, noConf, noConcepts };
        return null;
      })
      .filter(Boolean) as Array<{ id: string; labelEn: string; labelKo: string; gap: string; count: number; unverified?: number; noConf?: number; noConcepts?: number }>;
  }, [patterns]);

  // ── Soft Law Types ──
  const softLawTypes = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patterns) {
      if (p.softLawType) counts.set(p.softLawType, (counts.get(p.softLawType) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [patterns]);

  const maxFlow = Math.max(1, ...Object.values(originCategoryFlow.matrix).flatMap(row => Object.values(row)));
  const metrics = [
    { label: isEnglish ? 'Patterns tracked' : '추적 패턴', value: patterns.length },
    { label: isEnglish ? 'Source-linked' : '출처 연결', value: verifiedCount },
    { label: isEnglish ? 'Tier A, documented link' : 'A등급, 문서로 확인된 연결', value: tierACount },
    { label: isEnglish ? 'Tier B, likely link' : 'B등급, 가능성 높은 연결', value: tierBCount },
  ];

  const gapNotes = (gap: (typeof coverageGaps)[number]): string => {
    if (gap.gap === 'empty') return isEnglish ? 'no patterns' : '패턴 없음';
    if (gap.gap === 'no-concepts') return isEnglish ? 'no matched concepts' : '매칭 개념 없음';
    return [
      gap.unverified ? `${gap.unverified} ${isEnglish ? 'not source-linked' : '출처 미연결'}` : '',
      gap.noConf ? `${gap.noConf} ${isEnglish ? 'without a confidence value' : '신뢰도 값 없음'}` : '',
      gap.noConcepts ? `${gap.noConcepts} ${isEnglish ? 'without matched concepts' : '매칭 개념 없음'}` : '',
    ].filter(Boolean).join(', ');
  };

  return (
    <div className="pb-16 sm:pb-20">
      <PageHeader
        crumb={isEnglish ? 'Strongest evidence' : '가장 강한 근거'}
        title={isEnglish ? 'Strongest evidence' : '가장 강한 근거'}
      >
        <p>
          {isEnglish
            ? `The ${TIER_A_COUNT} patterns graded tier A: the global text came first, and a citation or documented link connects the two. Each title opens the full record and its primary sources.`
            : `A등급 ${TIER_A_COUNT}건입니다. 글로벌 문서가 먼저 나왔고 인용이나 문서로 확인되는 연결이 있습니다. 제목을 누르면 전체 기록과 1차 출처가 열립니다.`}
        </p>
      </PageHeader>

      <div className="page space-y-14">
        <ol className="border-t border-ink-100">
          {loading && Array.from({ length: 8 }).map((_, i) => (
            <li key={i} className="h-16 border-b border-ink-800" aria-hidden />
          ))}
          {topEchoes.map((p, i) => {
            const { left, right, agency } = facingTitle(p, isEnglish);
            return (
              <li key={p.id} className="border-b border-ink-800">
                <Link href={`/pattern/${p.id}`} className="group grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 gap-y-0.5 py-4 lg:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1fr)_8rem]">
                  <span className="font-mono-num text-ink-500">{i + 1}</span>
                  <span lang={langOf(left)} className="text-[1.125rem] font-semibold text-ink-100 group-hover:text-signal-primary">{left}</span>
                  <span lang={langOf(right)} className="col-start-2 text-ink-300 max-lg:border-l max-lg:border-ink-700 max-lg:pl-3 lg:col-start-3">
                    {right}
                    {agency && <span lang={langOf(agency)} className="block text-sm text-ink-500">{agency}</span>}
                  </span>
                  <span className="col-start-2 font-mono-num text-sm text-ink-500 lg:col-start-4 lg:text-right">{p.yearRange}</span>
                </Link>
              </li>
            );
          })}
        </ol>

        <dl className="ruled text-sm sm:max-w-md">
          {metrics.map(m => (
            <div key={m.label} className="flex items-baseline justify-between gap-4 py-2">
              <dt className="text-ink-400">{m.label}</dt>
              <dd className="text-lg text-ink-100 font-mono-num">{loading ? '…' : m.value}</dd>
            </div>
          ))}
        </dl>

        {hero && (
          <div className="space-y-4">
            <EchoHeroCard pattern={hero} />
            <EpistemicBanner />
          </div>
        )}

        <section className="doc-section">
          <h2 className="section-title">{isEnglish ? 'Closest wording matches' : '표현이 가장 가까운 항목'}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            {isEnglish
              ? `The ${loading ? '' : `${exactEchoes.length} `}patterns with the most matched concepts. Marked words are the recorded matches.`
              : `매칭 개념이 가장 많은 ${loading ? '' : `${exactEchoes.length}개 `}패턴입니다. 표시된 단어는 기록된 매칭입니다.`}
          </p>

          <div className="mt-6 space-y-10">
            {loading && Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse" aria-hidden>
                <div className="h-5 w-1/2 bg-ink-900" />
                <div className="h-32 bg-ink-900/60" />
              </div>
            ))}
            {!loading && exactEchoes.map(p => (
              <article key={p.id}>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink-100">
                  <Link href={`/pattern/${p.id}`} className="hover:underline decoration-1 underline-offset-4">
                    {p.echoTitle || p.topic}
                  </Link>
                </h3>
                <p className="mt-1 mb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-500">
                  <TierBadge tier={p.confidenceTier} showLabel />
                  {p.echoOrigin.length > 0 && <span>{p.echoOrigin.slice(0, 3).join(', ')}</span>}
                  {p.softLawType && <span>{p.softLawType}</span>}
                  {p.yearRange && <span className="min-w-0 font-mono-num">{p.yearRange}</span>}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 rounded border border-ink-800 bg-ink-950 divide-y md:divide-y-0 md:divide-x divide-ink-800">
                  <div className="min-w-0 p-4 sm:p-5">
                    <h4 className="mb-2 text-sm font-semibold text-ink-100">{isEnglish ? 'Global side, our summary' : '글로벌, 자체 요약'}</h4>
                    <p className="font-display leading-relaxed text-ink-200">
                      <HighlightedText text={p.globalText} terms={p.globalTerms} className="mark-global" />
                    </p>
                    {!isEnglish && (
                      <p className="mt-3 text-sm leading-relaxed text-ink-500">
                        <HighlightedText text={p.globalTextKo} terms={p.globalKoTerms} className="mark-global" />
                      </p>
                    )}
                  </div>
                  <div className="min-w-0 p-4 sm:p-5">
                    <h4 className="mb-2 text-sm font-semibold text-ink-100">{isEnglish ? 'Korean side, our summary' : '한국, 자체 요약'}</h4>
                    <p lang="ko" className="font-display leading-relaxed text-ink-200">
                      <HighlightedText text={p.koreanText} terms={p.koreanTerms} className="mark-korean" />
                    </p>
                  </div>
                </div>

                {p.conceptTerms.length > 0 && (
                  <p className="mt-2 text-sm text-ink-500">
                    {isEnglish ? 'Matched terms: ' : '매칭 용어: '}
                    <span className="text-ink-300">{p.conceptTerms.join(', ')}</span>
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="doc-section">
          <h2 className="section-title">{isEnglish ? 'Groups of similar patterns' : '비슷한 패턴 묶음'}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            {isEnglish
              ? `A computer sorted all ${themeClusters.totalMembers} patterns into ${themeClusters.clusters.length} groups by how close their meaning is. The groups are approximate, so a few patterns sit in an unexpected one.`
              : `컴퓨터가 ${themeClusters.totalMembers}개 패턴을 뜻이 가까운 것끼리 ${themeClusters.clusters.length}개 묶음으로 나눴습니다. 대략적인 분류라서 뜻밖의 묶음에 들어간 패턴도 있습니다.`}
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="border-b border-ink-700 text-left text-ink-500">
                  <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Group and an example' : '묶음과 예시'}</th>
                  <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                  <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Tier A' : 'A등급'}</th>
                  <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'Mostly from' : '주요 출처'}</th>
                  <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'Earliest text' : '최초 문구'}</th>
                </tr>
              </thead>
              <tbody>
                {themeClusters.clusters.map(c => (
                  <tr key={c.id} className="border-b border-ink-800 align-top">
                    <th scope="row" className="py-3 pr-4 text-left font-normal">
                      <span className="font-semibold text-ink-100">{isEnglish ? c.name.en : c.name.ko}</span>
                      <span className="mt-0.5 block text-xs text-ink-500">
                        {isEnglish ? 'Example: ' : '예: '}
                        <Link href={`/pattern/${c.representativeId}`} className="text-link">{c.representativeTitle}</Link>
                      </span>
                      {c.programs.length > 0 && (
                        <span className="mt-1 block text-xs text-ink-500">
                          {isEnglish ? 'Programs: ' : '프로그램: '}
                          <span className="text-ink-300">{c.programs.slice(0, 3).join(', ')}{c.programs.length > 3 ? ` +${c.programs.length - 3}` : ''}</span>
                        </span>
                      )}
                    </th>
                    <td className="px-2 py-3 text-right font-semibold text-ink-100 font-mono-num">{c.size}</td>
                    <td className={`px-2 py-3 text-right font-mono-num ${c.tierA ? 'text-ink-100' : 'text-ink-600'}`}>{c.tierA}</td>
                    <td className="px-2 py-3 text-ink-300">
                      {c.topOrigins.map(o => `${familyLabel(o.family, isEnglish)} (${o.count})`).join(', ') || '—'}
                    </td>
                    <td className="py-3 pl-2 text-right font-mono-num text-ink-300">{c.earliestGlobalYear ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-500">
            {isEnglish
              ? `${themeClusters.totalMembers} patterns, ${themeClusters.tierAPatterns} of them tier A. Each pattern is in one group.`
              : `${themeClusters.totalMembers}개 패턴, 그중 ${themeClusters.tierAPatterns}개가 A등급입니다. 패턴마다 한 묶음에만 들어갑니다.`}
          </p>
        </section>

        {topEchoes.length > 0 && (
          <section>
            <StatHeading
              title={isEnglish ? 'Groups of similar patterns' : '비슷한 패턴 묶음'}
              note={isEnglish
                ? 'The same groups as above, each with one example.'
                : '위와 같은 묶음이며, 묶음마다 예시가 하나씩 있습니다.'}
            />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] text-sm">
                <thead>
                  <tr className="border-b border-ink-700 text-left text-ink-500">
                    <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Group' : '묶음'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Tier A' : 'A등급'}</th>
                    <th scope="col" className="py-2 pl-2 font-normal">{isEnglish ? 'Example' : '예시'}</th>
                  </tr>
                </thead>
                <tbody>
                  {themeClusters.clusters.map(c => (
                    <tr key={c.id} className="border-b border-ink-800 align-top">
                      <td className="py-2 pr-4">
                        <span className="text-ink-200">{isEnglish ? c.name.en : c.name.ko}</span>
                        {c.topOrigins.length > 0 && (
                          <span className="mt-0.5 block text-xs text-ink-500">
                            {c.topOrigins.map(o => familyLabel(o.family, isEnglish)).join(' · ')}
                          </span>
                        )}
                      </td>
                      <td className="px-2 py-2 text-right font-mono-num text-ink-200">{c.size}</td>
                      <td className={`px-2 py-2 text-right font-mono-num ${c.tierA ? 'text-ink-100' : 'text-ink-600'}`}>{c.tierA}</td>
                      <td className="py-2 pl-2">
                        <Link href={`/pattern/${c.representativeId}`} className="text-link text-sm hover:underline">
                          {c.representativeTitle}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-500">
              {isEnglish
                ? `${themeClusters.clusters.length} groups cover all ${themeClusters.totalMembers} patterns.`
                : `${themeClusters.clusters.length}개 묶음이 전체 ${themeClusters.totalMembers}개 패턴을 덮습니다.`}
            </p>
          </section>
        )}

        {familyNetwork.families.length > 0 && (
          <section className="doc-section">
            <h2 className="section-title">{isEnglish ? 'Where the ideas came from' : '어디에서 온 생각인가'}</h2>
            <p className="mt-1 max-w-2xl text-sm text-ink-500">
              {isEnglish
                ? `The global bodies behind the patterns, the international programs they mention, and the Korean organisations recorded as go-betweens.`
                : `패턴의 바탕이 된 국제기구, 언급된 국제 프로그램, 중간에서 이어 준 것으로 기록된 한국 기관입니다.`}
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[48rem] text-sm">
                <thead>
                  <tr className="border-b border-ink-700 text-left text-ink-500">
                    <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Global body' : '국제기구'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Tier A' : 'A등급'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Earliest' : '최초'}</th>
                    <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'International programs' : '국제 프로그램'}</th>
                    <th scope="col" className="py-2 pl-2 font-normal">{isEnglish ? 'Korean go-betweens' : '중간에서 이어 준 한국 기관'}</th>
                  </tr>
                </thead>
                <tbody>
                  {familyNetwork.families.map(f => (
                    <tr key={f.family} className="border-b border-ink-800 align-top">
                      <th scope="row" className="py-3 pr-4 text-left font-normal">
                        {f.representativeId ? (
                          <Link href={`/pattern/${f.representativeId}`} className="font-medium text-ink-100 hover:underline">
                            {familyLabel(f.family, isEnglish)}
                          </Link>
                        ) : (
                          <span className="font-medium text-ink-100">{familyLabel(f.family, isEnglish)}</span>
                        )}
                      </th>
                      <td className="px-2 py-3 text-right font-semibold text-ink-100 font-mono-num">{f.patternCount}</td>
                      <td className={`px-2 py-3 text-right font-mono-num ${f.tierA ? 'text-ink-100' : 'text-ink-600'}`}>{f.tierA}</td>
                      <td className="py-3 pl-2 text-right font-mono-num text-ink-300">{f.earliestGlobalYear ?? '—'}</td>
                      <td className="px-2 py-3 text-ink-300">
                        {f.topPrograms.length > 0
                          ? f.topPrograms.map(p => `${p.name} (${p.count})`).join(', ')
                          : '—'}
                      </td>
                      <td className="py-3 pl-2 text-ink-300">
                        {f.topIntermediaries.length > 0
                          ? f.topIntermediaries.map(i => `${i.name} (${i.count})`).join(', ')
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-500">
              {isEnglish
                ? `A pattern that comes from several bodies is counted once for each, so the columns add up to more than the total.`
                : `여러 기구에서 온 패턴은 기구마다 한 번씩 세므로, 열의 합은 전체보다 많습니다.`}
            </p>
          </section>
        )}

        <section className="doc-section" id="who-answered">
          <h2 className="section-title">{isEnglish ? 'Which Korean agencies acted' : '어느 한국 기관이 움직였나'}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            {isEnglish
              ? `${koreanResponse.withAgency} of ${koreanResponse.corpus} patterns name the Korean agency responsible. There are ${koreanResponse.canonicalAgencies} agencies in all.`
              : `${koreanResponse.corpus}건 중 ${koreanResponse.withAgency}건에 담당 한국 기관이 적혀 있습니다. 기관은 모두 ${koreanResponse.canonicalAgencies}곳입니다.`}
          </p>

          <div className="mt-6 space-y-8">
            <div>
              <StatHeading
                title={isEnglish ? 'By field' : '분야별'}
                note={isEnglish
                  ? 'Number of patterns, counted by the main agency in each.'
                  : '패턴마다 대표 기관 하나를 기준으로 센 수입니다.'}
              />
              <BarRows
                rows={koreanResponse.families.map(f => ({
                  label: agencyFamilyLabel(f.key, isEnglish),
                  value: f.patternCount,
                }))}
              />
            </div>
            <div>
              <StatHeading
                title={isEnglish ? 'Most active agencies' : '가장 많이 나온 기관'}
                note={isEnglish
                  ? 'Number of patterns, with the earliest recorded year.'
                  : '패턴 수와 가장 이른 기록 연도입니다.'}
              />
              <BarRows rows={koreanResponse.agencies.slice(0, 15).map(r => ({
                label: (isEnglish ? agencyLabel(r.agency) : r.agency) + (r.earliestKoreanYear ? `, ${r.earliestKoreanYear}` : ''),
                value: r.patternCount,
              }))} />
            </div>
          </div>
        </section>

        <details className="doc-section group">
          <summary className="cursor-pointer">
            <h2 className="section-title inline">{isEnglish ? 'More statistics' : '더 많은 통계'}</h2>
            <span className="mt-1 block text-sm text-ink-500">
              {isEnglish
                ? 'Years, topics, global bodies, routes, tags and missing information.'
                : '연도, 주제, 국제기구, 경로, 태그, 빠진 정보.'}
            </span>
          </summary>

          <div className="mt-8 space-y-12">
            <section>
              <StatHeading
                title={isEnglish ? 'Patterns by year' : '연도별 패턴'}
                note={isEnglish ? 'A pattern counts once in every year its range covers.' : '패턴은 연도 범위에 포함된 해마다 한 번씩 집계됩니다.'}
              />
              <TimelineBarChart data={timelineData} />
            </section>

            <section>
              <StatHeading
                title={isEnglish ? 'Grades by topic' : '주제별 등급'}
                note={isEnglish ? 'Number of patterns in each tier.' : '등급별 패턴 수.'}
              />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-left text-ink-500">
                      <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Topic' : '주제'}</th>
                      {['A', 'B', 'C', 'D'].map(t => (
                        <th key={t} scope="col" className="px-2 py-2 text-right font-normal">{t}</th>
                      ))}
                      <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Source-linked' : '출처 연결'}</th>
                      <th scope="col" className="py-2 pl-2 text-right font-normal">{isEnglish ? 'All' : '전체'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categoryBreakdown.map(cat => (
                      <tr key={cat.id} className="border-b border-ink-800">
                        <th scope="row" className="py-2 pr-4 text-left font-normal">
                          <Link href={`/tracker?category=${cat.id}`} className="text-link">
                            {isEnglish ? cat.labelEn : cat.labelKo}
                          </Link>
                        </th>
                        {[cat.tierA, cat.tierB, cat.tierC, cat.tierD, cat.verified].map((n, i) => (
                          <td key={i} className={`px-2 py-2 text-right font-mono-num ${n ? 'text-ink-200' : 'text-ink-600'}`}>{n}</td>
                        ))}
                        <td className="py-2 pl-2 text-right font-semibold text-ink-100 font-mono-num">{cat.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <StatHeading
                title={isEnglish ? 'Earliest global body in each topic' : '주제별 가장 이른 국제기구'}
                note={isEnglish
                  ? 'The global body with the earliest recorded year in each topic.'
                  : '주제별로 가장 먼저 기록된 글로벌 문구의 주체. 연도 근거가 판정하며, 연도 없는 패턴은 제외됩니다.'}
              />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-left text-ink-500">
                      <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Topic' : '주제'}</th>
                      <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'Global body' : '국제기구'}</th>
                      <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Earliest text' : '최초 문구'}</th>
                      <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Global text first' : '글로벌 문서가 먼저'}</th>
                      <th scope="col" className="py-2 pl-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {areaInitiators.map(row => (
                      <tr key={row.id} className="border-b border-ink-800">
                        <th scope="row" className="py-2 pr-4 text-left font-normal">
                          <Link href={`/tracker?category=${row.id}`} className="text-link">
                            {isEnglish ? row.labelEn : row.labelKo}
                          </Link>
                        </th>
                        <td className="px-2 py-2 text-ink-200">{row.initiatorFamily}</td>
                        <td className="px-2 py-2 text-right font-mono-num text-ink-300">
                          {row.firstYear ?? '—'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono-num text-ink-300">{row.globalFirst}</td>
                        <td className="py-2 pl-2 text-right font-semibold text-ink-100 font-mono-num">{row.patternCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <StatHeading
                title={isEnglish ? 'Global bodies that came first most often' : '가장 자주 앞선 국제기구'}
                note={isEnglish
                  ? 'Patterns where the recorded year of the global text is earlier.'
                  : '글로벌 문서의 기록 연도가 더 이른 패턴 수입니다.'}
              />
              <BarRows rows={initiatorRows.slice(0, 15).map(r => ({
                label: r.family + (r.firstYear ? ` (${r.firstYear})` : ''),
                value: r.globalFirst,
              }))} />
            </section>

            <section>
              <StatHeading
                title={isEnglish ? 'International programs and organisations' : '국제 프로그램과 기관'}
                note={isEnglish
                  ? 'Concrete first movers the corpus names — programs (Paris Agreement, Sendai Framework, Basel II/III…) and the bridging actors documented for tier-A patterns. Ranked by dated evidence, not volume.'
                  : '코퍼스가 명명된 구체적인 시작 주체 — 프로그램(파리 협정, 센다이 프레임워크, 바젤 II/III…)과 A등급 패턴에 문서화된 중개 행위자. 볼륨이 아니라 연도 근거로 정렬합니다.'}
              />
              {namedInitiators.programs.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[36rem] text-sm">
                    <thead>
                      <tr className="border-b border-ink-700 text-left text-ink-500">
                        <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Program' : '프로그램'}</th>
                        <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                        <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Tier A' : 'A등급'}</th>
                        <th scope="col" className="py-2 pl-2 text-right font-normal">{isEnglish ? 'Earliest text' : '최초 문구'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {namedInitiators.programs.slice(0, 12).map(row => (
                        <tr key={row.label} className="border-b border-ink-800">
                          <th scope="row" className="py-2 pr-4 text-left font-normal text-ink-200">{row.label}</th>
                          <td className="px-2 py-2 text-right font-mono-num text-ink-200">{row.patternCount}</td>
                          <td className={`px-2 py-2 text-right font-mono-num ${row.tierA ? 'text-ink-100' : 'text-ink-600'}`}>{row.tierA}</td>
                          <td className="py-2 pl-2 text-right font-mono-num text-ink-300">{row.earliestYear ?? '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {namedInitiators.intermediaries.length > 0 && (
                <p className="mt-3 text-sm text-ink-500">
                  {isEnglish
                    ? `${namedInitiators.tierAWith} of ${namedInitiators.tierAPatterns} tier-A patterns name a documented intermediary (e.g. ${namedInitiators.intermediaries.slice(0, 3).map(i => i.name).join(', ')}).`
                    : `A등급 ${namedInitiators.tierAPatterns}개 패턴 중 ${namedInitiators.tierAWith}개가 문서화된 중개 행위자를 명시합니다(예: ${namedInitiators.intermediaries.slice(0, 3).map(i => i.name).join(', ')}).`}
                </p>
              )}
            </section>

            <section>
              <StatHeading
                title={isEnglish ? 'Global bodies and topics' : '국제기구와 주제'}
                note={isEnglish
                  ? 'The six most frequent global bodies against the first five topics. Darker cells hold more patterns.'
                  : '가장 빈번한 6개 기원과 앞쪽 5개 주제. 진할수록 패턴이 많습니다.'}
              />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-ink-500">
                      <th scope="col" className="py-2 pr-4 text-left font-normal">{isEnglish ? 'Global body' : '국제기구'}</th>
                      {originCategoryFlow.categories.map(catId => {
                        const cat = ECHO_CATEGORIES.find(c => c.id === catId);
                        return (
                          <th key={catId} scope="col" className="px-2 py-2 text-center font-normal">
                            {cat ? (isEnglish ? cat.labelEn : cat.labelKo) : catId}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {originCategoryFlow.origins.map(origin => (
                      <tr key={origin} className="border-b border-ink-800">
                        <th scope="row" className="py-2 pr-4 text-left font-normal text-ink-300">{origin}</th>
                        {originCategoryFlow.categories.map(catId => {
                          const val = originCategoryFlow.matrix[origin]?.[catId] || 0;
                          const wash = (val / maxFlow) * 45;
                          return (
                            <td
                              key={catId}
                              className={`px-2 py-2 text-center font-mono-num ${val ? 'text-ink-100' : 'text-ink-600'}`}
                              style={{ backgroundColor: `color-mix(in srgb, var(--signal-primary) ${wash}%, transparent)` }}
                            >
                              {val}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <section className="min-w-0">
                <StatHeading
                  title={isEnglish ? 'Global bodies' : '국제기구'}
                  note={isEnglish
                    ? 'How often each global body family is recorded as an origin; name variants are collapsed.'
                    : '각 글로벌 기관군(계열)이 기원으로 기록된 횟수. 명칭 변형은 통합 집계됩니다.'}
                />
                <BarRows rows={originDist.slice(0, 20).map(([label, value]) => ({ label, value }))} />
                {originDist.length > 20 && (
                  <details className="mt-3 text-sm">
                    <summary className="cursor-pointer text-signal-primary">
                      {isEnglish ? `${originDist.length - 20} more origins` : `기원 ${originDist.length - 20}개 더 보기`}
                    </summary>
                    <p className="mt-2 text-ink-400">
                      {originDist.slice(20).map(([label, value]) => `${label} (${value})`).join(', ')}
                    </p>
                  </details>
                )}
              </section>
              <section className="min-w-0">
                <StatHeading
                  title={isEnglish ? 'How ideas arrive' : '생각이 들어오는 경로'}
                  note={isEnglish ? 'The routes by which global wording reaches Korean policy.' : '글로벌 문구가 한국 정책에 들어오는 경로.'}
                />
                <BarRows rows={mechanismDist.map(([label, value]) => ({ label, value }))} />
              </section>
              <section className="min-w-0">
                <StatHeading
                  title={isEnglish ? 'Kinds of global document' : '글로벌 문서의 종류'}
                  note={isEnglish ? 'The kind of international instrument behind each pattern.' : '각 패턴의 바탕이 된 국제 규범의 종류.'}
                />
                <BarRows rows={softLawTypes.map(([label, value]) => ({ label, value }))} />
              </section>
              <section className="min-w-0">
                <StatHeading
                  title={isEnglish ? 'Common tags' : '자주 쓰인 태그'}
                  note={isEnglish ? 'The ten tags attached to the most patterns.' : '가장 많은 패턴에 붙은 태그 10개.'}
                />
                <BarRows rows={networkAnalysis.slice(0, 10).map(n => ({ label: n.network, value: n.count }))} />
              </section>
            </div>

            <section>
              <StatHeading
                title={isEnglish ? 'Missing information' : '빠진 정보'}
                note={isEnglish ? 'Topics where concepts, source links or confidence values are missing.' : '매칭 개념·검증·신뢰도 값이 누락된 주제.'}
              />
              {coverageGaps.length === 0 ? (
                <p className="text-sm text-ink-500">{isEnglish ? 'No gaps recorded.' : '결함 없음.'}</p>
              ) : (
                <ul className="ruled text-sm">
                  {coverageGaps.map(gap => (
                    <li key={gap.id} className="grid gap-x-6 gap-y-0.5 py-2 sm:grid-cols-[14rem_7rem_minmax(0,1fr)]">
                      <span className="text-ink-200">{isEnglish ? gap.labelEn : gap.labelKo}</span>
                      <span className="text-ink-500 font-mono-num">{gap.count} {isEnglish ? 'patterns' : '패턴'}</span>
                      <span className="text-ink-400">{gapNotes(gap)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </details>
      </div>
    </div>
  );
}
