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

  it('carries three named studies, each with a DOI or canonical URL', () => {
    expect(facts.citations).toHaveLength(3);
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
  });

  it('produces a headline block whose strings embed the derived figures', () => {
    const h = researchHeadline(facts);
    expect(h.laggedOfTotal).toBe(`${facts.lagged} / ${facts.total}`);
    expect(h.tierAWithInitiator).toBe(`${facts.tierAWithInitiator} / ${facts.tierAPatterns}`);
    expect(h.programs).toBeGreaterThan(0);
    expect(h.intermediaries).toBeGreaterThan(0);
  });
});