import sys,json,glob,re
from tok import *
BOOKS={'fawaid':('fw',{'ar':'الْفَوَائِدُ','en':'al-Fawāʾid'},'ابْنُ قَيِّمِ الْجَوْزِيَّةِ'),
       'sayd-khatir':('sk',{'ar':'صَيْدُ الْخَاطِرِ','en':'Ṣayd al-Khāṭir'},'أَبُو الْفَرَجِ ابْنُ الْجَوْزِيِّ'),
       'umdat-ahkam':('um',{'ar':'عُمْدَةُ الْأَحْكَامِ','en':'ʿUmdat al-Aḥkām'},'عَبْدُ الْغَنِيِّ الْمَقْدِسِيُّ'),
       'da-wa-dawa':('dd',{'ar':'الدَّاءُ وَالدَّوَاءُ','en':'al-Dāʾ wa al-Dawāʾ'},'ابْنُ قَيِّمِ الْجَوْزِيَّةِ'),
       'uddat-sabirin':('us',{'ar':'عُدَّةُ الصَّابِرِينَ وَذَخِيرَةُ الشَّاكِرِينَ','en':'ʿUddat al-Ṣābirīn'},'ابْنُ قَيِّمِ الْجَوْزِيَّةِ')}
P=pool(); own=load_gloss(sorted(glob.glob('gl/*.txt')))
allmiss=[]
HAR=re.compile(r'[\u064B-\u065F\u0670\u0640]'); st=lambda w:HAR.sub('',w)
OS={}; [OS.setdefault(st(k),k) for k in own]; PS={}; [PS.setdefault(st(k),k) for k in P]
for bid,(d,title,author) in BOOKS.items():
    chs=[]
    for f in sorted(glob.glob(d+'/c*.py')):
        ns={};exec(open(f).read(),ns); chs+= ns['CHS'] if 'CHS' in ns else [ns['CH']]
    gloss={}
    def exact(w):
        for src in (own,P):
            if w in src: return src[w]
    def fuzzy(w):
        k=OS.get(st(w)) or PS.get(st(w))
        if k: return (own.get(k) or P.get(k))
    def look(w):
        g=exact(w)
        if g: return g
        m=re.match(r'^([وف]َ)(.+)$',w)
        if m and exact(m.group(2)): return None
        return fuzzy(w)
    for c in chs:
        for t in text_of(c):
            for w in words(t):
                if w in gloss: continue
                g=look(w)
                if g: gloss[w]=g; continue
                m=re.match(r'^([وف]َ)(.+)$',w)
                if m and look(m.group(2)):
                    gloss[m.group(2)]=look(m.group(2)); continue
                if w not in allmiss: allmiss.append(w)
    book={'type':'arabic-book','v':1,'id':bid,'title':title,'author':author,'part':'','chapters':chs,'gloss':gloss}
    json.dump(book,open(f'out/{bid}.json','w'),ensure_ascii=False)
    print(bid,len(chs),'chapters',len(gloss),'gloss')
open('missing.txt','w').write('\n'.join(allmiss)+'\n'); print(len(allmiss),'missing')
