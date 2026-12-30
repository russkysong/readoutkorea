'use client';

import { Fragment, useMemo, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { BODY_COLUMNS, BROAD_BODIES, ministryGrid, topicGrid, type BodyGridData } from '@/lib/idea-origins';

const LARGEST = 54;
const COUNT_FITS_INSIDE = 20;

type Text = { en: string; ko: string };

function BodyGrid({ data, caption, rowWord, note }: {
  data: BodyGridData;
  caption: Text;
  rowWord: Text;
  note: Text;
}) {
  const { isEnglish } = useLocale();
  const { rows, max } = data;
  const [sel, setSel] = useState<{ row: string; body: string } | null>(null);

  const diameter = (n: number) => LARGEST * Math.sqrt(n / max);
  const name = (x: Text) => (isEnglish ? x.en : x.ko);
  const patternCount = (n: number) => (isEnglish ? `${n} ${n === 1 ? 'pattern' : 'patterns'}` : `패턴 ${n}개`);
  const isSelected = (row: string, body: string) => sel?.row === row && sel.body === body;
  const pick = (row: string, body: string) => setSel(isSelected(row, body) ? null : { row, body });

  const openList = (rowId: string) => {
    const row = rows.find((r) => r.id === rowId);
    const body = BODY_COLUMNS.find((b) => b.key === sel?.body);
    if (sel?.row !== rowId || !row || !body) return null;
    return (
      <div className="pb-8 pt-3">
        <p className="text-sm text-ink-500">{name(row)}: {name(body)}</p>
        <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {row.cells.get(body.key)?.map((p) => (
            <li key={p.id} className="border-b border-ink-800 py-3">
              <Link href={`/pattern/${p.id}`} className="text-sm font-medium leading-snug text-ink-100 hover:underline underline-offset-4">
                {p.echoTitle || p.topic}
              </Link>
              <p className="mt-0.5 text-sm text-ink-500 line-clamp-2">{isEnglish ? p.globalText : p.koreanText}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div>
      <table className="hidden w-full table-fixed border-collapse xl:table">
        <caption className="sr-only">{name(caption)}</caption>
        <colgroup>
          <col className="w-[15rem]" />
          {BODY_COLUMNS.map((b) => <col key={b.key} />)}
        </colgroup>
        <thead className="text-sm text-ink-500">
          <tr>
            <td />
            <th scope="colgroup" colSpan={BROAD_BODIES} className="pb-2 font-normal">{isEnglish ? 'Work on many topics' : '여러 주제를 다룸'}</th>
            <th scope="colgroup" colSpan={BODY_COLUMNS.length - BROAD_BODIES} className="border-l border-ink-800 pb-2 font-normal">
              {isEnglish ? 'Work mainly in one field' : '주로 한 분야를 다룸'}
            </th>
          </tr>
          <tr className="border-b border-ink-700">
            <td />
            {BODY_COLUMNS.map((b, i) => (
              <th key={b.key} scope="col" className={`px-0.5 pb-2 align-bottom text-xs font-normal leading-tight ${i === BROAD_BODIES ? 'border-l border-ink-800' : ''}`}>
                {name(b)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <Fragment key={r.id}>
            <tr className="border-b border-ink-900">
              <th scope="row" className="py-2 pr-3 text-left text-sm font-medium leading-tight text-ink-100">
                {name(r)}
                {isEnglish && r.common && <span className="mt-0.5 block text-xs font-normal text-ink-500">({r.common})</span>}
              </th>
              {BODY_COLUMNS.map((b, i) => {
                const n = r.cells.get(b.key)?.length ?? 0;
                const d = diameter(n);
                const main = r.main === b.key;
                const on = isSelected(r.id, b.key);
                return (
                  <td key={b.key} className={`h-14 p-0 ${i === BROAD_BODIES ? 'border-l border-ink-800' : ''}`}>
                    {n > 0 && (
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-label={`${name(r)}, ${name(b)}: ${patternCount(n)}`}
                        title={`${name(r)}, ${name(b)}: ${patternCount(n)}`}
                        onClick={() => pick(r.id, b.key)}
                        className="relative flex h-14 w-full items-center justify-center text-xs font-mono-num"
                      >
                        <span
                          className={`flex shrink-0 items-center justify-center rounded-full ${main ? 'bg-signal-primary text-ink-950' : 'bg-ink-800 text-ink-100'} ${on ? 'outline outline-2 outline-offset-2 outline-ink-100' : ''}`}
                          style={{ width: d, height: d }}
                        >
                          {d >= COUNT_FITS_INSIDE && n}
                        </span>
                        {d < COUNT_FITS_INSIDE && <span className="absolute text-ink-500" style={{ left: `calc(50% + ${d / 2 + 4}px)` }}>{n}</span>}
                      </button>
                    )}
                  </td>
                );
              })}
            </tr>
            {sel?.row === r.id && (
              <tr className="border-b border-ink-700">
                <td colSpan={BODY_COLUMNS.length + 1}>{openList(r.id)}</td>
              </tr>
            )}
            </Fragment>
          ))}
        </tbody>
      </table>

      <ul className="ruled xl:hidden">
        {rows.map((r) => {
          const top = BODY_COLUMNS.flatMap((b) => {
            const n = r.cells.get(b.key)?.length ?? 0;
            return n ? [{ b, n }] : [];
          }).sort((x, y) => y.n - x.n).slice(0, 3);
          return (
            <li key={r.id} className="py-4">
              <h3 className="font-medium text-ink-100">
                {name(r)}
                {isEnglish && r.common && <span className="block text-sm font-normal text-ink-500">({r.common})</span>}
              </h3>
              {top.map(({ b, n }) => (
                <button
                  key={b.key}
                  type="button"
                  aria-expanded={isSelected(r.id, b.key)}
                  onClick={() => pick(r.id, b.key)}
                  className="grid min-h-[44px] w-full grid-cols-[8.5rem_minmax(0,1fr)_2rem] items-center gap-x-3 text-left text-sm"
                >
                  <span className={isSelected(r.id, b.key) ? 'font-semibold text-ink-100' : 'text-ink-400'}>{name(b)}</span>
                  <span className={`h-3 rounded-r-sm ${r.main === b.key ? 'bg-signal-primary' : 'bg-ink-800'}`} style={{ width: `${(100 * n) / max}%` }} />
                  <span className="text-right text-ink-100 font-mono-num">{n}</span>
                </button>
              ))}
              {openList(r.id)}
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-sm text-ink-500">
        {name(note)}
        <span className="xl:hidden">{isEnglish ? ` The three largest are shown for each ${rowWord.en}.` : ` ${rowWord.ko}마다 가장 많은 세 곳을 보여줍니다.`}</span>
      </p>
    </div>
  );
}

export function IdeaOrigins() {
  const data = useMemo(() => topicGrid(), []);
  return (
    <BodyGrid
      data={data}
      caption={{ en: 'Patterns by topic and global body', ko: '주제와 국제기구별 패턴 수' }}
      rowWord={{ en: 'topic', ko: '주제' }}
      note={{
        en: `${data.included} of ${data.total} patterns name a global body. Each is counted once, under the first body it names.`,
        ko: `${data.total}건 중 ${data.included}건에 국제기구가 적혀 있습니다. 패턴마다 처음 적힌 기구로 한 번만 셉니다.`,
      }}
    />
  );
}

export function MinistryOrigins() {
  const data = useMemo(() => ministryGrid(), []);
  return (
    <BodyGrid
      data={data}
      caption={{ en: 'Patterns by Korean ministry and global body', ko: '한국 부처와 국제기구별 패턴 수' }}
      rowWord={{ en: 'ministry', ko: '부처' }}
      note={{
        en: `${data.included} of ${data.total} patterns name both a global body and a Korean agency. Each is counted once, under the first of each. Ministries renamed in 2025 and 2026 appear under their current name. Names are translated directly from Korean, with the common English name in brackets where it differs.`,
        ko: `${data.total}건 중 ${data.included}건에 국제기구와 한국 기관이 모두 적혀 있습니다. 패턴마다 처음 적힌 기구와 기관으로 한 번만 셉니다. 2025~2026년에 이름이 바뀐 부처는 지금 이름으로 표시합니다.`,
      }}
    />
  );
}
