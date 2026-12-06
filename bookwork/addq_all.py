import json,re,sys
sys.path.insert(0,'/home/claude/books')
from tok import pool
QF='/home/claude/Arabic-Website/quran.js'
L=open(QF).read().split('\n')
assert L[1].startswith('window.QURAN=') and L[2].startswith('window.QURAN_GLOSS=')
Q=json.loads(L[1][len('window.QURAN='):].rstrip(';'))
G=json.loads(L[2][len('window.QURAN_GLOSS='):].rstrip(';'))
T=json.load(open('/tmp/q_quran-json/data/tanzil/simple.json'))
NAMES={2:('الْبَقَرَةُ','al-Baqarah'),3:('آلُ عِمْرَانَ','Āl ʿImrān'),4:('النِّسَاءُ','an-Nisāʾ'),5:('الْمَائِدَةُ','al-Māʾidah'),6:('الْأَنْعَامُ','al-Anʿām'),7:('الْأَعْرَافُ','al-Aʿrāf'),8:('الْأَنْفَالُ','al-Anfāl'),9:('التَّوْبَةُ','at-Tawbah'),10:('يُونُسُ','Yūnus'),11:('هُودٌ','Hūd'),12:('يُوسُفُ','Yūsuf'),13:('الرَّعْدُ','ar-Raʿd'),14:('إِبْرَاهِيمُ','Ibrāhīm'),15:('الْحِجْرُ','al-Ḥijr'),16:('النَّحْلُ','an-Naḥl'),17:('الْإِسْرَاءُ','al-Isrāʾ'),18:('الْكَهْفُ','al-Kahf'),19:('مَرْيَمُ','Maryam'),20:('طه','Ṭā-Hā'),21:('الْأَنْبِيَاءُ','al-Anbiyāʾ'),22:('الْحَجُّ','al-Ḥajj'),23:('الْمُؤْمِنُونَ','al-Muʾminūn'),24:('النُّورُ','an-Nūr'),25:('الْفُرْقَانُ','al-Furqān'),26:('الشُّعَرَاءُ','ash-Shuʿarāʾ'),27:('النَّمْلُ','an-Naml'),28:('الْقَصَصُ','al-Qaṣaṣ'),29:('الْعَنْكَبُوتُ','al-ʿAnkabūt'),30:('الرُّومُ','ar-Rūm'),31:('لُقْمَانُ','Luqmān'),32:('السَّجْدَةُ','as-Sajdah'),33:('الْأَحْزَابُ','al-Aḥzāb'),34:('سَبَأٌ','Sabaʾ'),35:('فَاطِرٌ','Fāṭir')}
BAS='بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ '
have={s['n'] for s in Q}
for n,(ar,en) in NAMES.items():
    if n in have: continue
    a=[v['text'] for v in T[str(n)]]
    if a[0].startswith(BAS): a[0]=a[0][len(BAS):]
    Q.append({'n':n,'ar':ar,'en':en,'a':a,'src':'tanzil'})
Q.sort(key=lambda s:s['n'])
# glossary: fill from pool for words not already resolvable
HAR=re.compile(r'[ً-ٰٟـۖ-ۭ]')
st=lambda w:HAR.sub('',w)
PUN=re.compile(r'[،.:!؟?؛«»"()﴿﴾–—…\[\]۞۩]')
P=pool()
gs={}; [gs.setdefault(st(k),k) for k in G]
ps={}; [ps.setdefault(st(k),k) for k in P]
def ok(w):
    return w in G or st(w) in gs
added=0; miss=set(); total=set()
for s in Q:
    if s['n'] not in NAMES: continue
    for a in s['a']:
        for w in a.split():
            w=PUN.sub('',w)
            if not re.search('[ء-ي]',w): continue
            total.add(w)
            if ok(w): continue
            n=2 if re.match(r'^[وف]َ',w) else 1 if re.match(r'^[وف]',w) else 0
            if n and ok(w[n:]): continue
            for cand in ([w]+([w[n:]] if n else [])):
                k=cand if cand in P else ps.get(st(cand))
                if k: G[cand]=P[k]; gs.setdefault(st(cand),cand); added+=1; break
            else: miss.add(w)
L[0]='// Qurʾān: all 114 sūrahs, with a word list (meaning | root | form). Text of sūrahs 2–35: Tanzil Quran Text (Simple), Copyright (C) 2007-2021 Tanzil Project, CC BY 3.0, verbatim — https://tanzil.net'
L[1]='window.QURAN='+json.dumps(Q,ensure_ascii=False)+';'
L[2]='window.QURAN_GLOSS='+json.dumps(G,ensure_ascii=False)+';'
open(QF,'w').write('\n'.join(L))
open('/home/claude/books/qmiss.txt','w').write('\n'.join(sorted(miss)))
print(len(Q),'surahs',sum(len(s['a']) for s in Q),'ayat | new unique words',len(total),'| gloss added',added,'| still missing',len(miss))
