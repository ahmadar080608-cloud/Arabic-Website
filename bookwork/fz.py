import re,glob,json,sys
from tok import *
exec(open('build.py').read().split('for bid,')[0])
def exact(w):
    return w in own or w in P
for f in sys.argv[1:]:
    ns={};exec(open(f).read(),ns); chs=ns['CHS'] if 'CHS' in ns else [ns['CH']]
    out=[]
    for c in chs:
        for t in text_of(c):
            for w in words(t):
                if exact(w): continue
                m=re.match(r'^([وف]َ)(.+)$',w)
                if m and exact(m.group(2)): continue
                k=OS.get(st(w)) or PS.get(st(w))
                if k: out.append(f'{w}~{k}')
                elif m:
                    k=OS.get(st(m.group(2))) or PS.get(st(m.group(2)))
                    out.append(f'{w}=>~{k}')
    print(f,' '.join(sorted(set(out))))
