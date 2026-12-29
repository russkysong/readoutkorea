/**
 * lib/korean-response.ts — the Korean side of the ledger: WHO answered each
 * global standard. The corpus already records `koreanAgency` on 473/572
 * patterns, but 112 raw label strings split one institution's counts across
 * several rows. This module collapses them the way origin-normalize.ts does
 * on the global side (paren-strip, compound-lead → canonical agency), derives
 * the ministry-level scoreboard, and keeps the raw-census tail honest.
 *
 * Every count is derived from the enriched pack, so `npm run check-data`
 * catches drift and no data file needs hand-editing.
 */

import patternTemporal from '@/data/pattern-temporal.json';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';

type TemporalRow = { globalYear?: number; koreanYear?: number };
const TEMPORAL = patternTemporal as Record<string, TemporalRow>;

// ── Agency families ─────────────────────────────────────────
// Same shape as lib/origin-normalize.ts: paren-strip, then substring match
// against the lead agency; first family wins. Order matters — specific bodies
// that a broader keyword would swallow come earlier. Keywords are Korean
// substrings of the raw agency label (e.g. '보건복지' matches '보건복지부').

interface AgencyFamily {
  key: string;
  ko: string;
  en: string;
  keywords: string[];
}

export const OTHER_AGENCY_FAMILY = 'other';

const FAMILIES: AgencyFamily[] = [
  { key: 'financial', ko: '금융·통화', en: 'Financial & central bank', keywords: ['금융감독원', '금융위원회', '금융소비자', '금융결제원', '금융연수원', '한국은행', '한국거래소', '증권선물', '보험연구원', '예금보험공사', '신용관리'] },
  { key: 'tax', ko: '국세·관세', en: 'Tax & customs', keywords: ['국세청', '관세청', '조세평가분류원', '조세재정연구원', '조세정책연구원', '관세평가분류원', '조세'] },
  { key: 'budget', ko: '기획재정', en: 'Economy & finance', keywords: ['기획재정부'] },
  { key: 'central-admin', ko: '행안·지자체', en: 'Interior & local government', keywords: ['행정안전부', '안전행정부', '지자체', '수어교육원', '중앙행정'] },
  { key: 'land-transport', ko: '국토·교통·해양', en: 'Land, transport & marine', keywords: ['국토교통', '국토연구', '국토정책', '토지', '도로교통', '건설기술', '건설', '교통안전', '교통연구원', '물류', '항공', '해양수산', '수산연구원', '수산', '어업', '어촌', '해양환경공단', '해양환경관리공단', '해양', '항만', '선원', '지질자원', '지질연구원', '지질', '한국교통'] },
  { key: 'health', ko: '보건복지', en: 'Health & welfare', keywords: ['보건복지부', '복지부', '질병관리', '식품의약품', '식약처', '의약품', '의약', '건강보험', '국민연금', '국민건강', '건강', '보건의료', '보훈', '한방', '출산', '아동', '여성가족', '여가부', '백신', '혈액', '인체조직', '보건산업', '첨단'] },
  { key: 'labor', ko: '고용노동', en: 'Employment & labor', keywords: ['고용노동부', '노동부', '고용노동', '고용', '근로', '직업', '안전보건', '산업안전', '고용보험', '노동위', '임금', '最低工资'] },
  { key: 'education', ko: '교육·학술', en: 'Education', keywords: ['교육부', '교육개발원', '교육', '초등', '중등', '고등', '대학교', '대학원', '직업교육', '직업능력', '특수교육', '평생교육', '수어', '국어원', '한류'] },
  { key: 'science-ict', ko: '과기정통·표준', en: 'Science, ICT & standards', keywords: ['과학기술정보통신부', '과기정통', '정보통신', '전파', '지능정보', '한국지능정보사회', '정보보호', '한국정보화', '지식경제부', '지식재산', '특허청', '특허', '지재', '한국표준', '표준과학', '표준', '知识产权'] },
  { key: 'climate-env', ko: '기후·환경', en: 'Climate & environment', keywords: ['기후에너지', '환경부', '환경공단', '환경정책', '환경', '기후위성', '기후', '대기', '물환경', '수질', '토양', '생태', '생물다양성', '생물', '산림', '임업', '수목원', '국가생물', '한반도', '기상', '재난', '소방', '구조', '한국물환경'] },
  { key: 'energy-industry', ko: '에너지·산업·중기', en: 'Energy, industry & SMEs', keywords: ['에너지', '석유', '광업', '광물', '자원', '산업통상', '산업기술', '산업연수', '산업안전', '통상', '무역', '기전', '기계', '조선', '중소벤처', '중소기업', '벤처', '창업', '소호'] },
  { key: 'defense', ko: '국방', en: 'National defense', keywords: ['국방', '병역', '방위사업', '방위', '전투', '군사', '해병', '해군', '공군', '육군', '전력'] },
  { key: 'justice', ko: '법무·사법', en: 'Justice', keywords: ['법무부', '법무', '검찰', '법제처', '법제', '헌법재판소', '변호', '출입국', '교정', '소년', '법원', '사법', '국제결혼', '결혼이주', '이주'] },
  { key: 'trade-competition', ko: '공정거래', en: 'Fair trade', keywords: ['공정거래위원회', '공정거래', '거래위원회'] },
  { key: 'culture', ko: '문화관광', en: 'Culture & tourism', keywords: ['문화체육관광', '문화재', '국가유산', '유산', '문화예술', '예술', '관광', '기록원', '기록', '출판', '만화', '영화', '영상', '공연', '박물관', '미술', '국어', '세종', '체육', '아리랑', '전통', '무형유산'] },
  { key: 'foreign', ko: '외교·개발', en: 'Foreign affairs & aid', keywords: ['외교부', '외교', '통일부', '통일', '재외공관', '재외', '국제개발', '무상', 'ODA', '원조', '개발협력', '다자'] },
  { key: 'national', ko: '국가·감사·인사', en: 'State, audit & personnel', keywords: ['국무총리', '국무조정실', '국무회의', '국무', '대통령', '비서실', '감사원', '감사', '선거관리', '선관위', '국정원', '국가정보원', '헌법', '규제', '인사', '인적자원', '인재개발', '정부세종', '홍보', '포상', '직장'] },
];

