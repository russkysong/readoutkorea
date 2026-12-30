/**
 * Shared aggregation layer for the Provenance Flow and Origin×Ministry views.
 *
 * The raw corpus has ~167 distinct origin strings (with duplicate parenthetical
 * variants like `OECD` vs `OECD (Organisation…)`) and ~215 agency strings.
 * That is far too many axes to read, so both views collapse them here into a
 * small, stable set of origin families + Korean ministries.
 *
 * Ordered keyword map, first match wins — not a fuzzy matcher.
 * Tune the FAMILY table if a real variant lands in "Other" more than it should;
 * `originFamilyTail()` reports how much is being bucketed away.
 */

import { ECHO_CATEGORIES } from '@/lib/echo-categories';
import { ministryName } from '@/lib/ministry-names';

/** Strip parenthetical variants: `OECD (Organisation…)` → `OECD`. */
function stripParen(raw: string): string {
  return raw.replace(/\s*\([^)]*\)/g, '').trim();
}

// ── Origin families ─────────────────────────────────────────
// Each family matches if the paren-stripped, upper-cased origin contains any of
// its keywords. Order matters (first match wins), so put specific bodies that
// would otherwise be swallowed by a broader keyword earlier.

export const OTHER_FAMILY = 'Other';

interface Family {
  key: string;
  keywords: string[];
}

const FAMILIES: Family[] = [
  { key: 'WHO', keywords: ['WHO', 'WORLD HEALTH'] },
  { key: 'ILO', keywords: ['ILO', 'LABOUR ORGANIZATION'] },
  { key: 'Food & Ag', keywords: ['CODEX', 'FAO'] },
  { key: 'UN', keywords: ['UN', 'UNITED NATIONS', 'UNESCO', 'UNFCCC', 'UNDRR', 'UNEP', 'UNODC', 'UNHCR', 'OHCHR', 'UNICEF', 'UNCTAD', 'IPCC', 'UNCITRAL', 'UNECE', 'UNOOSA', 'WMO', 'UNDRIP', 'UNCLOS', 'BBNJ', 'CBD', 'CAT', 'CRC', 'CRPD', 'UNCAC', 'UNTOC', 'STOCKHOLM CONVENTION', 'ROTTERDAM CONVENTION', 'PARIS AGREEMENT', 'ARMS TRADE TREATY', 'CONVENTION AGAINST TORTURE', 'CONVENTION ON THE RIGHTS', 'DISCRIMINATION AGAINST WOMEN', 'SALE OF CHILDREN'] },
  { key: 'OECD', keywords: ['OECD', 'G20'] },
  { key: 'EU', keywords: ['EU', 'EUROPEAN'] },
  { key: 'Financial', keywords: ['BIS', 'FSB', 'BCBS', 'BASEL', 'IOSCO', 'IAIS', 'NGFS', 'CPMI', 'FATF', 'IMF', 'WORLD BANK', 'IBRD', 'ISSB', 'IFRS'] },
  { key: 'Trade & Customs', keywords: ['WTO', 'WCO'] },
  { key: 'Transport', keywords: ['IMO', 'ICAO'] },
  { key: 'Standards', keywords: ['ITU', 'ISO', 'IEC', 'WIPO'] },
  { key: 'Energy', keywords: ['IEA', 'IRENA'] },
  { key: 'Security', keywords: ['IAEA', 'OPCW', 'MTCR', 'NATO', 'CCDCOE', 'WASSENAAR'] },
  { key: 'Sport', keywords: ['WADA'] },
  { key: 'US / Alliance', keywords: ['US', 'USTR'] },
];

/** Display order for rows/columns (families with no data are dropped by callers). */
export const FAMILY_ORDER: string[] = [...FAMILIES.map((f) => f.key), OTHER_FAMILY];

/** Bucket a raw origin string into one of the families (or "Other"). */
export function originFamily(raw: string): string {
  if (!raw) return OTHER_FAMILY;
  const s = stripParen(raw).toUpperCase();
  const tokens = s.split(/[^A-Z0-9]+/).filter(Boolean);
  for (const fam of FAMILIES) {
    for (const kw of fam.keywords) {
      // Multi-word keyword → substring; single token → exact token match so
      // "UN" doesn't swallow "UNI-PASS" and "US" doesn't swallow "USTR"'s bucket.
      if (kw.includes(' ')) {
        if (s.includes(kw)) return fam.key;
      } else if (tokens.includes(kw)) {
        return fam.key;
      }
    }
  }
  return OTHER_FAMILY;
}

// ── Korean ministries ───────────────────────────────────────

/** Ministries renamed or succeeded in the 2025–26 reorganisation, old name to current name. */
const SUCCESSOR: Record<string, string> = {
  '환경부': '기후에너지환경부',
  '산업통상자원부': '산업통상부',
  '기획재정부': '재정경제부',
  '여성가족부': '성평등가족부',
  '방송통신위원회': '방송미디어통신위원회',
  '특허청': '지식재산처',
};

export interface Ministry {
  /** Translated directly from the Korean name. */
  en: string;
  /** The name used in English, when it differs. */
  common?: string;
  ko: string;
}

/** Normalize a raw agency string to the ministry's current name. Compound entries
 *  ("금융위원회 / 금융감독원") collapse to their lead agency. Empty raw → null. */
export function ministryOf(raw: string): Ministry | null {
  if (!raw) return null;
  const lead = stripParen(raw.split('/')[0]);
  if (!lead) return null;
  const ko = SUCCESSOR[lead] ?? lead;
  return { en: ko, ...ministryName(ko), ko };
}

// ── Domains (echoCategory) ──────────────────────────────────

export function domainLabel(category: string, isEnglish: boolean): string {
  const topic = ECHO_CATEGORIES.find((c) => c.id === category);
  if (!topic) return isEnglish ? 'Other' : '기타';
  return isEnglish ? topic.labelEn : topic.labelKo;
}
