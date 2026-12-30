import { describe, it, expect } from 'vitest';
import {
  PILOT_CITATIONS,
  getPilotCitations,
  longestGlobalQuote,
  longestKoreanQuote,
} from './pilot-echo-evidence';
import { MIN_GLOBAL_QUOTE, MIN_KOREAN_QUOTE } from './pilot-evidence';
import { PILOT_PATTERN_IDS, isKoreanPrimaryUrl } from './pilot-patterns';

describe('pilot-echo-evidence (self-contained)', () => {
  it('recognises the verified industry ministry domain without lookalikes', () => {
    expect(isKoreanPrimaryUrl('https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170934/view')).toBe(true);
    expect(isKoreanPrimaryUrl('https://motir.go.kr.example.com/')).toBe(false);
  });

  it('recognises defence ministry and parliamentary budget sources without lookalikes', () => {
    expect(isKoreanPrimaryUrl('https://www.mnd.go.kr/mnd/193/subview.do')).toBe(true);
    expect(isKoreanPrimaryUrl('https://korea.nabo.go.kr/board/file/down.do?fid=33318059')).toBe(true);
    expect(isKoreanPrimaryUrl('https://mnd.go.kr.example.com/')).toBe(false);
    expect(isKoreanPrimaryUrl('https://notnabo.go.kr/')).toBe(false);
  });

  it('recognises Foreign Ministry and NIS primary domains without accepting lookalikes', () => {
    expect(isKoreanPrimaryUrl('https://www.mofa.go.kr/www/brd/m_4076/view.do?seq=370457')).toBe(true);
    expect(isKoreanPrimaryUrl('https://www.nis.go.kr/CM/1_4/view.do?seq=293')).toBe(true);
    expect(isKoreanPrimaryUrl('https://mofa.go.kr.example.com/')).toBe(false);
    expect(isKoreanPrimaryUrl('https://notnis.go.kr/')).toBe(false);
  });

  it('defines citations for all 14 pilot patterns', () => {
    for (const id of PILOT_PATTERN_IDS) {
      const cites = getPilotCitations(id);
      expect(cites.length, id).toBeGreaterThanOrEqual(2);
      expect(PILOT_CITATIONS[id].length).toBe(cites.length);
    }
  });

  it('each pilot has a global and a Korean quote long enough for the brief', () => {
    for (const id of PILOT_PATTERN_IDS) {
      const cites = getPilotCitations(id);
      const global = longestGlobalQuote(cites);
      const korean = longestKoreanQuote(cites);
      expect(global, `${id} global`).not.toBeNull();
      expect(korean, `${id} korean`).not.toBeNull();
      expect(global!.quote.trim().length, `${id} global len`).toBeGreaterThanOrEqual(MIN_GLOBAL_QUOTE);
      expect((korean!.quoteKo ?? korean!.quote).trim().length, `${id} korean len`).toBeGreaterThanOrEqual(MIN_KOREAN_QUOTE);
    }
  });

  it('Korean passages name the global text where the pattern claims a link', () => {
    const named = (id: string, words: string) =>
      expect(getPilotCitations(id).some((c) => c.side === 'korean' && c.quote.includes(words)), id).toBe(true);
    named('cbdc-1', "BIS's input");
    named('ai-1', 'EU AI Act');
    named('fatf-crypto-1', '자금세탁방지기구(FATF)');
    named('oecd-beps-1', '경제협력개발기구(OECD)');
    named('who-fctc-1', '담배규제기본협약');
    named('basel-banking-1', '바젤은행감독위원회');
    named('wco-safe-1', 'WCO SAFE FRAMEWORK');
    named('oecd-crs-1', 'OECD 공통보고기준');
    named('automotive-cyber-1', 'UN R155');
  });

  it('formerly-thin pilots avoid bare agency-homepage Korean URLs', () => {
    const homepageOnly = /^(https?:\/\/[^/]+\/?)$/;
    for (const id of ['basel-banking-1', 'wco-safe-1', 'competition-pcpa-1'] as const) {
      const korean = longestKoreanQuote(getPilotCitations(id));
      expect(korean!.url, id).not.toMatch(homepageOnly);
    }
  });
});