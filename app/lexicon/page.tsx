import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { T } from '@/components/T';
import { Spread } from '@/components/Facing';
import { DICTIONARY, countWord, corpusSize } from '@/lib/dictionary';
import GlossaryContent from './GlossaryContent';

export default function DictionaryPage() {
  const size = corpusSize();
  const words = DICTIONARY.map((w) => {
    const c = countWord(w.pattern);
    return {
      ...w,
      total: c.law + c.agency,
      alternatives: w.alternatives.map((a) => {
        const ac = countWord(a.pattern);
        return { word: a.word, total: ac.law + ac.agency };
      }),
    };
  });

  return (
    <div>
      <PageHeader crumb={<T en="Dictionary" ko="사전" />} title={<T en="Dictionary of policy words" ko="정책 용어 사전" />}>
        <p>
          <T
            en="Two parts. The first counts English words borrowed into Korean policy writing where a plain Korean word exists, in the official texts we quote. The second explains English terms that recur in global documents."
            ko="두 부분으로 되어 있습니다. 첫째는 우리말이 있는데도 한국 정책 문서에 쓰인 영어 외래어를, 인용한 공식 문서에서 세어 봅니다. 둘째는 글로벌 문서에 거듭 나오는 영어 용어를 설명합니다."
          />
        </p>
      </PageHeader>

      <section aria-labelledby="borrowed" className="leaf-run pb-16 lg:pb-24">
        <Spread
          rule
          sides="loose"
          className="pt-4"
          left={<h2 id="borrowed" className="section-title"><T en="Borrowed words in Korean policy" ko="한국 정책 문서의 외래어" /></h2>}
          right={
            <p className="max-w-[30rem] text-sm text-ink-500 lg:pt-1.5">
              <T
                en={`Uses in ${size.law + size.agency} official Korean passages: ${size.law} from laws and ${size.agency} from agency documents. Four words have enough sentences for an entry so far.`}
                ko={`한국 공식 문서의 구절 ${size.law + size.agency}개에서 센 횟수입니다. 법령이 ${size.law}개, 기관 문서가 ${size.agency}개입니다. 지금까지 네 단어가 항목을 만들 만큼 문장이 모였습니다.`}
              />
            </p>
          }
        />
        <Spread
          className="max-lg:!hidden pt-6"
          left={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500"><T en="English word" ko="영어" /></p>}
          centre={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500"><T en="Uses" ko="횟수" /></p>}
          right={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500"><T en="Borrowed into Korean, and the plain words" ko="외래어와 우리말" /></p>}
        />
        {words.map((w) => (
          <Spread
            key={w.slug}
            className="spread-tight pt-6 lg:pt-7"
            left={
              <Link href={`/lexicon/${w.slug}`} className="group block">
                <span className="font-display text-[1.75rem] leading-tight text-ink-100 group-hover:text-signal-primary lg:text-[2rem]">{w.english}</span>
              </Link>
            }
            centre={<span className="font-mono-num text-lg text-ink-100 lg:pt-2">{w.total}</span>}
            right={
              <>
                <Link href={`/lexicon/${w.slug}`} lang="ko" className="font-display text-[1.75rem] leading-tight text-ink-100 hover:text-signal-primary lg:text-[2rem]">
                  {w.word}
                </Link>
                <p className="mt-1 text-sm text-ink-500">
                  <span className="lg:hidden"><T en={`${w.total} uses, against `} ko={`${w.total}회, 우리말은 `} /></span>
                  <span className="max-lg:hidden"><T en="Against " ko="우리말은 " /></span>
                  {w.alternatives.map((a, i) => (
                    <span key={a.word}>
                      <span lang="ko">{a.word}</span> {a.total}
                      {i < w.alternatives.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
              </>
            }
          />
        ))}
        <Spread
          className="pt-8"
          sides="loose"
          left={<p className="max-w-[30rem] text-sm text-ink-500"><T en="The counts show that writers had a choice. They do not show why they chose one word." ko="횟수는 다른 말을 고를 수도 있었다는 점을 보여 줍니다. 왜 그 말을 골랐는지는 보여 주지 않습니다." /></p>}
        />
      </section>

      <GlossaryContent />
    </div>
  );
}
