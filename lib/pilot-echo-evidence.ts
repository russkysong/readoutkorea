/**
 * Citations for the 14 pilot patterns, used by the evidence brief. They come
 * from `data/pattern-quote-bank.json`, so the brief and the pattern page quote
 * the same passages; deepfake-1 still has its own list.
 */
import patternQuoteBank from '@/data/pattern-quote-bank.json';
import { PILOT_PATTERN_IDS, type PilotPatternId, isKoreanPrimaryUrl } from './pilot-patterns';

export interface PilotCitation {
  side?: 'global' | 'korean';
  source: string;
  url: string;
  quote: string;
  quoteKo?: string;
}

/** Pattern ID → echo-record key in legacy mechanistic map */
const ECHO_KEY: Record<PilotPatternId, string> = {
  'cbdc-1': 'cbdc-001',
  'ai-1': 'ai-001',
  'deepfake-1': 'deepfake-1',
  'fatf-crypto-1': 'fatf-crypto-001',
  'oecd-beps-1': 'oecd-beps-001',
  'who-fctc-1': 'who-fctc-001',
  'imo-sulphur-1': 'imo-sulphur-001',
  'basel-banking-1': 'basel-banking-001',
  'imdrf-medical-1': 'imdrf-medical-001',
  'wco-safe-1': 'wco-safe-001',
  'oecd-crs-1': 'oecd-crs-001',
  'eu-ai-office-1': 'eu-ai-office-001',
  'automotive-cyber-1': 'automotive-cyber-001',
  'competition-pcpa-1': 'competition-pcpa-001',
};

const DEEPFAKE_CITATIONS: PilotCitation[] = [
    {
      source: 'EU AI Act (Regulation 2024/1689) · Article 50(2)',
      url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689',
      quote:
        'Article 50(2): Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content, shall ensure that the outputs of the AI system are marked in a machine-readable format and detectable as artificially generated or manipulated. Providers shall ensure their technical solutions are effective, interoperable, robust and reliable as far as this is technically feasible.',
    },
    {
      source: 'National Law Information Center · Act on Special Cases concerning Punishment of Sexual Violence Crimes',
      url: 'https://www.law.go.kr/lsInfoP.do?lsId=011187',
      quoteKo:
        '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌(법제처·경찰청 지침 확인). 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU AI법 Article 50 합성 미디어 표시 의무와 국내 형사·라벨링 이중 트랙을 형성합니다.',
      quote:
        '「인공지능기본법」 딥페이크 라벨링 의무 + 형법 개정(2024): 악의적 딥페이크 제작·유포 처벌. 제14조의2 2024 개정은 딥페이크 성적 영상물의 제작·유포·소지·시청을 형사처벌 대상으로 삼아 EU DSA·AI법의 합성 미디어 투명성·집행 논의와 평행하는 국내 조문 체계를 완성합니다.',
    },
  ];

type Passage = { text: string; ref?: string; url?: string };

function fromQuoteBank(id: PilotPatternId): PilotCitation[] {
  const pack = (patternQuoteBank as Record<string, { global: Passage[]; korean: Passage[] }>)[id];
  const cite = (side: 'global' | 'korean') => (q: Passage): PilotCitation => ({
    side,
    source: q.ref ?? '',
    url: q.url ?? '',
    quote: q.text,
    ...(side === 'korean' ? { quoteKo: q.text } : {}),
  });
  return [...pack.global.map(cite('global')), ...pack.korean.map(cite('korean'))];
}

export const PILOT_CITATIONS = Object.fromEntries(
  PILOT_PATTERN_IDS.map((id) => [id, id === 'deepfake-1' ? DEEPFAKE_CITATIONS : fromQuoteBank(id)]),
) as Record<PilotPatternId, PilotCitation[]>;

export function getPilotCitations(id: string): PilotCitation[] {
  if ((PILOT_PATTERN_IDS as readonly string[]).includes(id)) {
    return PILOT_CITATIONS[id as PilotPatternId];
  }
  return [];
}

export function getPilotEchoKey(id: PilotPatternId): string {
  return ECHO_KEY[id];
}

export function longestGlobalQuote(citations: PilotCitation[]): PilotCitation | null {
  const globals = citations.filter(c => (c.side ? c.side === 'global' : !isKoreanPrimaryUrl(c.url)) && c.quote.trim().length > 0);
  return globals.sort((a, b) => b.quote.length - a.quote.length)[0] ?? null;
}

export function longestKoreanQuote(citations: PilotCitation[]): PilotCitation | null {
  const koreans = citations.filter(c => c.side ? c.side === 'korean' : isKoreanPrimaryUrl(c.url));
  return koreans.sort((a, b) => (b.quoteKo ?? b.quote).length - (a.quoteKo ?? a.quote).length)[0] ?? null;
}