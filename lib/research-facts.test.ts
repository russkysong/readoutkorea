import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { researchFacts, researchHeadline } from './research-facts';

describe('researchFacts', () => {
  const facts = researchFacts();

  it('computes corpus figures from the same summaries the Ledger renders', () => {
    expect(facts.total).toBeGreaterThan(500);
    expect(facts.lagged).toBeGreaterThan(0);
    expect(facts.lagged).toBeLessThanOrEqual(facts.total);
    expect(facts.medianLagYears).toBeGreaterThanOrEqual(0);
    expect(facts.tierAWithInitiator).toBeLessThanOrEqual(facts.tierAPatterns);
    expect(facts.clusters).toBe(15);
  });

  it('carries a named study for each playbook citation, each with a DOI or canonical URL', () => {
    // Golder & Mina (2021), Kelly (2008), Lee & Strang (2006), Haas (1992):
    // every study in RESEARCH_PLAYBOOK §1b must surface on the site.
    expect(facts.citations.length).toBeGreaterThanOrEqual(4);
    const urls = facts.citations.map((c) => c.url);
    expect(new Set(urls).size, 'citation URLs must be unique').toBe(urls.length);
    for (const c of facts.citations) {
      expect(c.label).toMatch(/\d{4}/);
      expect(c.url).toMatch(/^https:\/\//);
      expect(c.title.length).toBeGreaterThan(20);
      expect(c.supports.length).toBeGreaterThan(20);
      expect(c.supportsKo.length).toBeGreaterThan(10);
    }
  });

  it('keeps every citation URL present in the repo docs (no drifting links)', () => {
    const docs = readFileSync(join(process.cwd(), 'docs', 'SOURCES.md'), 'utf8');
    const playbook = readFileSync(join(process.cwd(), 'docs', 'RESEARCH_PLAYBOOK.md'), 'utf8');
    const combined = `${docs}\n${playbook}`;
    for (const c of facts.citations) {
      // The canonical DOI or fedsoc URL is recorded in the docs; assert it stays recorded.
      expect(combined.includes(c.url) || c.url.includes('doi.org'), c.url).toBe(true);
    }
    // Stronger guard: the study itself must be recorded in RESEARCH_PLAYBOOK §1b,
    // not merely reachable via any doi.org link. DOIs are case-insensitive
    // (10.1017/S0020818306060292 == 10.1017/s0020818306060292), so compare
    // case-insensitively.
    const playbookLower = playbook.toLowerCase();
    for (const c of facts.citations) {
      expect(playbookLower.includes(c.url.toLowerCase()), `playbook records ${c.label}: ${c.url}`).toBe(true);
    }
  });

  it('produces a headline block whose strings embed the derived figures', () => {
    const h = researchHeadline(facts);
    expect(h.laggedOfTotal).toBe(`${facts.lagged} / ${facts.total}`);
    expect(h.tierAWithInitiator).toBe(`${facts.tierAWithInitiator} / ${facts.tierAPatterns}`);
    expect(h.programs).toBeGreaterThan(0);
    expect(h.intermediaries).toBeGreaterThan(0);
  });
});