'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { useLocale } from '@/lib/locale-context';
import { Apparatus, gapLabel, Spread, TextStatusLabel } from '@/components/Facing';
import EpistemicBanner from '@/components/EpistemicBanner';
import { highlightPaired } from '@/lib/highlight-paired';
import { matrixKoreaRows } from '@/lib/matrix-korea-proof';
import { EVIDENCE_LABELS, type ConfidenceTier } from '@/lib/confidence-tier';
import { NAV, OTHER_PAGES } from '@/lib/navigation';
import { researchFacts, type ResearchFacts } from '@/lib/research-facts';
import type { FacingRecord, HomeData } from '@/lib/home-data';

/* ── How-it-works steps ────────────────────────────────────── */
const steps = [
  {
    titleEn: 'Identify the global text',
    titleKo: '글로벌 의제를 고정',
    descEn: 'Each entry starts from a specific passage in a UN, EU, BIS or OECD document.',
    descKo: 'UN·EU·BIS·OECD 문서의 특정 문장에서 출발합니다.',
  },
  {
    titleEn: 'Find the Korean counterpart',
    titleKo: '한국의 패턴을 탐색',
    descEn: 'We look for the Korean law, bill or agency practice that uses the same concept or wording.',
    descKo: '그것을 반영하는 한국의 법·법안·기관 관행을 찾습니다.',
  },
  {
    titleEn: 'Cite the primary sources',
    titleKo: '1차 출처 인용',
    descEn: 'Matching language is marked in both texts, and both documents are linked.',
    descKo: '일치하는 표현을 강조하고 모든 주장을 1차 출처에 연결합니다.',
  },
];

/* ── The Kelly chain: 10 governance networks condensed to 5 moves ───────── */
const chain = [
  {
    titleEn: 'An idea starts',
    titleKo: '생각이 시작된다',
    descEn: 'Campaign groups and researchers propose an idea and gather evidence for it.',
    descKo: '시민단체와 연구자가 생각을 제안하고 근거를 모읍니다.',
  },
  {
    titleEn: 'It becomes a standard',
    titleKo: '표준이 된다',
    descEn: 'Global bodies write it into guidelines and shared standards.',
    descKo: '국제기구가 이를 지침과 공통 표준으로 씁니다.',
  },
  {
    titleEn: 'Experts explain it',
    titleKo: '전문가가 풀이한다',
    descEn: 'Expert committees decide what it means and train officials.',
    descKo: '전문가 위원회가 뜻을 정하고 공무원을 교육합니다.',
  },
  {
    titleEn: 'It enters Korean law',
    titleKo: '한국 법에 들어온다',
    descEn: 'It becomes part of Korean laws and agency rules, and progress is then scored.',
    descKo: '한국 법령과 기관 규칙의 일부가 되고, 이행 정도를 평가받습니다.',
  },
  {
    titleEn: 'It stays',
    titleKo: '자리를 잡는다',
    descEn: 'Courts, treaty committees and funding conditions keep it in place.',
    descKo: '법원, 조약 위원회, 자금 조건이 이를 유지합니다.',
  },
];

/* ── Common ways an idea arrives, in plain words ──── */
const mechanisms = [
  {
    termEn: 'Rules that are not binding',
    termKo: '구속력 없는 규칙',
    defEn: 'Guidelines that no one is forced to follow, but most end up following (soft law).',
    defKo: '꼭 따라야 하는 것은 아니지만 대부분 따르게 되는 지침 (연성법).',
  },
  {
    termEn: 'Expert networks',
    termKo: '전문가 네트워크',
    defEn: 'Specialists, such as central bankers and regulators, who share methods across borders.',
    defKo: '중앙은행가나 규제 담당자처럼 국경을 넘어 방법을 나누는 전문가들.',
  },
  {
    termEn: 'Copying other countries',
    termKo: '다른 나라 따라 하기',
    defEn: 'Adopting what similar countries and global bodies already use.',
    defKo: '비슷한 나라와 국제기구가 이미 쓰는 것을 받아들임.',
  },
  {
    termEn: 'Pressure through standards',
    termKo: '표준을 통한 압력',
    defEn: 'Voluntary standards that become audit and reporting requirements in practice.',
    defKo: '자율 표준이 실제로는 감사와 보고 의무가 됨.',
  },
  {
    termEn: 'Learning from other countries',
    termKo: '다른 나라에서 배우기',
    defEn: 'Studying a policy that worked elsewhere and bringing it home.',
    defKo: '다른 나라에서 효과가 있던 정책을 살펴보고 들여옴.',
  },
  {
    termEn: 'Courts citing foreign rulings',
    termKo: '외국 판결 인용',
    defEn: 'Korean courts referring to international rulings in their own decisions.',
    defKo: '한국 법원이 판결에서 국제 판결을 참고함.',
  },
];

