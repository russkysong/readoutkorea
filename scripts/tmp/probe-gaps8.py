
import json, re
pl = json.load(open('public/patterns-list.json'))
ltext = ' || '.join(((p.get('topic') or '') + ' ' + (p.get('echoTitle') or '')).lower() for p in pl)
src = open('app/lib/predictedPatterns.ts').read()
ids = re.findall(r"id:\s*'(pred-[^']+)'", src)
topics = re.findall(r"id:\s*'pred-[^']+',\s*\n\s*topic:\s*'([^']+)'", src)
rev = dict(re.findall(r"'(pred-[^']+)':\s*'(\w+)'", open('lib/forecast-review.ts').read()))
print('forecast records:', len(ids))
# keyword per forecast for corpus lookup
kw = {
 'pred-biometric-kyc':'biometric','pred-ai-content-labeling':'label','pred-stablecoin-framework':'stablecoin',
 'pred-digital-id-wallet':'wallet','pred-algorithmic-transparency':'transparen','pred-age-verification':'age verification',
 'pred-esg-supply-chain':'supply chain','pred-digital-product-passport':'passport','pred-cbam':'cbam','pred-platform-work':'platform',
 'pred-who-ihr':'ihr','pred-cyber-resilience':'cyber','pred-open-banking-psd3':'open banking','pred-cbdc-cross-border':'cbdc',
 'pred-greenwashing-regulation':'greenwash','pred-ai-training-transparency':'training','pred-tnfd':'tnfd',
 'pred-ai-liability':'liability','pred-automated-decision-optout':'opt-out','pred-ai-medical-device':'medical',
 'pred-crypto-tax-carf':'carf','pred-tokenized-securities':'tokeniz','pred-quantum-safe-crypto':'quantum',
 'pred-ai-training-optout':'opt-out','pred-defi-regulation':'defi','pred-defi-kyc-aml':'defi',
 'pred-digital-inheritance':'inheritance','pred-ai-workplace-surveillance':'surveillance','pred-digital-euro-won-interop':'digital euro',
 'pred-neurorights':'neuro',
}
in_corpus = []
not_in = []
for i in ids:
    k = kw.get(i, i.split('-')[1])
    if k.lower() in ltext: in_corpus.append(i)
    else: not_in.append(i)
print('forecast topics with corpus keyword hit:', len(in_corpus))
print('NO corpus hit:', len(not_in))
for i in not_in: print(' -', i, rev.get(i,'unreviewed'))
