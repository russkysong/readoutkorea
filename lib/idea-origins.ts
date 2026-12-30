import { ECHO_CATEGORIES } from '@/lib/echo-categories';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { ministryOf, OTHER_FAMILY, originFamily } from '@/lib/provenance-taxonomy';

/** Column order follows the topics each body leads, so the large circles fall along a diagonal. */
export const BODY_COLUMNS = [
  { key: 'UN', en: 'UN', ko: '유엔' },
  { key: 'EU', en: 'EU', ko: '유럽연합' },
  { key: 'OECD', en: 'OECD', ko: 'OECD' },
  { key: 'Financial', en: 'Finance', ko: '금융' },
  { key: 'WHO', en: 'Health (WHO)', ko: '보건 (WHO)' },
  { key: 'Food & Ag', en: 'Food', ko: '식품' },
  { key: 'Sport', en: 'Sport', ko: '스포츠' },
  { key: 'Energy', en: 'Energy', ko: '에너지' },
  { key: 'Transport', en: 'Transport', ko: '교통' },
  { key: 'Security', en: 'Security', ko: '안보' },
  { key: 'Standards', en: 'Technical standards', ko: '기술 표준' },
  { key: 'Trade & Customs', en: 'Trade', ko: '무역' },
  { key: 'ILO', en: 'Labour (ILO)', ko: '노동 (ILO)' },
  { key: OTHER_FAMILY, en: 'Other', ko: '기타' },
] as const;

/** UN, EU and OECD work across topics; the rest have one field each. */
export const BROAD_BODIES = 3;

const COLUMN_KEYS = new Set<string>(BODY_COLUMNS.map((b) => b.key));

export interface BodyRow {
  id: string;
  en: string;
  /** A second English name, shown in brackets. */
  common?: string;
  ko: string;
  total: number;
  cells: Map<string, EnrichedPattern[]>;
  /** The one named body with the most patterns, or null when it ties or "Other" is larger. */
  main: string | null;
}

export interface BodyGridData {
  rows: BodyRow[];
  max: number;
  included: number;
  total: number;
}

type RowLabel = Pick<BodyRow, 'id' | 'en' | 'common' | 'ko'>;

const REST = 'other';

function mainBody(cells: BodyRow['cells']): string | null {
  const [first, second] = [...cells].sort((a, b) => b[1].length - a[1].length);
  const leads = first && first[1].length > 1 && first[1].length > (second?.[1].length ?? 0);
  return leads && first[0] !== OTHER_FAMILY ? first[0] : null;
}

/** Counts each pattern once, under its row and the first global body it names. The row "other" comes last. */
function bodyGrid(patterns: EnrichedPattern[], rowOf: (p: EnrichedPattern) => RowLabel | null): BodyGridData {
  const byId = new Map<string, BodyRow>();
  for (const p of patterns) {
    const label = p.echoOrigin[0] ? rowOf(p) : null;
    if (!label) continue;
    let row = byId.get(label.id);
    if (!row) byId.set(label.id, (row = { ...label, total: 0, cells: new Map(), main: null }));
    const family = originFamily(p.echoOrigin[0]);
    const key = COLUMN_KEYS.has(family) ? family : OTHER_FAMILY;
    const cell = row.cells.get(key);
    if (cell) cell.push(p);
    else row.cells.set(key, [p]);
    row.total += 1;
  }

  const rows = [...byId.values()].sort((a, b) => Number(a.id === REST) - Number(b.id === REST) || b.total - a.total);
  for (const r of rows) r.main = r.id === REST ? null : mainBody(r.cells);
  return {
    rows,
    max: Math.max(1, ...rows.flatMap((r) => [...r.cells.values()].map((c) => c.length))),
    included: rows.reduce((n, r) => n + r.total, 0),
    total: patterns.length,
  };
}

const TOPICS = new Map<string, RowLabel>(ECHO_CATEGORIES.map((c) => [c.id, { id: c.id, en: c.labelEn, ko: c.labelKo }]));

export function topicGrid(patterns: EnrichedPattern[] = enrichedPatterns): BodyGridData {
  return bodyGrid(patterns, (p) => TOPICS.get(p.echoCategory) ?? null);
}

/** Ministries with fewer patterns than this share the last row. */
export const MINISTRY_ROW_MIN = 8;

export function ministryGrid(patterns: EnrichedPattern[] = enrichedPatterns): BodyGridData {
  const counts = new Map<string, number>();
  for (const p of patterns) {
    const m = p.echoOrigin[0] ? ministryOf(p.koreanAgency[0] ?? '') : null;
    if (m) counts.set(m.ko, (counts.get(m.ko) ?? 0) + 1);
  }
  return bodyGrid(patterns, (p) => {
    const m = ministryOf(p.koreanAgency[0] ?? '');
    if (!m) return null;
    return (counts.get(m.ko) ?? 0) >= MINISTRY_ROW_MIN
      ? { id: m.ko, ...m }
      : { id: REST, en: 'Other agencies', ko: '그 밖의 기관' };
  });
}
