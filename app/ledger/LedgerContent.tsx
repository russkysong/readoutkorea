'use client';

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
import type { FirstMoverSummary } from '@/lib/first-mover';
import type { GlobalStandardsSummary } from '@/lib/global-standards';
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
  firstMover,
  standards,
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
  /** Corpus-wide first-mover lag statistics, computed server-side. */
  firstMover: FirstMoverSummary;
  /** The standing global standards, computed server-side. */
  standards: GlobalStandardsSummary;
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
      for (const m of p.influenceMechanism) counts.set(m, (counts.get(m) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [patterns]);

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
    { label: isEnglish ? 'Tier A, verified echo' : 'A등급, 검증된 패턴', value: tierACount },
    { label: isEnglish ? 'Tier B, probable echo' : 'B등급, 유력한 패턴', value: tierBCount },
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
            const { left, right, agency } = facingTitle(p);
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
          <h2 className="section-title">{isEnglish ? 'Theme clusters' : '테마 클러스터'}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            {isEnglish
              ? `The corpus partitions into ${themeClusters.clusters.length} clusters by multilingual embedding similarity — each cluster is one global-instrument-to-Korean-law mapping. Ranked by cluster size, then tier-A evidence.`
              : `코퍼스는 다국어 임베딩 유사도로 ${themeClusters.clusters.length}개 클러스터로 나뉩니다. 각 클러스터는 하나의 글로벌 기구-한국법 매핑입니다. 클러스터 크기, 그다음 A등급 근거 순으로 정렬합니다.`}
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="border-b border-ink-700 text-left text-ink-500">
                  <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Cluster (canonical instance)' : '클러스터(정격 사례)'}</th>
                  <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                  <th scope="col" className="px-2 py-2 text-right font-normal">Tier A</th>
                  <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'Top origins' : '최다 기원'}</th>
                  <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'Earliest text' : '최초 문구'}</th>
                </tr>
              </thead>
              <tbody>
                {themeClusters.clusters.map(c => (
                  <tr key={c.id} className="border-b border-ink-800 align-top">
                    <th scope="row" className="py-3 pr-4 text-left font-normal">
                      <Link href={`/pattern/${c.representativeId}`} className="text-link font-medium text-ink-100 hover:underline">
                        {c.representativeTitle}
                      </Link>
                      <span className="mt-0.5 block text-xs text-ink-500">{c.label}</span>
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
                      {c.topOrigins.map(o => `${o.family} (${o.count})`).join(', ') || '—'}
                    </td>
                    <td className="py-3 pl-2 text-right font-mono-num text-ink-300">{c.earliestGlobalYear ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-500">
            {isEnglish
              ? `${themeClusters.totalMembers} patterns, ${themeClusters.tierAPatterns} of them tier A. Cluster sizes sum to the full corpus — every pattern belongs to exactly one mapping.`
              : `${themeClusters.totalMembers}개 패턴, 그중 ${themeClusters.tierAPatterns}개가 A등급입니다. 클러스터 합은 전체 코퍼스이며, 모든 패턴은 정확히 하나의 매핑에 속합니다.`}
          </p>
        </section>

        {topEchoes.length > 0 && (
          <section>
            <StatHeading
              title={isEnglish ? 'Pattern themes (embedding clusters)' : '패턴 테마 (임베딩 클러스터)'}
              note={isEnglish
                ? 'The whole corpus partitions into these clusters — every pattern belongs to exactly one global-to-Korea mapping theme. Each row links to its representative pattern.'
                : '전체 코퍼스가 이 클러스터들로 나뉩니다. 모든 패턴은 하나의 글로벌-한국 매핑 테마에 속하며, 각 행은 정격 패턴으로 연결됩니다.'}
            />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] text-sm">
                <thead>
                  <tr className="border-b border-ink-700 text-left text-ink-500">
                    <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Theme' : '테마'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Tier A' : 'A등급'}</th>
                    <th scope="col" className="py-2 pl-2 font-normal">{isEnglish ? 'Representative' : '정격 사례'}</th>
                  </tr>
                </thead>
                <tbody>
                  {themeClusters.clusters.map(c => (
                    <tr key={c.id} className="border-b border-ink-800 align-top">
                      <td className="py-2 pr-4">
                        <span className="text-ink-200">{c.label}</span>
                        {c.topOrigins.length > 0 && (
                          <span className="mt-0.5 block text-xs text-ink-500">
                            {c.topOrigins.map(o => o.family).join(' · ')}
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
                ? `${themeClusters.clusters.length} clusters cover all ${themeClusters.totalMembers} patterns.`
                : `${themeClusters.clusters.length}개 클러스터가 전체 ${themeClusters.totalMembers}개 패턴을 덮습니다.`}
            </p>
          </section>
        )}

        {familyNetwork.families.length > 0 && (
          <section className="doc-section">
            <h2 className="section-title">{isEnglish ? 'Origin families: the network view' : '기원별 계열: 네트워크 뷰'}</h2>
            <p className="mt-1 max-w-2xl text-sm text-ink-500">
              {isEnglish
                ? `Every corpus pattern traces to a global origin family — which programs carried it, and which Korean bodies intermediated it. Ranked by pattern count, then tier-A evidence.`
                : `모든 코퍼스 패턴은 글로벌 기원 계열로 거슬러 올라갑니다. 어떤 프로그램이 옮겼고 어떤 한국 기구가 중개했는지 보여줍니다. 패턴 수, 그다음 A등급 근거 순으로 정렬합니다.`}
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[48rem] text-sm">
                <thead>
                  <tr className="border-b border-ink-700 text-left text-ink-500">
                    <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Family' : '계열'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Patterns' : '패턴'}</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">Tier A</th>
                    <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Earliest' : '최초'}</th>
                    <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'Named programs' : '명명된 프로그램'}</th>
                    <th scope="col" className="py-2 pl-2 font-normal">{isEnglish ? 'Korean intermediaries' : '한국 중개 기구'}</th>
                  </tr>
                </thead>
                <tbody>
                  {familyNetwork.families.map(f => (
                    <tr key={f.family} className="border-b border-ink-800 align-top">
                      <th scope="row" className="py-3 pr-4 text-left font-normal">
                        {f.representativeId ? (
                          <Link href={`/pattern/${f.representativeId}`} className="font-medium text-ink-100 hover:underline">
                            {familyLabel(f.family)}
                          </Link>
                        ) : (
                          <span className="font-medium text-ink-100">{familyLabel(f.family)}</span>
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
                ? `${familyNetwork.familyCount} families cover all patterns; ${familyNetwork.tierAPatterns} tier-A patterns in total. A pattern citing several origins of one family counts once.`
                : `${familyNetwork.familyCount}개 계열이 전체 패턴을 덮고, A등급 패턴은 총 ${familyNetwork.tierAPatterns}개입니다. 한 계열의 여러 기원을 인용해도 패턴은 한 번만 셉니다.`}
            </p>
          </section>
        )}

        {firstMover.medianLag != null && (
          <section className="doc-section">
            <h2 className="section-title">{isEnglish ? 'First-mover lags' : '선행 시차'}</h2>
            <p className="mt-1 max-w-2xl text-sm text-ink-500">
              {isEnglish
                ? `How long Korea takes to adopt a global policy instrument, measured from the global record's year to the Korean record's year. ${firstMover.withLag} of ${firstMover.total} patterns carry a computable pair; ${firstMover.medianLag} years is the median lag.`
                : `한국이 글로벌 정책 수단을 수용하는 데 걸리는 시간입니다. 글로벌 기록 연도부터 한국 기록 연도까지 측정했으며, ${firstMover.total}개 중 ${firstMover.withLag}개가 계산 가능한 쌍이고 중위 시차는 ${firstMover.medianLag}년입니다.`}
            </p>

            <div className="ruled mt-6">
              <div className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <span className="text-ink-500">{isEnglish ? 'Median lag' : '중위 시차'}</span>
                <span className="font-mono-num text-ink-100">
                  {firstMover.medianLag} {isEnglish ? 'years' : '년'}
                </span>
              </div>
              <div className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <span className="text-ink-500">{isEnglish ? 'Korea-led' : '한국 선행'}</span>
                <span className="font-mono-num text-ink-100">
                  {firstMover.koreaLeads} · {isEnglish ? 'same-year' : '동일 연도'}{' '}
                  {firstMover.sameYear} · {isEnglish ? 'lagged' : '시차'} {firstMover.lagged}
                </span>
              </div>
              <div className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <span className="text-ink-500">{isEnglish ? 'Lag distribution' : '시차 분포'}</span>
                <span className="min-w-0 text-ink-200 break-words">
                  {firstMover.buckets.map(b =>
                    `${b.key}${b.key === '<=0' ? (isEnglish ? 'y' : '년') : (isEnglish ? 'y' : '년')}: ${b.count}`,
                  ).join(' · ')}
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-ink-100">{isEnglish ? 'Fastest adoptions' : '가장 빠른 수용'}</h3>
                <ul className="mt-2 space-y-1.5">
                  {firstMover.fastest.map(o => (
                    <li key={o.id} className="text-sm">
                      <Link href={`/pattern/${o.id}`} className="font-medium text-ink-100 hover:underline">
                        {o.title}
                      </Link>{' '}
                      <span className="text-ink-500 font-mono-num">
                        {o.lagYears <= 0
                          ? `${isEnglish ? 'Korea led by' : '한국이'} ${Math.abs(o.lagYears)}${isEnglish ? 'y' : '년 선행'}`
                          : `${isEnglish ? 'same year' : '동일 연도'}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink-100">{isEnglish ? 'Longest lags' : '가장 긴 시차'}</h3>
                <ul className="mt-2 space-y-1.5">
                  {firstMover.slowest.map(o => (
                    <li key={o.id} className="text-sm">
                      <Link href={`/pattern/${o.id}`} className="font-medium text-ink-100 hover:underline">
                        {o.title}
                      </Link>{' '}
                      <span className="text-ink-500 font-mono-num">
                        {o.lagYears} {isEnglish ? 'y' : '년'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink-500">
              {isEnglish
                ? `Lag = Korean record year minus global record year. Negative means Korea's record predates the global one — usually localisation of an already-running programme. Patterns without a dated pair in either record are excluded.`
                : `시차 = 한국 기록 연도 − 글로벌 기록 연도. 음수는 한국 기록이 글로벌 기록보다 빠르다는 뜻입니다(주로 이미 운영 중인 프로그램의 현지화). 양측 기록에 연도가 없는 패턴은 제외됩니다.`}
            </p>
          </section>
        )}

        <section className="doc-section">
          <h2 className="section-title">{isEnglish ? 'Standing global standards' : '상설 글로벌 표준'}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            {isEnglish
              ? `Every standing global standard in the corpus, grouped by how Korea responded: ${standards.koreaLed.length} cases where the Korean record predates the standard, ${standards.sameYear.length} adopted in the same year, and ${standards.longWaits.length} long waits of 50+ years. Each row shows the Korean law that adopted the standard and, where recorded, the agency and mechanism.`
              : `코퍼스 전체의 상설 글로벌 표준을 한국이 어떻게 대응했는지로 묶었습니다: 한국 기록이 표준보다 빠른 ${standards.koreaLed.length}건, 같은 해에 채택한 ${standards.sameYear.length}건, 50년 이상의 긴 기다림 ${standards.longWaits.length}건. 각 행에 표준을 채택한 한국 법과, 기록된 경우 담당 기관과 메커니즘을 표시합니다.`}
          </p>

          <div className="mt-6 space-y-8">
            {([
              {
                key: 'koreaLed' as const,
                en: 'Korea set the standard first',
                ko: '한국이 먼저 기준을 만들었다',
                noteEn: 'The Korean record predates the global standard — localisation of an already-running programme.',
                noteKo: '한국 기록이 글로벌 표준보다 앞섭니다 — 이미 운영 중인 프로그램의 현지화.',
              },
              {
                key: 'longWaits' as const,
                en: 'The long waits',
                ko: '긴 기다림',
                noteEn: 'Standards 50+ years in the making before Korean law caught up.',
                noteKo: '한국 법이 따라잡기까지 50년 이상 걸린 표준들입니다.',
              },
              {
                key: 'sameYear' as const,
                en: 'Adopted in the same year',
                ko: '같은 해에 바로 채택',
                noteEn: 'The sharpest echoes — Korea adopted the standard in the very year it took effect.',
                noteKo: '가장 예리한 공명 — 표준이 시행된 해에 한국이 바로 채택했습니다.',
              },
            ] as const).map((group) => {
              const rows = standards[group.key];
              if (rows.length === 0) return null;
              return (
                <section key={group.key}>
                  <StatHeading title={isEnglish ? group.en : group.ko} note={isEnglish ? group.noteEn : group.noteKo} />
                  <ul className="mt-4 divide-y divide-ink-100 rounded-lg border border-ink-100">
                    {rows.map((o) => (
                      <li key={o.id} className="px-4 py-3">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <Link href={`/pattern/${o.id}`} className="text-link text-sm font-medium">
                            {o.title}
                          </Link>
                          <span className="text-xs tabular-nums text-ink-500">
                            {o.lagYears < 0
                              ? isEnglish
                                ? `${-o.lagYears}y Korea first`
                                : `한국 ${-o.lagYears}년 선행`
                              : isEnglish
                                ? `${o.lagYears}y lag`
                                : `${o.lagYears}년 시차`}
                          </span>
                          {o.koreanLaw && (
                            <span className="text-xs text-ink-600">
                              {isEnglish ? 'law' : '법령'}: {o.koreanLaw}
                            </span>
                          )}
                        </div>
                        {o.narrative && (
                          <p className="mt-1 text-xs text-ink-500">{o.narrative}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </section>

        <section className="doc-section" id="who-answered">
          <h2 className="section-title">{isEnglish ? 'Who answered' : '누가 대응했나'}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            {isEnglish
              ? `The global side has origin families and named initiators; this is the Korean half of the same ledger. ${koreanResponse.withAgency} of ${koreanResponse.corpus} patterns name the agency that answered the standard — ${koreanResponse.canonicalAgencies} canonical agencies across ${koreanResponse.families.length} families (the corpus carries ${koreanResponse.rawLabels} raw label strings, so parenthetical variants are collapsed to one institution). ${koreanResponse.tierAWithAgency} of ${koreanResponse.tierATotal} tier-A patterns name a Korean responder.`
              : `글로벌 쪽에 기원 계열과 명명된 시작 주체가 있다면, 이것은 같은 장부의 한국 쪽 절반입니다. 패턴 ${koreanResponse.corpus}건 중 ${koreanResponse.withAgency}건이 표준에 대응한 기관을 기록했고 — 정규화된 기관 ${koreanResponse.canonicalAgencies}개가 ${koreanResponse.families.length}개 계열로 묶입니다(코퍼스는 원시 라벨 ${koreanResponse.rawLabels}종을 가지므로 괄호 변형은 한 기관으로 합칩니다). A등급 ${koreanResponse.tierATotal}건 중 ${koreanResponse.tierAWithAgency}건이 한국 대응 기관을 명시합니다.`}
          </p>

          <div className="mt-6 space-y-8">
            <div>
              <StatHeading
                title={isEnglish ? 'Agencies by family' : '계열별 기관 대응량'}
                note={isEnglish
                  ? 'Patterns answered, grouped by the ministry family of the lead agency. One lead agency per pattern, so the rows partition the corpus.'
                  : 'Lead agency의 부처 계열별로 묶은 대응 패턴 수. 패턴마다 대표 기관 하나가 있어 행이 코퍼스를 그대로 분할합니다.'}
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
                title={isEnglish ? 'Most frequent responders' : '가장 자주 대응한 기관'}
                note={isEnglish
                  ? 'Patterns answered by agency, count descending; ties break on the earliest dated Korean response. Korea-first = the Korean record predates the global text.'
                  : '기관별 대응 패턴 수 내림차순, 동률은 가장 이른 한국 응답 연도 기준. 한국 우선 = 한국 기록이 글로벌 문구보다 빠릅니다.'}
              />
              <BarRows rows={koreanResponse.agencies.slice(0, 15).map(r => ({
                label: r.agency + (r.earliestKoreanYear ? ` (${r.earliestKoreanYear})` : ''),
                value: r.patternCount,
              }))} />
              {koreanResponse.agencies.some(r => r.koreaFirst > 0) && (
                <p className="mt-3 text-sm text-ink-500">
                  {isEnglish
                    ? `${koreanResponse.agencies.reduce((s, r) => s + r.koreaFirst, 0)} patterns carry Korea-first evidence: the responding agency acted before the global text was dated.`
                    : `${koreanResponse.agencies.reduce((s, r) => s + r.koreaFirst, 0)}개 패턴은 한국 우선 증거: 대응 기관이 글로벌 문구 기록 전에 움직였습니다.`}
                </p>
              )}
            </div>
          </div>
        </section>

        <details className="doc-section group">
          <summary className="cursor-pointer">
            <h2 className="section-title inline">{isEnglish ? 'Corpus statistics' : '코퍼스 통계'}</h2>
            <span className="mt-1 block text-sm text-ink-500">
              {isEnglish
                ? 'Years, policy areas, origins, mechanisms, tags and gaps.'
                : '연도, 정책 분야, 기원, 메커니즘, 태그, 결함.'}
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
                title={isEnglish ? 'Evidence tier by policy area' : '정책 분야별 증거 등급'}
                note={isEnglish ? 'Number of patterns in each tier.' : '등급별 패턴 수.'}
              />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[32rem] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-left text-ink-500">
                      <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Policy area' : '정책 분야'}</th>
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
                title={isEnglish ? 'Who initiated each area' : '정책 분야별 최초 주체'}
                note={isEnglish
                  ? 'For each policy area, the global body whose earliest dated text leads the field. Dated evidence decides; undated patterns are excluded.'
                  : '정책 분야별로 가장 먼저 기록된 글로벌 문구의 주체. 연도 근거가 판정하며, 연도 없는 패턴은 제외됩니다.'}
              />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-left text-ink-500">
                      <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Policy area' : '정책 분야'}</th>
                      <th scope="col" className="px-2 py-2 font-normal">{isEnglish ? 'First mover' : '최초 주체'}</th>
                      <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Earliest text' : '최초 문구'}</th>
                      <th scope="col" className="px-2 py-2 text-right font-normal">{isEnglish ? 'Global-first' : '글로벌 선행'}</th>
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
                title={isEnglish ? 'Origin bodies ranked by dated evidence' : '연도 근거로 정렬한 기원 주체'}
                note={isEnglish
                  ? 'Global-first count desc, then earliest recorded year. Answers "who tried and initiated this" from dated records, not volume alone.'
                  : '글로벌 선행 횟수 내림차순, 그다음 최초 기록 연도. 볼륨이 아니라 연도 근거로 누가 먼저 이 패턴을 시작했는지 보여줍니다.'}
              />
              <BarRows rows={initiatorRows.slice(0, 15).map(r => ({
                label: r.family + (r.firstYear ? ` (${r.firstYear})` : ''),
                value: r.globalFirst,
              }))} />
              {initiatorRows.some(r => r.koreaFirst > 0) && (
                <p className="mt-3 text-sm text-ink-500">
                  {isEnglish
                    ? `${initiatorRows.reduce((s, r) => s + r.koreaFirst, 0)} patterns carry Korea-first evidence: the Korean text is dated before the global one.`
                    : `${initiatorRows.reduce((s, r) => s + r.koreaFirst, 0)}개 패턴은 한국 우선 증거: 한국 문구가 글로벌 문구보다 먼저 기록되었습니다.`}
                </p>
              )}
            </section>

            <section>
              <StatHeading
                title={isEnglish ? 'Named initiators: programs and actors' : '명명된 시작 주체: 프로그램과 행위자'}
                note={isEnglish
                  ? 'Concrete first movers the corpus names — programs (Paris Agreement, Sendai Framework, Basel II/III…) and the bridging actors documented for tier-A patterns. Ranked by dated evidence, not volume.'
                  : '코퍼스가 명명된 구체적인 시작 주체 — 프로그램(파리 협정, 센다이 프레임워크, 바젤 II/III…)과 A등급 패턴에 문서화된 중개 행위자. 볼륨이 아니라 연도 근거로 정렬합니다.'}
              />
              {namedInitiators.programs.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[36rem] text-sm">
                    <thead>
                      <tr className="border-b border-ink-700 text-left text-ink-500">
                        <th scope="col" className="py-2 pr-4 font-normal">{isEnglish ? 'Program / instrument' : '프로그램 / 기구'}</th>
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
                title={isEnglish ? 'Origins and policy areas' : '기원과 정책 분야'}
                note={isEnglish
                  ? 'The six most frequent origins against the first five policy areas. Darker cells hold more patterns.'
                  : '가장 빈번한 6개 기원과 앞쪽 5개 정책 분야. 진할수록 패턴이 많습니다.'}
              />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-ink-500">
                      <th scope="col" className="py-2 pr-4 text-left font-normal">{isEnglish ? 'Origin' : '기원'}</th>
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
                  title={isEnglish ? 'Origins' : '기원'}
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
                  title={isEnglish ? 'Influence mechanisms' : '영향 메커니즘'}
                  note={isEnglish ? 'The routes by which global wording reaches Korean policy.' : '글로벌 문구가 한국 정책에 들어오는 경로.'}
                />
                <BarRows rows={mechanismDist.map(([label, value]) => ({ label, value }))} />
              </section>
              <section className="min-w-0">
                <StatHeading
                  title={isEnglish ? 'Instrument types' : '규범 유형'}
                  note={isEnglish ? 'The kind of international instrument behind each pattern.' : '각 패턴의 바탕이 된 국제 규범의 종류.'}
                />
                <BarRows rows={softLawTypes.map(([label, value]) => ({ label, value }))} />
              </section>
              <section className="min-w-0">
                <StatHeading
                  title={isEnglish ? 'Agenda tags' : '의제 태그'}
                  note={isEnglish ? 'The ten tags attached to the most patterns.' : '가장 많은 패턴에 붙은 태그 10개.'}
                />
                <BarRows rows={networkAnalysis.slice(0, 10).map(n => ({ label: n.network, value: n.count }))} />
              </section>
            </div>

            <section>
              <StatHeading
                title={isEnglish ? 'Coverage gaps' : '커버리지 결함'}
                note={isEnglish ? 'Policy areas where concepts, source links or confidence values are missing.' : '매칭 개념·검증·신뢰도 값이 누락된 정책 분야.'}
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
