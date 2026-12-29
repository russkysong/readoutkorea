
import json, re
src = open('app/lib/echoPatterns.ts').read()
slugs = re.findall(r"slug:\s*'([^']+)'", src)
print('echo slugs:', len(slugs), 'distinct:', len(set(slugs)))
pl = json.load(open('public/patterns-list.json'))
print('sample pattern id:', pl[0].get('id'), '| sample slug-ish field:', {k:v for k,v in list(pl[0].items())[:6]})
lids = [p.get('id') or '' for p in pl]
# try matching slug -> id by containment either direction
hit = 0; miss = []
for s in set(slugs):
    base = s.replace('-', ' ')
    matched = any((s in l) or (l and l.replace('-',' ').find(s) >= 0) for l in lids)
    if matched: hit += 1
    else: miss.append(s)
print('echo slugs matched in corpus:', hit, '/', len(set(slugs)))
print('misses (first 40):')
for m in sorted(miss)[:40]: print(' -', m)
