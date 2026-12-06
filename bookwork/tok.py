import re,json,glob
PUN=re.compile(r'[،.:!؟?؛«»"()﴿﴾–—…\[\]۝]')
AR=re.compile(r'[ء-ي]')
def words(t):
    for w in t.split():
        w=PUN.sub('',w).strip()
        if w and AR.search(w) and not re.fullmatch(r'[٠-٩\-–]+',w): yield w
def text_of(ch):
    yield ch.get('title','')
    for a,b in ch.get('notes',[]): yield a; yield b
    for b in ch['blocks']:
        for k,v in b.items():
            if k=='s': continue
            if isinstance(v,str): yield v
            elif isinstance(v,list): yield from v
def load_gloss(files):
    g={}
    for f in files:
        for l in open(f):
            l=l.rstrip('\n')
            if not l.strip() or l.startswith('#'): continue
            p=l.split('|'); assert len(p)==4,(f,l); g[p[0]]=p[1:]
    return g
def pool():
    P={}
    for f in glob.glob('out/*.json'):
        if f.split('/')[-1].split('.')[0] in ('fawaid','sayd-khatir','umdat-ahkam','da-wa-dawa','uddat-sabirin'): continue
        P.update(json.load(open(f))['gloss'])
    return P
