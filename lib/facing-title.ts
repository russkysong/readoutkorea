import { agencyLabel } from '@/lib/ministry-names';

/** Split "Global instrument → Korean measure → Korean agency" into the two pages' headings. */
export function facingTitle(p: {
  echoTitle?: string;
  topic: string;
  koreanAgency: string[];
  koreanSourceLabelKo?: string;
}, isEnglish = true): { left: string; right: string; agency: string } {
  const [left, ...rest] = (p.echoTitle || p.topic).split('→').map((s) => s.trim().replace(/\s+·\s+/g, ', ')).filter(Boolean);
  const right = rest[0] ?? p.koreanSourceLabelKo ?? agencyLabel(p.koreanAgency[0] ?? '');
  const recorded = p.koreanAgency[0] ?? '';
  const named = rest[1] ?? agencyLabel(recorded);
  // A heading that already gives the English name gets the Korean one beneath it.
  const korean = recorded.replace(/\s*\([^)]*\)/g, '').trim();
  const agency = named === right || (!isEnglish && hasHangul(korean)) ? korean : named;
  return { left: left ?? p.topic, right: right || 'Korea', agency: agency === right ? '' : agency };
}

export const hasHangul = (s: string) => /[가-힣]/.test(s);

/** "X → Korean Y (Z driven)" gives the two page headings X and Korean Y; Z is already listed as the origin. */
export function forecastHeadings(topic: string): { global: string; korean: string } {
  const [global, ...rest] = topic.split('→').map((s) => s.trim());
  const korean = rest.join(' → ').replace(/\s*\([^()]*driven\)\s*$/i, '').replace(/^Korean Domestic /, 'Korean ').trim();
  return { global, korean: korean || 'Korea' };
}