const LIKELIHOOD: Record<string, string> = { 'very high': 'Very likely', high: 'Likely', medium: 'Possible' };

function Maker({ by, year, ko }: { by: string; year?: number; ko?: boolean }) {
  return <p lang={ko ? 'ko' : undefined} className="text-sm text-ink-500">{[by, year].filter(Boolean).join(', ')}</p>;
}

function Grade({ tier, gap, isEnglish }: { tier: ConfidenceTier; gap: number | null; isEnglish: boolean }) {
  return (
    <>
      <span className="text-[1.0625rem] font-semibold leading-[1.625rem] text-ink-100">
        <span className="lg:hidden">{isEnglish ? 'Tier ' : ''}</span>{tier}
      </span>
      <span>{gapLabel(gap, isEnglish)}</span>
    </>
  );
}

function RecordPair({ record: r, isEnglish }: { record: FacingRecord; isEnglish: boolean }) {
  return (
    <article>
      <Spread
        sides="named"
        className="pt-10 pb-3 lg:pb-5"
        left={
          <>
            <h3 className="facing-head">
              <Link href={`/pattern/${r.id}`} className="decoration-1 underline-offset-4 hover:text-signal-primary hover:underline">
                {r.left.title}
              </Link>
            </h3>
            <Maker by={r.left.by} year={r.left.year} />
            <p className="facing-text mt-2.5">{highlightPaired(r.left.text, r.concepts, 'global', 'mark-global')}</p>
            <Apparatus concepts={r.concepts} className="mt-3" />
          </>
        }
        centre={<Grade tier={r.tier} gap={r.gap} isEnglish={isEnglish} />}
        right={
          <>
            <p lang="ko" className="facing-head">{r.right.title}</p>
            <Maker by={r.right.by} year={r.right.year} ko />
            <p lang="ko" className="facing-text mt-2.5">{highlightPaired(r.right.text, r.concepts, 'korean', 'mark-korean')}</p>
          </>
        }
      />
    </article>
  );
}

function PartHead({ children, ko }: { children: string; ko?: boolean }) {
  return <h2 lang={ko ? 'ko' : undefined} className="facing-head pt-4 lg:text-[1.5rem]">{children}</h2>;
}

/** The measured facts shown in the "solid facts" teaser — derived from researchFacts(). */
function factRows(facts: ResearchFacts, bothChecked: number, isEnglish: boolean) {
  const initLabel = isEnglish ? 'Tier A patterns that name who was involved' : '관련 주체가 적힌 A등급 패턴';
  const initValue = isEnglish ? `${facts.tierAWithInitiator} of ${facts.tierAPatterns}` : `${facts.tierAPatterns}건 중 ${facts.tierAWithInitiator}건`;
  const clusterLabel = isEnglish ? 'Groups of similar patterns' : '비슷한 패턴 묶음';
  const clusterValue = `${facts.clusters}`;
  const checkedLabel = isEnglish ? 'Patterns with both sources checked' : '양쪽 출처 확인된 패턴';
  return [
    { n: '1', label: initLabel, value: initValue },
    { n: '2', label: clusterLabel, value: clusterValue },
    { n: '3', label: checkedLabel, value: isEnglish ? `${bothChecked} of ${facts.total}` : `${facts.total}건 중 ${bothChecked}건` },
  ];
}

