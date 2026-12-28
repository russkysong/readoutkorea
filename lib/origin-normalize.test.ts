/**
 * lib/origin-normalize.test.ts — origin-label collapsing for corpus stats.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { canonicalOrigin, collapseOrigins } from '@/lib/origin-normalize';
import type { PatternListItem } from '@/lib/patterns-list';

const list = JSON.parse(
  readFileSync(join(__dirname, '../public/patterns-list.json'), 'utf-8'),
) as PatternListItem[];

describe('canonicalOrigin', () => {
  it('maps parenthetical variants to one short label', () => {
    expect(canonicalOrigin('OECD')).toBe('OECD');
    expect(canonicalOrigin('OECD (Organisation for Economic Co-operation and Development)')).toBe('OECD');
    expect(canonicalOrigin('WADA (World Anti-Doping Agency)')).toBe('Sport');
    expect(canonicalOrigin('WHO')).toBe('WHO');
  });

  it('falls back to Other for unmappable origins', () => {
    expect(canonicalOrigin('C40 Cities')).toBe('Other');
    expect(canonicalOrigin('')).toBe('Other');
  });
});

describe('collapseOrigins', () => {
  it('counts variants together and drops blanks', () => {
    const rows = collapseOrigins([
      'OECD',
      'OECD (Organisation for Economic Co-operation and Development)',
      'EU',
      '',
      '   ',
      'FAO',
      'FAO (Food and Agriculture Organization)',
    ]);
    expect(rows).toEqual([
      ['Food & Ag', 2],
      ['OECD', 2],
      ['EU', 1],
    ]);
  });

  it('orders equal counts by label, so output is stable', () => {
    expect(collapseOrigins(['WADA', 'ITU'])).toEqual([
      ['Sport', 1],
      ['Standards', 1],
    ]);
  });

  it('collapses the published corpus from ~195 raw labels to families', () => {
    const raw = new Set(list.flatMap((p) => p.echoOrigin).filter(Boolean));
    const collapsed = collapseOrigins(list.flatMap((p) => p.echoOrigin));
    expect(raw.size).toBeGreaterThan(collapsed.length * 4);
    const total = collapsed.reduce((sum, [, n]) => sum + n, 0);
    expect(total).toBe(list.reduce((sum, p) => sum + p.echoOrigin.filter(Boolean).length, 0));
    // Count desc, then label asc — the same rule the Ledger renders by.
    const keys: Array<[number, string]> = collapsed.map(([l, n]) => [-n, l]);
    expect(keys).toEqual([...keys].sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1])));
  });
});