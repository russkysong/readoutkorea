/**
 * Origin-name normalization for the corpus-wide statistics (Ledger, ledger-style
 * views). The raw echoOrigin strings carry ~167 variants of the same bodies
 * ("OECD" vs "OECD (Organisation for Economic Co-operation and Development)"),
 * which splits one institution's counts across several labels. Provenance views
 * collapse them via originFamily(); this module does the same collapse for the
 * origin distribution while keeping the display label short and stable.
 */

import { originFamily, OTHER_FAMILY } from '@/lib/provenance-taxonomy';

/** Canonical label for a raw origin string: family name, or "Other" when unmapped. */
export function canonicalOrigin(raw: string): string {
  const family = originFamily(raw);
  return family === OTHER_FAMILY ? 'Other' : family;
}

/**
 * Collapse raw origin strings to canonical family labels and count them.
 * Sort: count desc, then label asc (stable). Empty strings are skipped.
 */
export function collapseOrigins(raws: string[]): Array<[string, number]> {
  const counts = new Map<string, number>();
  for (const raw of raws) {
    const label = raw?.trim() ? canonicalOrigin(raw) : '';
    if (!label) continue;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}