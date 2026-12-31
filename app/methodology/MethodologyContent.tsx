import type { ReactNode } from 'react';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { Spread } from '@/components/Facing';
import { T } from '@/components/T';
import CopyCitation from '@/components/CopyCitation';
import { AGENCY_LINK_MIN_SCORE, AGENCY_LINK_MIN_TERMS, type ConfidenceTier } from '@/lib/confidence-tier';

export type GradeStats = {
  total: number;
  tiers: Record<ConfidenceTier, number>;
  examples: Record<ConfidenceTier, { id: string; title: string }>;
  timing: { globalFirst: number; samePeriod: number; unclear: number; koreaFirst: number };
  dated: number;
  koreanYear2026: number;
};

const TIER_NAME: Record<ConfidenceTier, { en: string; ko: string }> = {
  A: { en: 'Documented link', ko: '문서로 확인된 연결' },
  B: { en: 'Likely link', ko: '가능성 높은 연결' },
  C: { en: 'Similar wording', ko: '비슷한 표현' },
  D: { en: 'Weak match', ko: '약한 일치' },
};

/** In the order lib/confidence-tier.ts applies them; lib/grading-page.test.ts holds the two together. */
const TIER_RULE: Record<ConfidenceTier, { en: string; ko: string }> = {
  A: { en: 'A documented link, such as a citation of the global text in the Korean source, and the global text came first.', ko: '한국 출처가 글로벌 문서를 인용하는 등 연결이 문서로 확인되고, 글로벌 문서가 먼저 나왔습니다.' },
  B: { en: 'An official Korean source that passes the matched-terms and score test above, and the global text came first.', ko: '한국 공식 출처가 위의 일치 용어와 점수 기준을 통과하고, 글로벌 문서가 먼저 나왔습니다.' },
  C: { en: 'Some matching wording, but no documented link with the global text first.', ko: '일치하는 표현이 있지만, 글로벌 문서가 앞서면서 문서로 확인되는 연결까지 있지는 않습니다.' },
  D: { en: 'No matching wording on record. The pair may be a coincidence, or a general template rather than one text echoing another.', ko: '기록된 일치 표현이 없습니다. 우연이거나, 한 문서가 다른 문서를 따른 것이 아니라 흔한 양식일 수 있습니다.' },
};

function Test({ n, name, checks, limit }: { n: number; name: ReactNode; checks: ReactNode; limit: ReactNode }) {
  return (
    <Spread
      className="spread-dated pt-8"
      sides="loose"
      left={
        <>
          <h3 className="facing-head">{name}</h3>
          <div className="mt-2 max-w-[34rem] text-readable text-ink-300">{checks}</div>
        </>
      }
      centre={<span className="font-display text-[1.75rem] leading-none text-ink-100 lg:pt-0.5">{n}</span>}
      right={
        <>
          <p className="side-name !block mt-4 text-sm text-ink-500 lg:!hidden"><T en="What it does not show" ko="이 검사로 알 수 없는 것" /></p>
          <div className="max-w-[34rem] text-readable text-ink-400 lg:pt-[2.125rem]">{limit}</div>
        </>
      }
    />
  );
}

