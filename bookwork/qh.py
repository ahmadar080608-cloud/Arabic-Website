import json,re
T=json.load(open('/tmp/q_quran-json/data/tanzil/simple.json'))
def ay(s,a): return [v['text'] for v in T[str(s)] if v['verse']==a][0]
def _r(m):
    out=[]
    for part in m.group(1).split('+'):
        f=part.split(':'); w=ay(int(f[0]),int(f[1])).split()
        if len(f)>2:
            a,b=f[2].split('-'); w=w[int(a)-1:(int(b) if b else None)]
        out.append(' '.join(w))
    return '﴿'+' ۝ '.join(out)+'﴾'
def P(t): return {'p':re.sub(r'\{\{([\d:+\-]+)\}\}',_r,t)}
