import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { Spread } from '@/components/Facing';
import { T } from '@/components/T';
import { TEXT_STATUS_LABEL, passageStatus } from '@/lib/text-status';
import { DICTIONARY, VERDICT_LABEL, corpusSize, countWord, passageFor, type DictionaryWord } from '@/lib/dictionary';

export function generateStaticParams() {
  return DICTIONARY.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = DICTIONARY.find((d) => d.slug === slug);
  if (!w) return {};
  return {
    title: `${w.word} “${w.english}” | Dictionary | readoutkorea`,
    description: `${w.standfirst} How often Korean laws and agencies use it, with the sentences.`,
  };
}

/** PDF extraction left spaces before punctuation; the words are unchanged. */
const tidy = (s: string) => s.replace(/\s+([,.)’”])/g, '$1').replace(/([(‘“])\s+/g, '$1');

function Marked({ text, pattern }: { text: string; pattern: RegExp }): ReactNode {
  const re = new RegExp(pattern.source, 'g');
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const at = m.index ?? 0;
    out.push(text.slice(last, at));
    out.push(
      <mark key={at} className="mark-korean">
        <span>{m[0]}</span>
      </mark>
    );
    last = at + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

function CountTable({ w }: { w: DictionaryWord }) {
  const cols = [{ word: w.word, count: countWord(w.pattern) }, ...w.alternatives.map((a) => ({ word: a.word, count: countWord(a.pattern) }))];
  const rows: { label: ReactNode; key: 'law' | 'agency' | 'documents'; strong?: boolean }[] = [
    { label: <T en="Laws, decrees, notices and treaties" ko="법률·시행령·고시·조약" />, key: 'law' },
    { label: <T en="Agency announcements and web pages" ko="기관 발표와 웹페이지" />, key: 'agency' },
    { label: <T en="Documents that use it" ko="이 말을 쓴 문서 수" />, key: 'documents', strong: true },
  ];
  return (
    <table className="w-full max-w-[52rem] border-collapse text-left">
      <thead>
        <tr className="border-y border-ink-700 text-sm text-ink-500">
          <th scope="col" className="py-2 pr-4 font-normal"><T en="In the official Korean texts we quote" ko="인용한 한국 공식 문서에서" /></th>
          {cols.map((c, i) => (
            <th key={c.word} scope="col" lang="ko" className={`w-14 py-2 pl-2 sm:pl-3 text-right font-normal sm:w-24 ${i === 0 ? 'text-ink-100' : ''}`}>
              {c.word}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.key} className="border-b border-ink-800">
            <th scope="row" className={`py-3 pr-4 text-left ${r.strong ? 'font-semibold text-ink-100' : 'font-normal text-ink-300'}`}>{r.label}</th>
            {cols.map((c, i) => (
              <td key={c.word} className={`py-3 pl-2 sm:pl-3 text-right text-lg font-mono-num ${i === 0 || r.strong ? 'text-ink-100' : 'text-ink-300'} ${r.strong ? 'font-semibold' : ''}`}>
                {c.count[r.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function DictionaryEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = DICTIONARY.findIndex((d) => d.slug === slug);
  if (index < 0) notFound();
  const w = DICTIONARY[index];
  const size = corpusSize();
  const next = DICTIONARY[(index + 1) % DICTIONARY.length];

  return (
    <div className="pb-8">
      <PageHeader crumb={w.word} lang="ko" parent={{ href: '/lexicon', label: <T en="Dictionary" ko="사전" /> }} title={`${w.word} “${w.english}”`}>
        <p><T en={w.standfirst} ko={w.standfirstKo} /></p>
      </PageHeader>

      <section aria-labelledby="counts" className="page pb-14">
        <div className="doc-section">
          <h2 id="counts" className="section-title"><T en="How often each word is used" ko="단어별 사용 횟수" /></h2>
          <div className="mt-5">
            <CountTable w={w} />
          </div>
          <p className="mt-4 max-w-[44rem] text-sm text-ink-500">
            <T
              en={`Counted in ${size.law} passages from ${size.lawDocuments} laws and other legal texts, and ${size.agency} passages from ${size.agencyDocuments} agency documents, that readoutkorea quotes or has quoted. They were chosen because they match a global text, so they are not a sample of all Korean policy writing. Our own summaries are not counted.`}
              ko={`readoutkorea가 지금까지 인용한 법령 ${size.lawDocuments}건의 구절 ${size.law}개와 기관 문서 ${size.agencyDocuments}건의 구절 ${size.agency}개에서 셌습니다. 글로벌 문서와 맞닿아 고른 구절이므로 한국 정책 문서 전체를 대표하지는 않습니다. 자체 요약은 세지 않았습니다.`}
            />
          </p>
        </div>
      </section>

      <section aria-labelledby="examples" className="leaf-run pb-6">
        <Spread
          rule
          className="pt-4"
          left={<h2 id="examples" className="section-title"><T en="Where it appears" ko="쓰인 문장" /></h2>}
          right={<p className="text-sm text-ink-500 lg:pt-2"><T en="The sentences as published, with the word marked." ko="발표된 문장 그대로이며 해당 단어를 표시했습니다." /></p>}
          sides="loose"
        />
        <Spread
          className="max-lg:!hidden pt-6"
          left={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500"><T en="Our translation" ko="자체 영어 번역" /></p>}
          centre={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500"><T en="Our reading" ko="자체 판단" /></p>}
          right={<p className="border-t border-ink-800 pt-3 text-sm text-ink-500"><T en="Korean source" ko="한국 출처" /></p>}
        />
        {w.examples.map((e) => {
          const p = passageFor(e);
          if (!p) return null;
          const status = passageStatus(p.text, p.exact);
          const marked = e.verdict === 'plain' || e.verdict === 'both' ? new RegExp(`${w.pattern.source}|${w.alternatives.map((a) => a.pattern.source).join('|')}`) : w.pattern;
          return (
            <Spread
              key={`${e.patternId}-${e.excerpt}`}
              className="pt-7 pb-1"
              left={
                <>
                  <p className="text-readable text-ink-100">“{e.english}”</p>
                  <p className="mt-1 text-sm text-ink-500"><T en={e.note} ko={e.noteKo} /></p>
                </>
              }
              centre={<span className="font-semibold text-ink-100"><T {...VERDICT_LABEL[e.verdict]} /></span>}
              right={
                <>
                  <p lang="ko" className="facing-text text-ink-100">
                    <Marked text={tidy(e.excerpt)} pattern={marked} />
                  </p>
                  <p className="mt-1 text-sm text-ink-500">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-link"><T {...e.source} /></a>
                    {p.patternIds.includes(e.patternId) && (
                      <>
                        {' · '}
                        <Link href={`/pattern/${e.patternId}`} className="text-link"><T en="pattern" ko="패턴" /></Link>
                      </>
                    )}
                  </p>
                  <p data-text-status={status} className={`mt-0.5 text-sm text-ink-500 ${status === 'quotation' ? '' : 'italic'}`}>
                    <T {...TEXT_STATUS_LABEL[status]} />
                  </p>
                </>
              }
            />
          );
        })}
      </section>

      <div className="page pt-10">
        <div className="border-t border-ink-700 pt-4 max-w-[44rem] text-ink-300">
          <p><T en="The count shows that writers had a choice. It does not show why they chose one word." ko="횟수는 다른 말을 고를 수도 있었다는 점을 보여 줍니다. 왜 그 말을 골랐는지는 보여 주지 않습니다." /></p>
          <p className="mt-4 text-sm text-ink-500">
            <T
              en="A passage counts as a law when it comes from the national law site and reads as a provision. Passages from other official sites count as agency texts. “A choice” means we think the plain word would fit the sentence; “a fixed name” means the word is part of a name or title."
              ko="국가법령정보센터에서 가져온 조문은 법령으로, 다른 공식 사이트의 구절은 기관 문서로 셉니다. ‘선택’은 우리말도 그 문장에 어울린다고 본 경우이고, ‘정해진 이름’은 이름이나 제목의 일부인 경우입니다."
            />
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/lexicon" className="text-link"><T en="All dictionary entries" ko="사전 전체 보기" /></Link>
            <Link href={`/lexicon/${next.slug}`} className="text-link">
              <T en="Next entry: " ko="다음 항목: " /><span lang="ko">{next.word}</span> “{next.english}”
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
