import json,re,pickle,collections
A=pickle.load(open('/tmp/qA.pkl','rb'))
L=open('/home/claude/Arabic-Website/quran.js').read().split('\n')
G=json.loads(L[2][len('window.QURAN_GLOSS='):].rstrip(';'))
HAR=re.compile(r'[ً-ٰٟـۖ-ۭ]'); st=lambda w:HAR.sub('',w)
gs={st(k) for k in G}
need={}  # word -> (segs, first loc)
for (s,a),(ws,out) in A.items():
    for w,seg in zip(ws,out):
        if not seg or w in G: continue
        need.setdefault(w,(seg,(s,a)))
lem=collections.Counter()
for w,(seg,_) in need.items():
    for f,p,ft in seg:
        m=re.search(r'LEM:([^|]+)',ft)
        if m and not re.search(r'\bPREF\b|\bSUFF\b|DET',ft): lem[(m.group(1),p)]+=1
print(len(need),'forms not in Qurʾān glossary;',len(lem),'distinct lemmas')
pickle.dump((need,lem),open('/tmp/qneed.pkl','wb'))
