import type { Metadata } from 'next';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { calculateEchoStrength } from '@/lib/pattern-relationships';
import { analyzePatternNetworks } from '@/lib/pattern-alerts';
import LedgerContent from './LedgerContent';
import { namedInitiatorSummary } from '@/lib/named-initiator';
import { themeClusterStats } from '@/lib/theme-clusters';
import { familyNetworkSummary } from '@/lib/family-network';
import { koreanResponseSummary } from '@/lib/korean-response';

export const metadata: Metadata = {
  title: 'Strongest evidence | readoutkorea',
  description:
    'Global and Korean policy texts side by side, with matched wording, evidence tier and primary sources.',
};

/* The page is about tier A, so the opening example must be one. Picked at build time
   to keep `enrichedPatterns` out of the /ledger client bundle. */
function pickHero(): EnrichedPattern | undefined {
  return enrichedPatterns.filter((p) => p.confidenceTier === 'A').sort((a, b) => {
    const conceptDelta = b.matchedConcepts.length - a.matchedConcepts.length;
    if (conceptDelta !== 0) return conceptDelta;
    return calculateEchoStrength(b).score - calculateEchoStrength(a).score;
  })[0];
}

export default function LedgerPage() {
  return (
    <LedgerContent
      hero={pickHero() ?? null}
      networkAnalysis={analyzePatternNetworks()}
      namedInitiators={namedInitiatorSummary()}
      themeClusters={themeClusterStats()}
      familyNetwork={familyNetworkSummary()}
      koreanResponse={koreanResponseSummary()}
    />
  );
}
