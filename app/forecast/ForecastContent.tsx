'use client';

import { useMemo, useState, type ReactNode } from 'react';
import PageHeader from '@/components/PageHeader';
import { Spread } from '@/components/Facing';
import { useLocale } from '@/lib/locale-context';
import { forecastHeadings } from '@/lib/facing-title';
import {
  predictedPatterns,
  predictedCategoryLabel,
  LIKELIHOOD_RANK,
  type PredictedLikelihood,
  type PredictedPattern,
} from '@/app/lib/predictedPatterns';
import {
  forecastTimelineSummary,
  shippedTimeline,
  shippedWatchlist,
  type ForecastTimelineEntry,
} from '@/lib/forecast-timeline';
import { promotedPatternIds } from '@/lib/forecast-review';
import { patterns } from '@/lib/patterns';

const REVIEW_LABEL: Record<string, { en: string; ko: string }> = {
  passed: { en: 'came true', ko: '적중' },
  adopted: { en: 'adopted', ko: '채택됨' },
  contradicted: { en: 'contradicted', ko: '어긋남' },
  unsupported: { en: 'still open', ko: '미정' },
};

function hostLabel(url: string): string {
  try {
    return decodeURIComponent(new URL(url).hostname.replace(/^www\./, ''));
  } catch {
    return url.slice(0, 32);
  }
}

/** Same words as the Forecast section on Home. */
const LIKELIHOOD_LABEL: Record<PredictedLikelihood, { en: string; ko: string }> = {
  'very high': { en: 'Very likely', ko: '가능성 매우 높음' },
  high: { en: 'Likely', ko: '가능성 높음' },
  medium: { en: 'Possible', ko: '가능성 있음' },
};

const LIKELIHOOD_ORDER: PredictedLikelihood[] = ['very high', 'high', 'medium'];

function Sources({ urls }: { urls: string[] }) {
  const { isEnglish } = useLocale();
  if (urls.length === 0) return null;
  return (
    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
      <span className="text-ink-500">{isEnglish ? 'Sources' : '출처'}</span>
      {urls.map((url, i) => (
        <a key={`${url}-${i}`} href={url} target="_blank" rel="noopener noreferrer" className="text-link break-all">
          {hostLabel(url)}
        </a>
      ))}
    </p>
  );
}

function Passage({ label, children, urls, className = '' }: { label: string; children: ReactNode; urls?: string[]; className?: string }) {
  return (
    <div className={className}>
      <h4 className="text-sm text-ink-500">{label}</h4>
      <div className="mt-1 max-w-[36rem] text-readable text-ink-300">{children}</div>
      {urls && <Sources urls={urls} />}
    </div>
  );
}

