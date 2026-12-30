type Route = { key: string; ko: string; match: string[] };

const ROUTES: Route[] = [
  { key: 'Learning from other countries', ko: '다른 나라에서 배우기', match: ['policy learning', 'comparative mapping'] },
  { key: 'Shared standards', ko: '공통 표준', match: ['standard-setting', 'international standards'] },
  { key: 'Ideas spreading', ko: '생각의 확산', match: ['norm diffusion', 'norm cascade'] },
  { key: 'Copying other countries', ko: '다른 나라 따라 하기', match: ['regulatory emulation', 'emulation', 'institutional emulation', 'regulatory competition'] },
  { key: 'Outside pressure', ko: '외부 압력', match: ['coercion via standards', 'coercive harmonization', 'coercive alignment', 'market pressure'] },
  { key: 'Expert networks', ko: '전문가 네트워크', match: ['epistemic community', 'transnational networks', 'institutional monitoring'] },
  { key: 'Treaties and courts', ko: '조약·법원', match: ['treaty pressure', 'treaty-driven alignment', 'legal harmonization', 'judicial dialogue'] },
];

const find = (raw: string) => ROUTES.find((r) => r.match.includes(raw.toLowerCase()));

/** The plain route name for a recorded influence mechanism, or "Other". */
export function influenceRoute(raw: string): { key: string; ko: string } {
  const r = find(raw);
  return r ? { key: r.key, ko: r.ko } : { key: 'Other', ko: '기타' };
}

/** Plain route names without repeats. A value outside the list is shown as recorded. */
export function influenceRouteNames(raw: string[], isEnglish = true): string[] {
  return [...new Set(raw.map((m) => {
    const r = find(m);
    return r ? (isEnglish ? r.key : r.ko) : m;
  }))];
}
