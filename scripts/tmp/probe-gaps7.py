
import json, re
src = open('app/lib/echoPatterns.ts').read()
slugs = re.findall(r'slug:\s*"([^"]+)"', src)
ids = re.findall(r'\n    id:\s*"([^"]+)"', src)
print('echo records: ids', len(ids), 'slugs', len(slugs), 'distinct', len(set(ids)))
pl = json.load(open('public/patterns-list.json'))
lids = [p.get('id') or '' for p in pl]
lt = [ (p.get('topic') or '') for p in pl]
# map echo id -> corpus id: cbdc-001 vs cbdc-1
def norm(i): return re.sub(r'-0*(\d+)$', lambda m: '-'+str(int(m.group(1))), i)
lset = {norm(l) for l in lids}
hit = [i for i in set(ids) if norm(i) in lset]
miss = sorted(set(ids) - set(hit))
print('echo ids with corpus pattern:', len(hit), ' without:', len(miss))
# topics without corpus coverage — cluster by topic
tmap = {}
for i in miss:
    m = re.search(r'id:\s*"%s",\s*\n\s*topic:\s*"([^"]+)"' % re.escape(i), src)
    tmap[i] = m.group(1) if m else '?'
tc = {}
for t in tmap.values(): tc[t] = tc.get(t,0)+1
print('missing topics:', len(tc))
for t,n in sorted(tc.items(), key=lambda x:-x[1])[:50]: print(n, t)