function ForecastEntry({ pattern }: { pattern: PredictedPattern }) {
  const { isEnglish } = useLocale();
  const p = pattern.prediction;
  const heads = forecastHeadings(pattern.topic);
  const [open, setOpen] = useState(false);

  return (
    <article id={pattern.id} className="scroll-mt-24 leaf-run pb-14 lg:pb-20" aria-labelledby={`${pattern.id}-title`}>
      <Spread
        rule
        className="pt-5 max-lg:[&>.leaf-r]:hidden"
        left={
          <>
            <h3 id={`${pattern.id}-title`} className="facing-head lg:text-[1.5rem] lg:leading-[1.25]">{heads.global}</h3>
            <p className="mt-1.5 text-sm text-ink-500">
              {[predictedCategoryLabel(pattern.echoCategory, isEnglish), pattern.echoOrigin.join(', ')].filter(Boolean).join(' · ')}
            </p>
            <p className="mt-1 text-ink-400 lg:hidden">→ {heads.korean}</p>
          </>
        }
        centre={
          <>
            <span className="font-semibold text-ink-100 font-mono-num">{p.estimatedWindow}</span>
            <span>{isEnglish ? LIKELIHOOD_LABEL[p.likelihood].en : LIKELIHOOD_LABEL[p.likelihood].ko}</span>
          </>
        }
        right={<p className="facing-head !font-normal text-ink-400 lg:text-[1.5rem] lg:leading-[1.25]">{heads.korean}</p>}
      />
      <Spread
        className="pt-6"
        left={
          <Passage label={isEnglish ? 'Global practice' : '글로벌 관행'} urls={pattern.globalEvidence}>
            {pattern.globalTrend}
          </Passage>
        }
        right={
          <>
            <Passage label={isEnglish ? 'Already reaching people in Korea' : '이미 한국에 도달한 부분'} urls={pattern.defactoEvidence}>
              {pattern.defactoAdoption}
            </Passage>
            <Passage label={isEnglish ? 'What Korean law does not yet say, as we read it' : '아직 한국 법에 없는 것(저희 해석)'} urls={pattern.domesticGapEvidence} className="mt-6">
              {pattern.domesticGapText}
            </Passage>
          </>
        }
      />
      <div className="page lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${pattern.id}-reasons`}
          onClick={() => setOpen((v) => !v)}
          className="mt-6 flex min-h-[2.75rem] w-full items-center justify-between border-y border-ink-800 text-left text-ink-300"
        >
          <span>{isEnglish ? 'Why we expect it, and signals to watch' : '예측 이유와 주시 신호'}</span>
          <span aria-hidden className="text-ink-500">{open ? '−' : '+'}</span>
        </button>
      </div>
      <Spread
        className={`pt-8 ${open ? '' : 'max-lg:hidden'}`}
        id={`${pattern.id}-reasons`}
        left={
          <Passage label={isEnglish ? 'Why we expect it' : '예측 이유'}>
            {p.rationale}
          </Passage>
        }
        right={
          <>
            <Passage label={isEnglish ? 'Likely route into Korean law' : '예상 경로'}>{p.expectedVector}</Passage>
            {p.watchSignals.length > 0 && (
              <Passage label={isEnglish ? 'Signals to watch' : '주시 신호'} className="mt-6">
                <ul className="list-disc space-y-1 pl-5 marker:text-ink-600">
                  {p.watchSignals.map((signal, i) => <li key={i}>{signal}</li>)}
                </ul>
              </Passage>
            )}
          </>
        }
      />
    </article>
  );
}

type Group = { level: PredictedLikelihood; items: PredictedPattern[] };
type ContentsRow = { level: PredictedLikelihood; count: number; continued: boolean; items: PredictedPattern[] };

/** Half the entries on each page; a group that crosses the gutter is headed again as continued. */
function splitContents(groups: Group[]): { left: ContentsRow[]; right: ContentsRow[] } {
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const half = Math.ceil(total / 2);
  const left: ContentsRow[] = [];
  const right: ContentsRow[] = [];
  let seen = 0;
  for (const g of groups) {
    const room = Math.max(0, half - seen);
    const a = g.items.slice(0, room);
    const b = g.items.slice(room);
    if (a.length) left.push({ level: g.level, count: g.items.length, continued: false, items: a });
    if (b.length) right.push({ level: g.level, count: g.items.length, continued: a.length > 0, items: b });
    seen += g.items.length;
  }
  return { left, right };
}