export function HomeContent({ data }: { data: HomeData }) {
  useEffect(() => {
    // Play the silent walkthrough only while it is visible and motion is welcome.
    const preview = document.querySelector<HTMLVideoElement>('video[data-workflow-preview]');
    if (preview) {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let visible = false;
      const update = () => {
        if (visible && !motion.matches && !document.hidden) preview.play().catch(() => {});
        else preview.pause();
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      }, { threshold: 0.25 });
      observer.observe(preview);
      motion.addEventListener('change', update);
      document.addEventListener('visibilitychange', update);
      return () => {
        observer.disconnect();
        motion.removeEventListener('change', update);
        document.removeEventListener('visibilitychange', update);
        preview.pause();
      };
    }
  }, []);

  const { isEnglish } = useLocale();
  const [latestChange, setLatestChange] = useState<{ date: string; title: string } | null>(null);
  const facts: ResearchFacts = useMemo(() => researchFacts(), []);

  useEffect(() => {
    fetch('/changelog.json')
      .then((r) => r.json())
      .then((d: { date: string; title: string }[]) => {
        if (Array.isArray(d) && d[0]) setLatestChange({ date: d[0].date, title: d[0].title });
      })
      .catch(() => setLatestChange(null));
  }, []);

  const { opening } = data;
  const lead = data.forecasts.slice(0, 3);
  const restForecasts = data.forecasts.slice(3);
  const figures = [
    { en: 'Both sources checked', ko: '양쪽 출처 확인', value: data.bothChecked },
    { en: 'Global bodies', ko: '글로벌 기관', value: data.origins },
    { en: 'Korean agencies', ko: '한국 기관', value: data.agencies },
    { en: 'Forecasts, our estimates', ko: '예측(자체 추정)', value: data.forecastTotal },
  ];

  return (
    <div>
      {/* ═══════ TITLE PAGES ═══════ */}
      <Spread
        className="title-pages pt-10 pb-12 lg:pt-16 lg:pb-16"
        left={
          <>
            <h1 className="facing-title">How global policy language enters Korean law</h1>
            <p className="mt-6 max-w-[31rem] text-[1.125rem] leading-[1.62] text-ink-400 lg:text-[1.1875rem]">
              readoutkorea records where the wording and concepts of UN, EU, BIS and OECD documents reappear in Korean
              statutes, agency rules and national plans. Each entry sets the two sides next to each other, grades the
              evidence, and links the primary sources.
            </p>
            <p className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[1.125rem] font-semibold">
              <Link href="/tracker" className="border-b border-ink-100 pb-1 hover:border-signal-primary hover:text-signal-primary">
                {isEnglish ? `All ${data.total} patterns` : `전체 패턴 ${data.total}건`}
              </Link>
              <Link href="/forecast" className="border-b border-ink-100 pb-1 hover:border-signal-primary hover:text-signal-primary">
                {isEnglish ? 'What Korea may adopt next' : '한국이 다음에 받아들일 수 있는 것'}
              </Link>
            </p>
          </>
        }
        right={
          <div lang="ko" className="max-lg:pb-2 max-lg:pt-1">
            <p className="facing-title" role="presentation">글로벌 정책 언어는 어떻게 한국 법이 되는가</p>
            <p className="mt-6 max-w-[31rem] text-[1.0625rem] leading-[1.85] text-ink-400">
              readoutkorea는 UN·EU·BIS·OECD 문서의 표현과 개념이 한국 법령·기관 규칙·국가계획에 다시 나타나는 사례를 기록합니다.
              각 항목은 두 쪽을 나란히 놓고 증거 등급을 매기며 1차 출처를 연결합니다.
            </p>
          </div>
        }
      />

      {/* ═══════ THE RECORD, FACING ═══════ */}
      <section aria-label={isEnglish ? 'Examples from the record' : '기록 예시'}>
        <Spread
          rule
          className="max-lg:!hidden"
          left={<p className="pt-4">{isEnglish ? 'Global side' : '글로벌'}</p>}
          centre={<span className="pt-[1.125rem]">{isEnglish ? 'Tier, gap' : '등급, 시차'}</span>}
          right={<p className="pt-4">{isEnglish ? 'Korean side' : '한국'}</p>}
        />

        <article>
          <Spread
            sides="named"
            className="pt-8 pb-4 lg:pt-9 lg:pb-8"
            left={
              <>
                <h3 className="facing-head">
                  <Link href={`/pattern/${opening.id}`} className="decoration-1 underline-offset-4 hover:text-signal-primary hover:underline">
                    {opening.left.title}
                  </Link>
                </h3>
                <Maker by={opening.left.by} year={opening.left.year} />
                <TextStatusLabel status="quotation" isEnglish={isEnglish} className="mt-3" />
                <blockquote className="mt-1">
                  <p className="facing-text facing-text-lg">
                    <span className="block text-ink-500">{opening.left.head}</span>
                    {opening.left.text}
                  </p>
                </blockquote>
              </>
            }
            centre={<Grade tier={opening.tier} gap={opening.gap} isEnglish={isEnglish} />}
            right={
              <>
                <p lang="ko" className="facing-head">{opening.right.title}</p>
                <Maker by={opening.right.by} year={opening.right.year} ko />
                <TextStatusLabel status="quotation" isEnglish={isEnglish} className="mt-3" />
                <blockquote className="mt-1">
                  <p lang="ko" className="facing-text facing-text-lg">
                    <span className="block text-ink-500">{opening.right.head}</span>
                    {opening.right.text}
                  </p>
                </blockquote>
              </>
            }
          />
        </article>

        {/* The remaining records give both sides in our own words, so the label heads the whole run. */}
        <Spread
          className="pt-10 lg:pt-12 max-lg:[&>.leaf-r]:hidden"
          left={
            <p data-text-status="summary" className="border-t border-ink-800 pt-3 text-sm italic text-ink-500">
              {isEnglish ? 'From here both sides are readoutkorea summaries, not quotations.' : '아래 양쪽은 모두 readoutkorea 요약이며 원문 인용이 아닙니다.'}
            </p>
          }
          right={
            <p lang="ko" data-text-status="summary" className="border-t border-ink-800 pt-3 text-sm text-ink-500">
              아래 글은 readoutkorea가 쓴 요약입니다. 원문은 각 항목에서 열 수 있습니다.
            </p>
          }
        />
        {data.records.map((r) => <RecordPair key={r.id} record={r} isEnglish={isEnglish} />)}
        <Spread
          sides="loose"
          className="pt-8 pb-16 lg:pt-10 lg:pb-24"
          left={<EpistemicBanner />}
          right={
            <p>
              <Link href="/ledger" className="text-link">
                {isEnglish ? `The ${data.tiers.A} best-supported patterns` : `근거가 가장 강한 ${data.tiers.A}건`}
              </Link>
            </p>
          }
        />
      </section>

      {/* ═══════ FORECAST ═══════ */}
      <section id="forecast" className="scroll-mt-20" aria-labelledby="forecast-title">
        <Spread
          rule
          sides="loose"
          className="pb-2"
          left={
            <>
              <h2 id="forecast-title" className="facing-title pt-6 !text-[2rem] lg:!text-[2.625rem]">
                {isEnglish ? 'What Korea may adopt next' : '한국이 다음에 받아들일 수 있는 것'}
              </h2>
            </>
          }
          centre={<span className="pt-2 font-semibold text-signal-primary lg:pt-[2.35rem]">{isEnglish ? 'Estimates' : '추정'}</span>}
          right={
            <p className="max-w-[30rem] text-ink-400 lg:pt-[2.1rem]">
              {isEnglish
                ? 'These are our judgement, not recorded cases. Each one lists its reasons and the signs to watch for.'
                : '기록된 사례가 아니라 저희의 판단입니다. 항목마다 이유와 지켜볼 신호를 적었습니다.'}
            </p>
          }
        />
        <Spread
          className="max-lg:!hidden"
          left={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500 mt-6">{isEnglish ? 'Global rule today' : '현재 글로벌 규범'}</p>}
          right={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500 mt-6">{isEnglish ? 'Korean law today, as we read it' : '현재 한국 법(저희 해석)'}</p>}
        />
        {lead.map((f) => (
          <Spread
            key={f.id}
            sides="named"
            className="pt-8 pb-2 lg:pb-4"
            left={
              <>
                <h3 className="facing-head">
                  <Link href={`/forecast#${f.id}`} className="decoration-1 underline-offset-4 hover:text-signal-primary hover:underline">{f.title}</Link>
                </h3>
                <p className="mt-2">{f.globalRule}</p>
              </>
            }
            centre={
              <>
                <span className="font-semibold leading-[1.625rem] text-ink-100">{f.window}</span>
                <span>{LIKELIHOOD[f.likelihood]}</span>
              </>
            }
            right={
              <>
                <p className="lg:pt-[2.125rem]">{f.koreaNow}</p>
                {f.signal && (
                  <p className="mt-2 text-sm text-ink-500">
                    {isEnglish ? 'Watch for: ' : '지켜볼 신호: '}{f.signal}
                  </p>
                )}
              </>
            }
          />
        ))}
        <Spread
          sides="loose"
          className="pt-8 pb-16 lg:pb-24"
          left={
            restForecasts.length > 0 && (
              <p>
                <span className="text-ink-500">{isEnglish ? 'Also: ' : '그 밖에: '}</span>
                {restForecasts.map((f, i) => (
                  <span key={f.id}>
                    <Link href={`/forecast#${f.id}`} className="text-link">{f.title}</Link>
                    {i < restForecasts.length - 1 ? '; ' : ''}
                  </span>
                ))}
              </p>
            )
          }
          right={
            <p>
              <Link href="/forecast" className="text-link">
                {isEnglish ? 'All forecasts, with reasons and sources' : '모든 예측, 이유와 출처'}
              </Link>
            </p>
          }
        />
      </section>

      {/* ═══════ CONTENTS ═══════ */}
      <section aria-labelledby="contents-title">
        <Spread
          rule
          sides="loose"
          className="pb-16 lg:pb-24"
          left={
            <>
              <h2 id="contents-title" className="facing-head pt-4 lg:text-[1.5rem]">{isEnglish ? 'Browse by topic' : '주제별로 보기'}</h2>
              <ul className="mt-4">
                {data.areas.map((a) => (
                  <li key={a.id}>
                    <Link href={`/tracker?category=${a.id}`} className="group flex min-h-[2.25rem] items-baseline gap-2 hover:text-signal-primary">
                      <span>{isEnglish ? a.label : a.labelKo}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          }
          right={
            <>
              <PartHead>{isEnglish ? 'How strong the evidence is' : '증거의 강도'}</PartHead>
              <dl className="mt-4 space-y-2.5">
                {(['A', 'B', 'C', 'D'] as const).map((t) => (
                  <div key={t} className="grid grid-cols-[1.5rem_minmax(0,1fr)_auto] gap-x-2">
                    <dt className="font-semibold">{t}</dt>
                    <dd className="text-ink-400">{(isEnglish ? EVIDENCE_LABELS.tier[t].en : EVIDENCE_LABELS.tier[t].ko).split(' — ')[0]}</dd>
                    <dd className="font-mono-num">{data.tiers[t]}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4">
                <Link href="/methodology" className="text-link">{isEnglish ? 'How we grade' : '등급 기준'}</Link>
              </p>
              <dl className="mt-8 border-t border-ink-800 pt-4">
                {figures.map((f) => (
                  <div key={f.en} className="flex items-baseline justify-between gap-4 py-1">
                    <dt className="text-ink-400">{isEnglish ? f.en : f.ko}</dt>
                    <dd className="font-mono-num">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t border-ink-800 pt-4 text-ink-400">
                {isEnglish
                  ? `The global text has the earlier year in ${data.gaps.globalFirst} of ${data.gaps.total} dated patterns. `
                  : `연도가 있는 ${data.gaps.total}건 중 ${data.gaps.globalFirst}건에서 글로벌 문서가 앞섭니다. `}
                <Link href="/tracker?view=timeline" className="text-link whitespace-nowrap">{isEnglish ? 'See the timeline' : '타임라인 보기'}</Link>
              </p>
              {latestChange && (
                <p className="mt-4 text-sm text-ink-500">
                  {isEnglish ? 'Last update: ' : '최근 변경: '}
                  <Link href="/changelog" className="text-link">{latestChange.title}</Link>
                  {`, ${latestChange.date}`}
                </p>
              )}
            </>
          }
        />
      </section>

      {/* ═══════ HOW IT HAPPENS, HOW IT IS CHECKED ═══════ */}
      <section id="why" className="scroll-mt-20">
        <Spread
          rule
          sides="loose"
          className="pb-14 lg:pb-20"
          left={
            <>
              <PartHead>{isEnglish ? 'How a global idea reaches Korean law' : '글로벌 생각이 한국 법에 들어오는 과정'}</PartHead>
              <p className="mt-3 text-ink-400">
                {isEnglish
                  ? 'Guidelines from the UN, OECD, BIS and EU reach Korean law through experts and government agencies, sometimes with much of the wording unchanged. It often happens in five steps.'
                  : 'UN·OECD·BIS·EU의 지침은 전문가와 정부 기관을 거쳐 한국 법에 들어오며, 표현이 거의 그대로 남기도 합니다. 흔히 다섯 단계를 거칩니다.'}
              </p>
              <ol className="mt-5 space-y-3">
                {chain.map((s, i) => (
                  <li key={s.titleEn} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2">
                    <span className="font-mono-num text-ink-500">{i + 1}</span>
                    <p>
                      <b className="font-semibold">{isEnglish ? s.titleEn : s.titleKo}.</b>{' '}
                      <span className="text-ink-400">{isEnglish ? s.descEn : s.descKo}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </>
          }
          right={
            <>
              <PartHead>{isEnglish ? 'Common ways it happens' : '흔한 경로'}</PartHead>
              <dl className="mt-3 space-y-3">
                {mechanisms.map((m) => (
                  <div key={m.termEn}>
                    <dt className="inline font-semibold">
                      {isEnglish ? m.termEn : m.termKo}
                    </dt>
                    <dd className="text-ink-400">{isEnglish ? m.defEn : m.defKo}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5">
                <Link href="/lexicon" className="text-link">{isEnglish ? 'More terms in the dictionary' : '사전에서 더 보기'}</Link>
              </p>
            </>
          }
        />
      </section>

      {/* ═══════ SOLID FACTS: the research basis, measured ═══════ */}
      <section id="facts" className="scroll-mt-20">
        <Spread
          rule
          sides="loose"
          className="pb-14 lg:pb-20"
          left={
            <>
              <PartHead>{isEnglish ? 'About this record' : '이 기록에 대하여'}</PartHead>
              <p className="mt-3 text-ink-400">
                {isEnglish
                  ? 'Every figure below is counted from the record each time the site is built.'
                  : '아래 숫자는 사이트를 만들 때마다 기록에서 직접 셉니다.'}
              </p>
              <dl className="mt-5 space-y-3">
                {factRows(facts, data.bothChecked, isEnglish).map((f) => (
                  <div key={f.label} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2">
                    <span className="font-mono-num text-ink-500">{f.n}</span>
                    <p>
                      <b className="font-semibold">{f.label}.</b>{' '}
                      <span className="text-ink-400">{f.value}</span>
                    </p>
                  </div>
                ))}
              </dl>
            </>
          }
          right={
            <>
              <PartHead>{isEnglish ? 'The research behind it' : '배경이 되는 연구'}</PartHead>
              <ul className="mt-4 space-y-4">
                {facts.citations.map((c) => (
                  <li key={c.url}>
                    <p className="font-semibold">
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-link">
                        {c.label}
                      </a>
                    </p>
                    <p className="text-ink-400">{isEnglish ? c.supports : c.supportsKo}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5">
                <Link href="/ledger" className="text-link">
                  {isEnglish ? 'How these are measured → the Ledger' : '측정 방법 → 원장 보기'}
                </Link>
              </p>
            </>
          }
        />
      </section>

      {/* Full width: the ten networks are a table, not a pair. */}
      <section id="matrix" className="page scroll-mt-20 pb-16 lg:pb-24">
        <div className="doc-section">
          <h2 className="section-title">{isEnglish ? 'Who carries an idea into Korean law' : '누가 생각을 한국 법으로 옮기는가'}</h2>
          <p className="mb-5 mt-2 text-ink-500">
            {isEnglish
              ? 'Ten kinds of groups, based on a framework by James P. Kelly III. Open a row for Korean examples.'
              : 'James P. Kelly III의 틀을 바탕으로 나눈 열 가지 집단입니다. 행을 열면 한국 사례가 보입니다.'}
          </p>
          <div className="ruled">
            {matrixKoreaRows.map((row, i) => {
              const net = data.networks[i];
              return (
                <details key={row.n} className="group">
                  <summary className="list-none cursor-pointer flex items-baseline gap-3 py-3 [&::-webkit-details-marker]:hidden">
                    <span className="shrink-0 w-7 text-ink-500 font-mono-num">{row.n}</span>
                    <div className="min-w-0 flex-1 sm:grid sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-4">
                      <div className="font-semibold text-ink-100 group-hover:underline underline-offset-4">{isEnglish ? row.name : row.nameKo}</div>
                      <div className="text-ink-400">{isEnglish ? row.role : row.roleKo}</div>
                    </div>
                    <ChevronDown className="shrink-0 self-center w-4 h-4 text-ink-500 transition-transform duration-200 group-open:rotate-180" aria-hidden />
                  </summary>

                  <div className="pl-10 pb-6 space-y-4 max-w-[46rem] text-readable text-ink-300">
                    <p className="text-sm text-ink-500">{isEnglish ? `Kelly’s term: ${row.title}` : `켈리의 용어: ${row.title}`}</p>
                    <p>{row.koreaProof}</p>
                    {!isEnglish && <p>{row.koreaProofKo}</p>}
                    <p>
                      <span className="font-semibold text-ink-100">{isEnglish ? 'Therefore: ' : '따라서: '}</span>
                      {isEnglish ? row.therefore : row.thereforeKo}
                    </p>
                    {net.count > 0 && (
                      <ul className="space-y-1">
                        {net.examples.map(p => (
                          <li key={p.id}>
                            <Link href={`/pattern/${p.id}`} className="text-link">{p.title}</Link>
                          </li>
                        ))}
                        {net.count > 4 && (
                          <li>
                            <Link href={`/tracker?category=${net.firstArea}`} className="text-link">
                              {isEnglish ? 'More in all patterns' : '전체 목록에서 더 보기'}
                            </Link>
                          </li>
                        )}
                      </ul>
                    )}
                    <p className="text-sm">
                      <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5">
                        {row.sourceLabel}
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden />
                      </a>
                    </p>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-20">
        <Spread
          rule
          sides="loose"
          className="pb-14 lg:pb-20"
          left={
            <>
              <PartHead>{isEnglish ? 'How each pattern is checked' : '각 패턴을 검증하는 방법'}</PartHead>
              <ol className="mt-4 space-y-4">
                {steps.map((step, i) => (
                  <li key={step.titleEn} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-2">
                    <span className="font-mono-num text-ink-500">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold">{isEnglish ? step.titleEn : step.titleKo}</h3>
                      <p className="text-ink-400">{isEnglish ? step.descEn : step.descKo}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          }
          right={
            <div className="pt-5">
          <figure className="min-w-0">
            <video data-workflow-preview controls muted loop playsInline preload="none"
              poster="/media/policy-workflow.jpg?v=3" width="960" height="960"
              className="block w-full h-auto border border-ink-800"
              aria-label={isEnglish ? 'readoutkorea walkthrough: open a pattern, inspect evidence, and check primary sources' : 'readoutkorea 사용 예시: 패턴 열기, 근거 검토, 1차 출처 확인'}>
              <source src="/media/policy-workflow.mp4?v=3" type="video/mp4" />
              <a href="/media/policy-workflow.mp4?v=3">{isEnglish ? 'Watch the walkthrough' : '사용 예시 보기'}</a>
            </video>
            <figcaption className="mt-2 text-sm text-ink-500">
              {isEnglish ? 'Walkthrough: opening a pattern, reading its evidence, and checking the primary sources.' : '사용 예시: 패턴을 열고, 근거를 읽고, 1차 출처를 확인합니다.'}
            </figcaption>
          </figure>
            </div>
          }
        />
      </section>

      <section aria-labelledby="other-title">
        <Spread
          rule
          sides="loose"
          className="pb-12 lg:pb-20"
          left={
            <>
              <h2 id="other-title" className="facing-head pt-4 lg:text-[1.5rem]">{isEnglish ? 'The main pages' : '주요 페이지'}</h2>
              <PageList pages={NAV.slice(1).map((n) => ({ href: n.href, label: isEnglish ? n.label : n.labelKo, note: (isEnglish ? n.note : n.noteKo) ?? '' }))} />
            </>
          }
          right={
            <>
              <PartHead>{isEnglish ? 'Other ways to read the record' : '기록을 보는 다른 방법'}</PartHead>
              <PageList pages={OTHER_PAGES.map((n) => ({ href: n.href, label: isEnglish ? n.label : n.labelKo, note: isEnglish ? n.note : n.noteKo }))} />
            </>
          }
        />
      </section>
    </div>
  );
}

function PageList({ pages }: { pages: { href: string; label: string; note: string }[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {pages.map((p) => (
        <li key={p.href}>
          <Link href={p.href} className="text-link font-semibold">{p.label}</Link>
          <span className="block text-ink-500">{p.note}</span>
        </li>
      ))}
    </ul>
  );
}
