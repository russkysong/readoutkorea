import { describe, expect, it } from 'vitest';
import quoteBank from '@/data/pattern-quote-bank.json';
import arcs from '@/data/agenda-arcs-curated-remainder.json';
import { enrichedPatterns } from '@/lib/pattern-enrichment';

const MONTH = 'January|February|March|April|May|June|July|August|September|October|November|December';
const GLUED = new RegExp(
  `\\b(?:Articles?|Sections?|Paragraphs?|in|on|to|of|from|by|the|The|its|Its|than|${MONTH})\\d|\\d(?:${MONTH})\\b|\\d년\\d|\\d월\\d|\\bturn\\d+view\\d+`,
);
const glued = (id: string, texts: Array<string | undefined>) =>
  texts.flatMap((t) => {
    const hit = (t ?? '').replace(/https?:\/\/\S+/g, '').match(GLUED);
    return hit ? [`${id}: ${hit[0]}`] : [];
  });

describe('spaces between words and numbers', () => {
  it('are kept in pattern summaries', () => {
    expect(
      enrichedPatterns.flatMap((p) =>
        glued(p.id, [p.topic, p.globalText, p.globalTextKo, p.koreanText, p.date, p.echoData?.original?.text, p.echoData?.echo?.text, ...p.matchedConcepts.map((c) => c.global)]),
      ),
    ).toEqual([]);
  });

  it('are kept in source captions', () => {
    const bank = quoteBank as Record<string, Record<'global' | 'korean', Array<{ ref?: string }>>>;
    expect(Object.entries(bank).flatMap(([id, q]) => glued(id, [...q.global, ...q.korean].map((x) => x.ref)))).toEqual([]);
  });

  it('are kept in the step-by-step history', () => {
    const all = arcs.arcs as unknown as Record<string, { startedHow?: string; reasoningEcho?: string; stages?: Array<{ title?: string; summary?: string }> }>;
    expect(
      Object.entries(all).flatMap(([id, a]) =>
        glued(id, [a.startedHow, a.reasoningEcho, ...(a.stages ?? []).flatMap((s) => [s.title, s.summary])]),
      ),
    ).toEqual([]);
  });
});
