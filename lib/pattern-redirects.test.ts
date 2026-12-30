import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { patterns } from './patterns';

describe('forwarded pattern addresses', () => {
  const ids = new Set(patterns.map((p) => p.id));
  const rules = readFileSync('public/_redirects', 'utf8').trim().split('\n').map((line) => line.split(/\s+/));

  it.each(rules)('%s leads to a live pattern', (from, to, status) => {
    expect(ids.has(from.replace('/pattern/', ''))).toBe(false);
    expect(ids.has(to.replace('/pattern/', ''))).toBe(true);
    expect(status).toBe('301');
  });
});