function stripParen(raw: string): string {
  return raw.replace(/\s*\([^)]*\)/g, '').trim();
}

/** The agency family a raw `koreanAgency` string belongs to (first match wins). */
export function agencyFamily(raw: string): string {
  if (!raw) return OTHER_AGENCY_FAMILY;
  const s = stripParen(raw);
  for (const fam of FAMILIES) {
    for (const kw of fam.keywords) {
      if (s.includes(kw)) return fam.key;
    }
  }
  return OTHER_AGENCY_FAMILY;
}

/** Bilingual family label; unknown key → Other. */
export function agencyFamilyLabel(familyKey: string, isEnglish: boolean): string {
  if (familyKey === OTHER_AGENCY_FAMILY) return isEnglish ? 'Other agencies' : '기타 기관';
  const fam = FAMILIES.find((f) => f.key === familyKey);
  if (!fam) return isEnglish ? 'Other agencies' : '기타 기관';
  return isEnglish ? fam.en : fam.ko;
}

// ── Summary derivation ──────────────────────────────────────

export interface AgencyRow {
  /** Canonical Korean agency name (lead of the raw label, paren-stripped). */
  agency: string;
  /** Patterns naming this agency as the Korean responder (lead agency). */
  patternCount: number;
  /** Of those, how many are tier A (the headline evidence). */
  tierA: number;
  /** Patterns where the Korean record predates the global one (temporal pack). */
  koreaFirst: number;
  /** Earliest dated Korean year among the patterns naming this agency. */
  earliestKoreanYear: number | null;
  /** Up to three example pattern ids. */
  examples: string[];
}

