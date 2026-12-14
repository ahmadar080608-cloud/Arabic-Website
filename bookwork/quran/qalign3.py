import json,re,collections,pickle,difflib
L=open('/home/claude/Arabic-Website/quran.js').read().split('\n')
Q=json.loads(L[1][len('window.QURAN='):].rstrip(';'))
M=collections.defaultdict(list)
for l in open('/home/claude/qmorph/quran-morphology.txt',encoding='utf8'):
    loc,form,pos,feat=l.rstrip('\n').split('\t')
    s,a,w,k=map(int,loc.split(':')); M[(s,a)].append((w,form,pos,feat))
PUN=re.compile(r'[،.:!؟?؛«»"()﴿﴾–—…\[\]۞۩]')
def sk(w):
    w=re.sub(r'[ً-ٰٟـۖ-ۭ]','',w).replace('ٱ','ا')
    return re.sub('[أإآءؤئاٰ]','',w.replace('ى','ي'))
A={}; weak=0; tot=0
for S in Q:
    s=S['n']
    if not (2<=s<=35): continue
    for a,t in enumerate(S['a'],1):
        ws=[PUN.sub('',x) for x in t.split()]
        segs=M[(s,a)]; j=0; out=[]
        for w in ws:
            if not re.search('[ء-ي]',w): out.append(None); continue
            tot+=1
            target=len(sk(w)); acc=[]; j0=j
            while j<len(segs):
                acc.append(segs[j]); j+=1
                cur=len(sk(''.join(x[1] for x in acc)))
                boundary = j>=len(segs) or segs[j][0]!=acc[-1][0]
                if (boundary and cur>=target-1) or cur>=target+1: break
            cw=''.join(x[1] for x in acc)
            r=difflib.SequenceMatcher(None,sk(w),sk(cw)).ratio() if acc else 0
            if r<0.6:
                # resync: look for the next corpus word (within 4) that matches this word
                j=j0; words=[]; k=j0
                while k<len(segs):
                    wn=segs[k][0]; grp=[x for x in segs[k:] if x[0]==wn]; 
                    if not words or True: words.append((k,grp))
                    k+=len(grp)
                    if len(words)>=5: break
                hit=None
                for k,grp in words:
                    if difflib.SequenceMatcher(None,sk(w),sk(''.join(x[1] for x in grp))).ratio()>=0.8: hit=(k,grp); break
                if hit: j=hit[0]+len(hit[1]); out.append([(f,p,ft) for _,f,p,ft in hit[1]])
                else: weak+=1; out.append(None)
            else: out.append([(f,p,ft) for _,f,p,ft in acc])
        A[(s,a)]=(ws,out)
print('words',tot,'unaligned',weak)
pickle.dump(A,open('/tmp/qA.pkl','wb'))
