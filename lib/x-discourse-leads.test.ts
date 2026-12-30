import { describe, it, expect } from 'vitest';
import { PILOT_PATTERN_IDS } from '@/lib/pilot-patterns';
import { getDiscourseLeadsForPattern, PILOT_DISCOURSE_LEADS } from '@/lib/x-discourse-leads';
import { buildEchoEvidenceBrief } from '@/lib/echo-evidence-brief';
import { getEnrichedPattern } from '@/lib/pattern-enrichment';

describe('X discourse discovery leads', () => {
  it('maps discourse leads to key pilot patterns from x_discourse scan', () => {
    expect(PILOT_DISCOURSE_LEADS['cbdc-1'][0].exampleUrl).toMatch(/mofa\.go\.kr/);
    expect(getDiscourseLeadsForPattern('cbdc-1').length).toBeGreaterThan(0);
  });

  it('includes discourse leads in brief for cbdc-1 without affecting hasContent gate', () => {
    const brief = buildEchoEvidenceBrief(getEnrichedPattern('cbdc-1')!);
    expect(brief.discourseLeads.length).toBeGreaterThan(0);
    expect(brief.discourseLeads[0].summaryEn).toMatch(/BIS/);
  });

  it('at least half of pilot patterns have mapped discourse context', () => {
    const withLeads = PILOT_PATTERN_IDS.filter(id => getDiscourseLeadsForPattern(id).length > 0);
    expect(withLeads.length).toBeGreaterThanOrEqual(Math.floor(PILOT_PATTERN_IDS.length / 2));
  });
});