export interface KoreanResponseSummary {
  /** Patterns with any `koreanAgency` recorded. */
  withAgency: number;
  /** Corpus size. */
  corpus: number;
  /** Raw label strings the corpus carries (the fragmentation figure). */
  rawLabels: number;
  /** Distinct canonical agencies. */
  canonicalAgencies: number;
  /** Tier-A patterns with a named Korean responder. */
  tierAWithAgency: number;
  /** Tier-A patterns in the corpus. */
  tierATotal: number;
  /** Agency rows: count desc, then earliest year asc, then name asc. */
  agencies: AgencyRow[];
  /** Family rows: patternCount desc. */
  families: Array<{ key: string; patternCount: number; agencies: number }>;
}

/** Corpus-wide "who answered" summary for the ledger and tests. */
export function koreanResponseSummary(
  patterns: EnrichedPattern[] = enrichedPatterns,
): KoreanResponseSummary {
  interface Row extends AgencyRow {
    years: number[];
  }
  const agencies = new Map<string, Row>();
  const families = new Map<string, { patternCount: number; agencies: Set<string> }>();
  let withAgency = 0;
  let tierAWithAgency = 0;
  let tierATotal = 0;
  const rawLabels = new Set<string>();

  for (const p of patterns) {
    const tierA = p.confidenceTier === 'A';
    if (tierA) tierATotal++;
    for (const raw of p.koreanAgency ?? []) {
      if (raw.trim()) rawLabels.add(raw);
    }
    const lead = p.koreanAgency?.[0]?.trim();
    if (!lead) continue;
    withAgency++;
    if (tierA) tierAWithAgency++;

    const canonical = stripParen(lead.split('/')[0]);
    const row: Row = agencies.get(canonical) ?? {
      agency: canonical,
      patternCount: 0,
      tierA: 0,
      koreaFirst: 0,
      earliestKoreanYear: null,
      examples: [],
      years: [],
    };
    row.patternCount++;
    if (tierA) row.tierA++;
    const ky = typeof TEMPORAL[p.id]?.koreanYear === 'number' ? TEMPORAL[p.id]!.koreanYear! : null;
    if (ky !== null) {
      row.years.push(ky);
      if (row.earliestKoreanYear === null || ky < row.earliestKoreanYear) row.earliestKoreanYear = ky;
    }
    // Korea-first: the temporal pack says the Korean record precedes the global one.
    const gy = typeof TEMPORAL[p.id]?.globalYear === 'number' ? TEMPORAL[p.id]!.globalYear! : null;
    if (ky !== null && gy !== null && ky < gy) row.koreaFirst++;
    if (row.examples.length < 3 && !row.examples.includes(p.id)) row.examples.push(p.id);
    agencies.set(canonical, row);

    const famKey = agencyFamily(lead);
    const famRow = families.get(famKey) ?? { patternCount: 0, agencies: new Set<string>() };
    famRow.patternCount++;
    famRow.agencies.add(canonical);
    families.set(famKey, famRow);
  }

  const rows: AgencyRow[] = [...agencies.values()]
    .map(({ years: _years, ...r }) => r)
    .sort(
      (a, b) =>
        b.patternCount - a.patternCount ||
        (a.earliestKoreanYear ?? 9999) - (b.earliestKoreanYear ?? 9999) ||
        a.agency.localeCompare(b.agency),
    );

  const famRows = [...families.entries()]
    .map(([key, v]) => ({ key, patternCount: v.patternCount, agencies: v.agencies.size }))
    .sort((a, b) => b.patternCount - a.patternCount || a.key.localeCompare(b.key));

  return {
    withAgency,
    corpus: patterns.length,
    rawLabels: rawLabels.size,
    canonicalAgencies: rows.length,
    tierAWithAgency,
    tierATotal,
    agencies: rows,
    families: famRows,
  };
}