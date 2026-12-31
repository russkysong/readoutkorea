/** The six entries of the site menu. Every other page belongs to one of them. */
export interface NavEntry {
  href: string;
  label: string;
  labelKo: string;
  /** Name in the phone bar, where room is short. Entries without one are not in the bar. */
  phone?: string;
  phoneKo?: string;
  /** What the reader finds there. */
  note?: string;
  noteKo?: string;
  /** Other addresses whose pages sit under this entry. */
  covers?: string[];
}

export const PATTERN_COUNT = 569;
export const TIER_A_COUNT = 130;

export const NAV: NavEntry[] = [
  { href: '/', label: 'Home', labelKo: '홈', phone: 'Home', phoneKo: '홈', covers: ['/matrix'] },
  {
    href: '/tracker',
    label: 'All patterns',
    labelKo: '전체 패턴',
    phone: 'Patterns',
    phoneKo: '패턴',
    note: `Search all ${PATTERN_COUNT} cases`,
    noteKo: `${PATTERN_COUNT}건 검색`,
    covers: ['/pattern', '/gallery', '/laws', '/assembly', '/themes', '/diffusion', '/dossier', '/ask'],
  },
  { href: '/ledger', label: 'Strongest evidence', labelKo: '가장 강한 근거', note: `The ${TIER_A_COUNT} best supported`, noteKo: `근거가 확실한 ${TIER_A_COUNT}건`, covers: ['/insights'] },
  { href: '/forecast', label: 'Forecast', labelKo: '예측', phone: 'Forecast', phoneKo: '예측', note: 'What may come next', noteKo: '다음에 올 수 있는 것' },
  { href: '/lexicon', label: 'Dictionary', labelKo: '사전', phone: 'Dictionary', phoneKo: '사전', note: 'Borrowed words in policy', noteKo: '정책 속 외래어', covers: ['/glossary'] },
  {
    href: '/methodology',
    label: 'How we grade',
    labelKo: '등급 기준',
    phone: 'Grades',
    phoneKo: '등급',
    note: 'Tiers A to D',
    noteKo: 'A~D 등급',
    covers: ['/changelog', '/cite'],
  },
];

const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

export function currentEntry(pathname: string): NavEntry | undefined {
  return NAV.find((n) => pathname === n.href || [n.href, ...(n.covers ?? [])].some((base) => base !== '/' && under(pathname, base)));
}

/** Pages reached from Home and from search rather than from the menu. */
export const OTHER_PAGES = [
  { href: '/tracker?view=timeline', label: 'Timeline', labelKo: '연표', note: 'Each pair drawn from its global year to its Korean year.', noteKo: '글로벌 연도와 한국 연도를 이은 그림입니다.' },
  { href: '/dossier/ai-basic-act', label: 'AI Basic Act dossier', labelKo: '인공지능기본법 자료집', note: 'One statute followed through its sources.', noteKo: '법률 하나를 출처까지 따라갑니다.' },
  { href: '/changelog', label: 'Changelog', labelKo: '변경 로그', note: 'What changed, and when.', noteKo: '언제 무엇이 바뀌었는지 봅니다.' },
] as const;

/** Dictionary entries, for search. Kept apart from lib/dictionary, which loads the whole quote bank. */
export const DICTIONARY_PAGES = [
  { href: '/lexicon/global', label: '글로벌 “global”', labelKo: '글로벌 “global”', note: 'Dictionary entry: a borrowed word and its plain Korean alternatives.', noteKo: '사전 항목: 외래어와 우리말 표현입니다.' },
  { href: '/lexicon/infrastructure', label: '인프라 “infrastructure”', labelKo: '인프라 “infrastructure”', note: 'Dictionary entry: a borrowed word and its plain Korean alternative.', noteKo: '사전 항목: 외래어와 우리말 표현입니다.' },
  { href: '/lexicon/monitoring', label: '모니터링 “monitoring”', labelKo: '모니터링 “monitoring”', note: 'Dictionary entry: a borrowed word and its plain Korean alternatives.', noteKo: '사전 항목: 외래어와 우리말 표현입니다.' },
  { href: '/lexicon/consulting', label: '컨설팅 “consulting”', labelKo: '컨설팅 “consulting”', note: 'Dictionary entry: a borrowed word and its plain Korean alternatives.', noteKo: '사전 항목: 외래어와 우리말 표현입니다.' },
] as const;
