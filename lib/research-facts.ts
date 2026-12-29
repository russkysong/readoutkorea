/**
 * The solid research basis, derived at build time so nothing here can drift:
 * corpus figures come from the same summary modules the Ledger renders
 * (firstMoverSummary / namedInitiatorSummary), and the external studies are
 * fixed citations whose URLs are asserted against docs/SOURCES.md.
 *
 * The homepage teaser renders these; tests keep the numbers and citations honest.
 */

import { firstMoverSummary, type FirstMoverSummary } from '@/lib/first-mover';
import { namedInitiatorSummary } from '@/lib/named-initiator';
import { themeClusterStats } from '@/lib/theme-clusters';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

export interface ResearchCitation {
  /** Author(s) and year, as cited on the site. */
  label: string;
  labelKo: string;
  /** Full title. */
  title: string;
  /** The claim this study backs — the fact, in one sentence. */
  supports: string;
  supportsKo: string;
  url: string;
}

export interface ResearchFacts {
  /** Named external studies the homepage leans on. */
  citations: ResearchCitation[];
  /** Median first-mover lag in years (corpus-derived; null when nothing is computable). */
  medianLagYears: number | null;
  /** Patterns with a computable lag. */
  lagged: number;
  /** Corpus size. */
  total: number;
  /** Patterns whose tier-A grade carries a named initiator (strongest evidence, measured). */
  tierAWithInitiator: number;
  /** Tier-A corpus patterns. */
  tierAPatterns: number;
  /** Named programs / intermediary actors surfaced in the record. */
  programs: number;
  intermediaries: number;
  /** Theme clusters partitioning the corpus. */
  clusters: number;
  /** The full first-mover summary, for the teaser's sub-figures. */
  firstMover: FirstMoverSummary;
}

/**
 * Fixed citations. Only studies whose URLs appear in docs/SOURCES.md or
 * are canonical journal links the corpus already cites; every one of them
 * backs a measured corpus fact, not a vibe.
 */
const CITATIONS: ResearchCitation[] = [
  {
    label: 'Kelly (2008)',
    labelKo: 'Kelly (2008)',
    title: 'The Matrix of Human Rights Governance Networks (Fed. Society Review)',
    supports: 'The ten-network framework the corpus is organised by; each network carries dated Korean evidence here.',
    supportsKo: '코퍼스가 정리한 10개 네트워크 틀; 각 네트워크에 연도 있는 한국 근거가 붙어 있음.',
    url: 'https://fedsoc.org/fedsoc-review/the-matrix-of-human-rights-governance-networks',
  },
  {
    label: 'Lee & Strang (2006)',
    labelKo: 'Lee & Strang (2006)',
    title: 'The International Diffusion of Public-Sector Downsizing (International Organization 60(4))',
    supports: 'Diffusion across OECD states is measurable — the same measurement this corpus applies to global-to-Korean adoption.',
    supportsKo: 'OECD 국가 간 확산은 측정 가능 — 이 코퍼스가 글로벌→한국 도입에 쓰는 바로 그 측정.',
    url: 'https://doi.org/10.1017/s0020818306060292',
  },
  {
    label: 'Haas (1992)',
    labelKo: 'Haas (1992)',
    title: 'Epistemic Communities and International Policy Coordination (International Organization 46(1))',
    supports: 'Named epistemic intermediaries carry norms between global and domestic policy — the initiators this record names.',
    supportsKo: '명명된 지식 중개자가 글로벌↔국내 정책 사이 규범을 운반 — 이 기록이 이름 붙인 시작 주체.',
    url: 'https://doi.org/10.1017/S0020818300001442',
  },
  {
    label: 'Golder & Mina (2021)',
    labelKo: 'Golder & Mina (2021)',
    title: 'Policy Diffusion Research — a canonical survey (Journal of Policy Analysis and Management)',
    supports: 'The learned-mechanism taxonomy of diffusion methods; this corpus grades which mechanism each adoption ran on.',
    supportsKo: '확산 방법의 학습 메커니즘 분류 — 이 코퍼스는 각 수용이 어떤 메커니즘으로 움직였는지 등급을 깁니다.',
    url: 'https://doi.org/10.1002/pam.22339',
  },
];

export function researchFacts(): ResearchFacts {
  const fm = firstMoverSummary();
  const ni = namedInitiatorSummary();
  const tc = themeClusterStats();
  return {
    citations: CITATIONS,
    medianLagYears: fm.medianLag,
    lagged: fm.withLag,
    total: enrichedPatterns.length,
    tierAWithInitiator: ni.tierAWith,
    tierAPatterns: ni.tierAPatterns,
    programs: ni.programs.length,
    intermediaries: ni.intermediaries.length,
    clusters: tc.clusters.length,
    firstMover: fm,
  };
}

/**
 * The homepage figures line, derived — used by the teaser section.
 * Every number here is computed from the corpus, never hand-edited.
 */
export function researchHeadline(facts: ResearchFacts) {
  return {
    medianLagYears: facts.medianLagYears,
    laggedOfTotal: `${facts.lagged} / ${facts.total}`,
    tierAWithInitiator: `${facts.tierAWithInitiator} / ${facts.tierAPatterns}`,
    programs: facts.programs,
    intermediaries: facts.intermediaries,
    clusters: facts.clusters,
  };
}