export default function MethodologyContent({ stats }: { stats: GradeStats }) {
  const t = stats.timing;
  return (
    <div className="pb-8">
      <PageHeader crumb={<T en="How we grade" ko="등급 기준" />} title={<T en="How we grade" ko="등급 기준" />}>
        <p>
          <T
            en={`Every pattern pairs a global text with a Korean one. Three tests decide its tier, from A to D. The tests are applied by the same rules to all ${stats.total} patterns. A grade records how strong the evidence is that the Korean text follows the global one. It does not show that anyone coordinated it.`}
            ko={`모든 패턴은 글로벌 문서 하나와 한국 문서 하나를 짝지은 것입니다. 세 가지 검사로 A부터 D까지 등급을 정합니다. ${stats.total}개 패턴 모두에 같은 규칙을 적용합니다. 등급은 한국 문서가 글로벌 문서를 따랐다는 근거가 얼마나 강한지를 나타냅니다. 누군가 조율했다는 뜻은 아닙니다.`}
          />
        </p>
      </PageHeader>

      <section aria-labelledby="tests" className="leaf-run pb-14 lg:pb-20">
        <Spread
          rule
          sides="loose"
          className="pt-4"
          left={<h2 id="tests" className="section-title"><T en="Three tests" ko="세 가지 검사" /></h2>}
          right={<p className="text-sm text-ink-500 max-lg:hidden lg:pt-2"><T en="What each test does not show" ko="각 검사로 알 수 없는 것" /></p>}
        />
        <Test
          n={1}
          name={<T en="The wording" ko="표현" />}
          checks={<T en="Do the two texts use matching terms? Three or more matched terms count as strong, and so does a high match score with at least one matched term; otherwise one or two count as moderate. With no matched term, the pattern gets tier D. The matched terms are listed on every pattern page, paired by letter. Patterns are found and drafted with AI, and AI helped to set these terms and scores." ko="두 문서가 일치하는 용어를 쓰는지 봅니다. 일치하는 용어가 3개 이상이거나, 하나라도 있고 일치 점수가 높으면 강함입니다. 그 밖에 1~2개면 중간이고, 하나도 없으면 D등급입니다. 일치 용어는 패턴 페이지마다 같은 글자로 짝지어 보여 줍니다. 패턴은 AI로 찾고 초안을 썼으며, 이 용어와 점수를 정하는 데도 AI가 관여했습니다." />}
          limit={<T en="Matching words can come from a shared technical vocabulary, a common source, or translation habits. Wording alone never raises a pattern above tier C." ko="같은 말은 공통 전문 용어, 같은 출처, 번역 습관에서 나올 수도 있습니다. 표현만으로는 C등급을 넘지 못합니다." />}
        />
        <Test
          n={2}
          name={<T en="The timing" ko="시점" />}
          checks={<T en={`Which text came first, by year? In ${t.globalFirst} patterns the global text is earlier, in ${t.samePeriod} the two fall in the same period, in ${t.koreaFirst} Korea is earlier, and in ${t.unclear} the timing is unclear.`} ko={`어느 문서가 먼저 나왔는지 연도로 봅니다. 글로벌 문서가 먼저인 패턴이 ${t.globalFirst}건, 같은 시기가 ${t.samePeriod}건, 한국이 먼저인 패턴이 ${t.koreaFirst}건, 시점이 불분명한 패턴이 ${t.unclear}건입니다.`} />}
          limit={
            <>
              <T
                en={<>
              The Korean year is usually the year the quoted article was first adopted, or the year the whole law was last rewritten. Each pattern page says which year it shows. An older Korean article may have been changed later to follow the global text, so Korea being earlier does not rule out influence. A long gap does not mean Korea took that long. See the{' '}
              <Link href="/tracker?view=timeline" className="text-link">timeline</Link>.
                </>}
                ko={<>
                  한국 연도는 대개 인용한 조문이 처음 생긴 해이거나 법률 전체가 마지막으로 새로 쓰인 해입니다. 어떤 연도인지는 패턴 페이지마다 적혀 있습니다. 오래된 한국 조문이 나중에 글로벌 문서에 맞추어 바뀌었을 수 있으므로, 한국이 먼저라고 해서 영향이 없었다는 뜻은 아닙니다. 간격이 길다고 한국이 그만큼 오래 걸렸다는 뜻도 아닙니다. <Link href="/tracker?view=timeline" className="text-link">연표</Link>에서 볼 수 있습니다.
                </>}
              />
            </>
          }
        />
        <Test
          n={3}
          name={<T en="The documented link" ko="문서로 확인되는 연결" />}
          checks={<T en={`Is there evidence of a route from one text to the other? A citation of the global text in the Korean source is the strongest. Short of that, a checked official Korean source (the national law site, the central bank or a regulator) counts as an agency link if the pattern has at least ${AGENCY_LINK_MIN_TERMS} matched terms and a match score of ${AGENCY_LINK_MIN_SCORE} or more out of 100.`} ko={`한 문서에서 다른 문서로 이어진 근거가 있는지 봅니다. 한국 출처가 글로벌 문서를 직접 인용한 경우가 가장 강합니다. 인용이 없으면, 확인된 한국 공식 출처(국가법령정보센터, 한국은행, 감독기관)이면서 일치 용어가 ${AGENCY_LINK_MIN_TERMS}개 이상이고 일치 점수가 100점 만점에 ${AGENCY_LINK_MIN_SCORE}점 이상일 때 공식 기관 연결로 봅니다.`} />}
          limit={<T en="An agency link shows that the Korean side is official, not that its authors read the global text. Only a citation shows that. The match score is a judgment, not a measurement." ko="공식 기관 연결은 한국 쪽 문서가 공식이라는 뜻이지, 작성자가 글로벌 문서를 읽었다는 뜻은 아닙니다. 그것은 인용만이 보여 줍니다. 일치 점수는 측정값이 아니라 판단입니다." />}
        />
      </section>

      <section aria-labelledby="tiers" className="leaf-run pb-14 lg:pb-20">
        <Spread
          rule
          sides="loose"
          className="pt-4"
          left={<h2 id="tiers" className="section-title"><T en="From tests to tiers" ko="검사에서 등급으로" /></h2>}
          right={<p className="text-sm text-ink-500 max-lg:hidden lg:pt-2"><T en="In the record, with one example" ko="기록 속 건수와 예시" /></p>}
        />
        {(['A', 'B', 'C', 'D'] as ConfidenceTier[]).map((tier) => (
          <Spread
            key={tier}
            className="spread-dated pt-8"
            sides="loose"
            left={
              <>
                <h3 className="facing-head"><T {...TIER_NAME[tier]} /></h3>
                <p className="mt-2 max-w-[34rem] text-readable text-ink-300"><T {...TIER_RULE[tier]} /></p>
              </>
            }
            centre={<span className="font-display text-[2.25rem] font-semibold leading-none text-ink-100">{tier}</span>}
            right={
              <div className="max-lg:mt-3 lg:pt-[2.125rem]">
                <p className="text-ink-100">
                  <T
                    en={<><span className="font-mono-num">{stats.tiers[tier]}</span> of {stats.total} patterns</>}
                    ko={<>{stats.total}건 중 <span className="font-mono-num">{stats.tiers[tier]}</span>건</>}
                  />
                </p>
                <p className="mt-1 text-sm text-ink-500">
                  <T en="For example, " ko="예: " />
                  <Link href={`/pattern/${stats.examples[tier].id}`} className="text-link">{stats.examples[tier].title}</Link>
                </p>
                {tier === 'A' && (
                  <p className="mt-2 text-sm text-ink-500">
                    <Link href="/ledger" className="text-link"><T en={`All ${stats.tiers.A} on Strongest evidence`} ko={`‘가장 강한 근거’에서 ${stats.tiers.A}건 모두 보기`} /></Link>
                  </p>
                )}
              </div>
            }
          />
        ))}
      </section>

      <section aria-labelledby="limits" className="page pb-6">
        <div className="doc-section grid gap-x-12 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="limits" className="section-title"><T en="What a grade does not show" ko="등급으로 알 수 없는 것" /></h2>
            <p className="mt-3 text-readable text-ink-300">
              <T
                en={<>Similar wording, timing and documented links do not establish secret coordination. Soft law travels through observable institutions: standards bodies, agencies, courts and funders. The framework is James P. Kelly III’s ten governance networks, listed on the <Link href="/#matrix" className="text-link">home page</Link>.</>}
                ko={<>비슷한 표현, 시점, 문서로 확인된 연결이 있다고 해서 비밀스러운 조율이 있었다는 뜻은 아닙니다. 연성법은 표준기구, 기관, 법원, 자금 지원 기관처럼 눈에 보이는 제도를 거쳐 퍼집니다. 분석 틀은 James P. Kelly III의 10개 거버넌스 네트워크이며 <Link href="/#matrix" className="text-link">홈</Link>에 정리되어 있습니다.</>}
              />
            </p>
            <h3 className="mt-8 facing-head"><T en="Using the record" ko="기록을 쓸 때" /></h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-readable text-ink-300 marker:text-ink-600">
              <li><T en="Open both primary sources before citing a pattern." ko="패턴을 인용하기 전에 양쪽 1차 출처를 모두 여세요." /></li>
              <li><T en="Treat tiers C and D as leads, not findings." ko="C등급과 D등급은 결론이 아니라 단서로 보세요." /></li>
              <li><T en="Prefer the official text of a law to any summary, ours included. Pattern pages say which text is a quotation and which is our summary." ko="여기 있는 요약보다 법령 원문을 우선하세요. 패턴 페이지에는 원문 인용과 자체 요약이 구분되어 있습니다." /></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title"><T en="What we leave out" ko="싣지 않는 것" /></h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-readable text-ink-300 marker:text-ink-600">
              <li><T en="A claim about a statute whose Korean source is dead, mismatched or only a homepage." ko="한국 출처가 열리지 않거나, 내용이 맞지 않거나, 첫 화면뿐인 법령 주장." /></li>
              <li><T en="Matched terms that do not appear in the cited texts." ko="인용한 문서에 나오지 않는 일치 용어." /></li>
              <li><T en="Wording that asserts causation or conspiracy." ko="인과관계나 음모를 단정하는 표현." /></li>
              <li><T en="Purely domestic policy with no global text behind it." ko="배경이 되는 글로벌 문서가 없는 순수 국내 정책." /></li>
            </ul>
            <h3 className="mt-8 facing-head"><T en="Corrections" ko="정정" /></h3>
            <p className="mt-2 text-readable text-ink-300">
              <T
                en={<>Wrong links, overstated claims and mislabelled statutes are corrected in the repository and noted in the <Link href="/changelog" className="text-link">changelog</Link>. A weakly supported pattern stays at tier D.</>}
                ko={<>잘못된 링크, 지나친 주장, 이름이 틀린 법령은 저장소에서 고치고 <Link href="/changelog" className="text-link">변경 로그</Link>에 적습니다. 근거가 약한 패턴은 D등급에 둡니다.</>}
              />
            </p>
            <h3 id="cite" className="mt-8 scroll-mt-24 facing-head"><T en="Citing readoutkorea" ko="readoutkorea 인용하기" /></h3>
            <p className="mt-2 text-readable text-ink-300">
              <T en="Cite the site for the record as a whole. For one pair of texts, use “Copy a citation” on its pattern page, and cite the primary sources it links to." ko="기록 전체를 인용할 때는 사이트를 인용하세요. 한 쌍의 문서는 패턴 페이지의 ‘인용문 복사’를 쓰고, 연결된 1차 출처도 함께 인용하세요." />
            </p>
            <div className="mt-1">
              <CopyCitation open />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
