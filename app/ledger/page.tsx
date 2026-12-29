import type { Metadata } from 'next';
import { enrichedPatterns, type EnrichedPattern } from '@/lib/pattern-enrichment';
import { calculateEchoStrength } from '@/lib/pattern-relationships';
import { analyzePatternNetworks } from '@/lib/pattern-alerts';
import LedgerContent from './LedgerContent';
import { namedInitiatorSummary } from '@/lib/named-initiator';
import { themeClusterStats } from '@/lib/theme-clusters';
import { familyNetworkSummary } from '@/lib/family-network';
import { firstMoverSummary } from '@/lib/first-mover';
import { globalStandardsSummary } from '@/lib/global-standards';
import { koreanResponseSummary } from '@/lib/korean-response';

export const metadata: Metadata = {
  title: 'Strongest evidence | readoutkorea',
  description:
    'Global and Korean policy texts side by side, with matched wording, evidence tier and primary sources.',
};

/* Build-time hero pick — replicates the client's `exactEchoes[0]` ranking:
   most matched concepts first, then strongest echo. Passing the full pattern as a
   prop keeps `enrichedPatterns` out of the /ledger client bundle. */
function pickHero(): EnrichedPattern | undefined {
  return [...enrichedPatterns].sort((a, b) => {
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
      firstMover={firstMoverSummary()}
      standards={globalStandardsSummary()}
      koreanResponse={koreanResponseSummary()}
    />
  );
}