function ContentsColumn({ rows }: { rows: ContentsRow[] }) {
  const { isEnglish } = useLocale();
  return (
    <>
      {rows.map((r) => (
        <div key={r.level} className={r.continued ? 'lg:mt-5' : 'mt-5'}>
          <h3 className={`text-sm text-ink-500 ${r.continued ? 'max-lg:hidden' : ''}`}>
            {isEnglish ? LIKELIHOOD_LABEL[r.level].en : LIKELIHOOD_LABEL[r.level].ko}
            {r.continued ? (isEnglish ? ', continued' : ' (계속)') : ` · ${r.count}`}
          </h3>
          <ul className="mt-1">
            {r.items.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`} className="group flex min-h-[2.25rem] items-end gap-2 py-1 hover:text-signal-primary">
                  <span>{forecastHeadings(f.topic).global}</span>
                  <span aria-hidden className="mb-[0.4em] min-w-4 flex-1 border-b border-dotted border-ink-700" />
                  <span className="whitespace-nowrap text-sm text-ink-500 font-mono-num group-hover:text-signal-primary">{f.prediction.estimatedWindow}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function TimelineSection() {
  const { isEnglish } = useLocale();
  const summary = useMemo(() => forecastTimelineSummary(), []);
  const timeline = useMemo(() => shippedTimeline(), []);
  const watch = useMemo(() => shippedWatchlist(2027), []);
  const cameReal = timeline.filter((t) => t.review === 'passed' || t.review === 'adopted');
  const promotions = useMemo(() => {
    const resolved = promotedPatternIds(patterns.map((p) => p.id));
    const topics = new Map(patterns.map((p) => [p.id, p.topic] as const));
    return Object.entries(resolved)
      .map(([forecastId, r]) => ({ forecastId, ...r, topic: topics.get(r.patternId) ?? r.patternId }))
      .filter((r) => r.kind !== 'pre-existing')
      .sort((a, b) => (a.kind === b.kind ? a.forecastId.localeCompare(b.forecastId) : a.kind === 'corroborated' ? -1 : 1));
  }, []);
  const PROMOTION_LABEL: Record<string, { en: string; ko: string }> = {
    corroborated: { en: 'the record already held this', ko: '기록이 이미 담고 있던 것' },
    promoted: { en: 'entered the record after the forecast', ko: '예측 이후 기록에 들어온 것' },
  };

  return (
    <section aria-labelledby="forecast-timeline" className="pt-14 lg:pt-16">
      <div className="page">
        <h2 id="forecast-timeline" className="facing-head lg:text-[1.5rem]">
          {isEnglish ? 'Written down, then checked' : '적어두고, 나중에 확인'}
        </h2>
        <p className="mt-3 max-w-[42rem] text-readable text-ink-300">
          {isEnglish
            ? `Every forecast on this page was written down on ${summary.writtenOn} and checked against published Korean law on ${summary.reviewedOn}. ${summary.cameReal} of ${summary.total} came true — ${summary.passed} codified in law, ${summary.adopted} adopted faster than expected. The rest: ${summary.contradicted} contradicted, ${summary.unsupported} still open.`
            : `이 페이지의 예측은 모두 ${summary.writtenOn}에 적고 ${summary.reviewedOn}에 공개된 한국 법으로 확인했습니다. ${summary.total}개 중 ${summary.cameReal}개가 적중했습니다 — ${summary.passed}개는 법으로 성문화했고, ${summary.adopted}개는 예상보다 빨리 채택됐습니다. 나머지는 어긋남 ${summary.contradicted}개, 미정 ${summary.unsupported}개입니다.`}
        </p>

        {/* the came-real list, with its written date — the proof */}
        <h3 className="mt-8 text-sm text-ink-500">{isEnglish ? 'Came true' : '적중'}</h3>
        <ul className="mt-2 grid gap-x-8 md:grid-cols-2">
          {cameReal.map((t: ForecastTimelineEntry) => (
            <li key={t.id} className="flex items-baseline gap-2 border-b border-ink-800/60 py-1.5 text-sm">
              <a href={`#${t.id}`} className="text-link">
                {forecastHeadings(t.topic).global}
              </a>
              <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-ink-700" />
              <span className="whitespace-nowrap font-mono-num text-ink-500">{t.writtenOn}</span>
            </li>
          ))}
        </ul>

        {/* adopted forecasts: which ones the record corroborates, which ones became patterns */}
        <h3 className="mt-10 text-sm text-ink-500">
          {isEnglish ? 'Where the adopted forecasts stand now' : '채택된 예측의 현재 위치'}
        </h3>
        <p className="mt-2 max-w-[42rem] text-sm text-ink-400">
          {isEnglish
            ? 'Each forecast marked adopted now points at a place in the record.'
            : '채택됨으로 표시된 예측은 이제 기록 안에서 자기 위치를 가리킵니다.'}
        </p>
        <ul className="mt-2 grid gap-x-8 md:grid-cols-2">
          {promotions.map((r) => (
            <li key={r.forecastId} className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-ink-800/60 py-1.5 text-sm">
              <a href={`#${r.forecastId}`} className="text-link">
                {forecastHeadings(predictedPatterns.find((f) => f.id === r.forecastId)?.topic ?? r.forecastId).global}
              </a>
              <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-ink-700" />
              <a href={`/pattern/${r.patternId}`} className="text-link">
                {r.topic}
              </a>
              <span className="text-ink-500">{PROMOTION_LABEL[r.kind][isEnglish ? 'en' : 'ko']}</span>
            </li>
          ))}
        </ul>

        {/* 2027 watchlist */}
        <h3 className="mt-10 text-sm text-ink-500">
          {isEnglish ? `Watch list — due by 2027 (${watch.length})` : `주시 목록 — 2027년까지 (${watch.length}건)`}
        </h3>
        <p className="mt-2 max-w-[42rem] text-sm text-ink-400">
          {isEnglish
            ? 'Unsettled forecasts whose expected window reaches 2027. We re-check these against law.go.kr as the year turns.'
            : '아직 확정되지 않았고 예상 시기가 2027년에 닿는 예측들입니다. 해가 바뀔 때마다 law.go.kr로 다시 확인합니다.'}
        </p>
        <ul className="mt-2 grid gap-x-8 md:grid-cols-2">
          {watch.map((f) => (
            <li key={f.id} className="flex items-baseline gap-2 border-b border-ink-800/60 py-1.5 text-sm">
              <a href={`#${f.id}`} className="text-link">
                {forecastHeadings(f.topic).global}
              </a>
              <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-ink-700" />
              <span className="whitespace-nowrap font-mono-num text-ink-500">{f.prediction.estimatedWindow}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ForecastContent() {
  const { isEnglish } = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => [...new Set(predictedPatterns.map((p) => p.echoCategory))], []);

  const visible = useMemo(() => {
    const filtered = activeCategory === 'all' ? predictedPatterns : predictedPatterns.filter((p) => p.echoCategory === activeCategory);
    return [...filtered].sort((a, b) => LIKELIHOOD_RANK[a.prediction.likelihood] - LIKELIHOOD_RANK[b.prediction.likelihood]);
  }, [activeCategory]);

  const groups = useMemo(
    () => LIKELIHOOD_ORDER.map((level) => ({ level, items: visible.filter((p) => p.prediction.likelihood === level) })).filter((g) => g.items.length > 0),
    [visible]
  );

  const contents = useMemo(() => splitContents(groups), [groups]);

  return (
    <div className="pb-8">
      <PageHeader crumb={isEnglish ? 'Forecast' : '예측'} title={isEnglish ? 'What Korea may adopt next' : '한국이 다음에 받아들일 수 있는 것'}>
        <p>
          {isEnglish
            ? `These ${predictedPatterns.length} entries are our forecasts, not recorded cases. Each describes a global practice that already reaches people in Korea through foreign platforms or standards, says what Korean law does not yet cover as we read it, and estimates when and how likely codification is. Likelihood is our judgement, not a calculated probability.`
            : `아래 ${predictedPatterns.length}개 항목은 기록된 사례가 아니라 저희의 예측입니다. 해외 플랫폼이나 표준을 통해 이미 한국에 도달한 글로벌 관행, 저희가 읽은 한국 법의 공백, 성문화 시기와 가능성을 적었습니다. 가능성은 계산된 확률이 아니라 저희의 판단입니다.`}
        </p>
        <p className="mt-4 max-lg:hidden">
          {isEnglish
            ? 'On each spread the left page gives the global practice and why we expect Korea to follow; the right page gives what already reaches people in Korea, what Korean law does not yet say, and the signs to watch. The column between gives the expected window and how likely we think it is.'
            : '각 펼침면의 왼쪽은 글로벌 관행과 예측 이유, 오른쪽은 이미 한국에 도달한 부분, 아직 법에 없는 것, 지켜볼 신호입니다. 가운데에는 예상 시기와 가능성을 적었습니다.'}
        </p>
      </PageHeader>

      <div className="page">
        <div className="flex gap-x-5 overflow-x-auto border-b border-ink-800 scrollbar-hide" role="group" aria-label={isEnglish ? 'Policy area' : '정책 분야'}>
          {['all', ...categories].map((cat) => (
            <button key={cat} type="button" aria-pressed={activeCategory === cat} onClick={() => setActiveCategory(cat)} className="tab whitespace-nowrap">
              {cat === 'all' ? (isEnglish ? 'All areas' : '전체') : predictedCategoryLabel(cat, isEnglish)}
            </button>
          ))}
        </div>
      </div>

      <nav aria-labelledby="forecast-contents" className="pt-10 pb-16 lg:pb-20">
        <div className="page">
          <h2 id="forecast-contents" className="facing-head lg:text-[1.5rem]">{isEnglish ? 'Contents' : '차례'}</h2>
        </div>
        <Spread
          sides="loose"
          left={<ContentsColumn rows={contents.left} />}
          right={<ContentsColumn rows={contents.right} />}
          className="[&_.leaf-r]:max-lg:mt-0"
        />
      </nav>

      <TimelineSection />

      {groups.map((g) => (
        <section key={g.level} aria-label={isEnglish ? LIKELIHOOD_LABEL[g.level].en : LIKELIHOOD_LABEL[g.level].ko}>
          {g.items.map((f) => <ForecastEntry key={f.id} pattern={f} />)}
        </section>
      ))}
    </div>
  );
}
