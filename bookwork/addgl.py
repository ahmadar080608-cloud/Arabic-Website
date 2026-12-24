import sys,re
p=sys.argv[1]; new=[l.rstrip('\n') for l in sys.stdin if '|' in l]
try: S={l.split('|')[0] for l in open(p)}
except: S=set()
out=[]
for l in new:
    k,r=l.split('|',1)
    for v in dict.fromkeys([k,re.sub('([\u064B-\u0650])\u0651','\u0651\\1',k),re.sub('\u0651([\u064B-\u0650])','\\1\u0651',k)]):
        out.append(v+'|'+r)
open(p,'a').write('\n'.join(out)+'\n')
