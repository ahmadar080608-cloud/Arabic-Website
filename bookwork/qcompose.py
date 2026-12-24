# Build Qurʾān glossary entries (meaning | root | form) for sūrahs 2–35 from:
#  - Quranic Arabic Corpus morphology v0.4 (GNU GPL; fork mustafa0x/quran-morphology): root, lemma, grammar of every word
#  - qlem/outNN.txt: an English meaning written for each lemma (inNN.tsv lists the lemmas, line by line)
import re,pickle,glob,json,sys,collections
HAR=re.compile(r'[ً-ْٰـۖ-ۭ]')
st=lambda w:HAR.sub('',w).replace('ٱ','ا')

EXTRA={('تُدِيرُ','V'):['circulate, transact;circulated'],('تَبايَعْ','V'):['make a sale, trade;traded'],('مُضارّ','N'):['causing harm'],
 ('عُقُود','N'):['contracts, covenants','contracts, covenants'],('مُحِلِّي','N'):['making lawful','making lawful'],('أَنفال','N'):['spoils of war','spoils of war'],
 ('ارْتَقِبْ','V'):['watch and wait;watched and waited'],('لِحْيَت','N'):['beard'],('زَلْزَلَة','N'):['earthquake, convulsion'],('مَثْنَى','N'):['two (at a time), in twos']}
LOCLEM={'قَبْل','بَعْد','عِند','بَيْن','مَع','فَوْق','تَحْت','دُون','وَراء','خَلْف','حَوْل','لَدُن','لَدَى','أَمام','حَيْث','قِبَل','تِلْقاء','غَيْر','مِثْل','كُلّ','بَعْض'}
CLOSED={'انتم':'you','هم':'they','هو':'he, it','هي':'she, it','هى':'she, it','نحن':'we','انا':'I','انت':'you','انتما':'you two','هما':'they two','هن':'they (f)',
 'ذلك':'that','ذلكم':'that','ذلكما':'that','تلك':'that, those','تلكم':'that','ذا':'this','هذا':'this','هذه':'this','هذان':'these two','هاتين':'these two','اولئك':'those','اولئكم':'those','هؤلاء':'these','هولاء':'these','اولاء':'those','ذانك':'those two','ذانك':'those two',
 'الذي':'who, which, the one who','الذى':'who, which, the one who','لذي':'who, which','لذى':'who, which','التي':'who, which (f)','التى':'who, which (f)','لتي':'who, which (f)','لتى':'who, which (f)',
 'الذين':'those who','لذين':'those who','اللذان':'the two who','الذان':'the two who','اللذين':'the two who','اللاتي':'those (women) who','الاتى':'those (women) who','اللائي':'those (women) who','الى':'those (women) who','الـى':'those (women) who',
 'اذ':'when','اذا':'when, if','لما':'when','كلما':'whenever','ما':'what, that which','من':'who, whoever','م':'what','ايها':'O','اياه':'him','ايي':'me','اياي':'me','اياكم':'you','اياهم':'them','اياك':'you','اياها':'her','ايانا':'us'}
def load_glosses():
    G={k:(v[0].split(';') if k[1]=='V' else v) for k,v in EXTRA.items()}
    for f in sorted(glob.glob('/home/claude/qlem/in*.tsv')):
        o=f.replace('/in','/out').replace('.tsv','.txt')
        try: out={int(l.split('|',1)[0]):l.rstrip('\n').split('|')[1:] for l in open(o,encoding='utf8') if '|' in l}
        except FileNotFoundError: continue
        for n,l in enumerate(open(f,encoding='utf8'),1):
            lem,pos,ex=l.rstrip('\n').split('\t')
            if int(n) in out:
                g=out[int(n)]
                if pos.startswith('V') and g and ';' in g[0]: g=g[0].split(';')
                G[(lem,pos.split('·')[0])]=g
    return G

SUBJ={'1S':'I','1P':'we','2MS':'you','2FS':'you','2MP':'you','2FP':'you','2D':'you two','2MD':'you two','2FD':'you two',
      '3MS':'he/it','3FS':'she/it','3MP':'they','3FP':'they','3D':'they two','3MD':'they two','3FD':'they two'}
OBJ={'1S':'me','1P':'us','2MS':'you','2FS':'you','2MP':'you','2FP':'you','2D':'you two','2MD':'you two','2FD':'you two',
     '3MS':'him/it','3FS':'her/it','3MP':'them','3FP':'them','3D':'them two','3MD':'them two','3FD':'them two'}
POSS={'1S':'my','1P':'our','2MS':'your','2FS':'your','2MP':'your','2FP':'your','2D':'your','2MD':'your','2FD':'your',
      '3MS':'his/its','3FS':'her/its','3MP':'their','3FP':'their','3D':'their','3MD':'their','3FD':'their'}
PRON_AR={'1S':'ـي','1P':'ـنَا','2MS':'ـكَ','2FS':'ـكِ','2MP':'ـكُمْ','2FP':'ـكُنَّ','2D':'ـكُمَا','2MD':'ـكُمَا','2FD':'ـكُمَا',
         '3MS':'ـهُ','3FS':'ـهَا','3MP':'ـهُمْ','3FP':'ـهُنَّ','3D':'ـهُمَا','3MD':'ـهُمَا','3FD':'ـهُمَا'}
PERSON_EN={'1S':'I','1P':'we','2MS':'you (m)','2FS':'you (f)','2MP':'you all','2FP':'you all (f)','2D':'you two','2MD':'you two','2FD':'you two',
           '3MS':'he','3FS':'she','3MP':'they','3FP':'they (f)','3D':'they two','3MD':'they two','3FD':'they two (f)'}
ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
CASE={'NOM':'marfūʿ','ACC':'manṣūb','GEN':'majrūr'}

def pl_word(w):
    if re.search(r'(s|x|z|ch|sh)$',w): return w+'es'
    if re.search(r'[^aeiou]y$',w): return w[:-1]+'ies'
    return w+'s'
def unthird(w):
    if re.search(r'(sh|ch|ss|x)es$',w): return w[:-2]
    if w.endswith('ies'): return w[:-3]+'y'
    if w=='is': return 'are'
    if w=='has': return 'have'
    return w[:-1] if w.endswith('s') else w
def pluralize(g):
    out=[]
    for alt in g.split(', '):
        if alt.startswith('one who '):
            ws=alt.split(' '); ws[2]=unthird(ws[2]); out.append('those who '+' '.join(ws[2:])); continue
        if alt.endswith('(one)'): out.append(alt[:-5]+'(ones)'); continue
        if '(' in alt or ';' in alt: out.append(alt); continue
        ws=alt.split(' ')
        if len(ws)>=3 and ws[1]=='of': ws[0]=pl_word(ws[0])
        else: ws[-1]=pl_word(ws[-1])
        out.append(' '.join(ws))
    return ', '.join(out)
def third(v):
    w=v.split(' '); f=w[0]
    f={'be':'is','have':'has','do':'does','go':'goes'}.get(f) or (f+'es' if re.search(r'(s|x|z|ch|sh|o)$',f) else f[:-1]+'ies' if re.search(r'[^aeiou]y$',f) else f+'s')
    return ' '.join([f]+w[1:])
def be_pres(subj): return {'I':'am','he/it':'is','she/it':'is'}.get(subj,'are')
def be_past(subj): return 'was' if subj in ('I','he/it','she/it') else 'were'
def verb_parts(g):
    base=g[0]; past=g[1] if len(g)>1 and g[1] else (base if base.startswith('be ') else base+'ed')
    pp=g[2] if len(g)>2 and g[2] else past
    return base,past,pp

def verb_en(g,ft,pre,obj):
    base,past,pp=verb_parts(g)
    alt=lambda s:s.split(', ')[0]          # use the first meaning only when inflecting
    base,past,pp=alt(base),alt(past),alt(pp)
    p=next((x for x in ft if x in SUBJ),'3MS'); s=SUBJ[p]
    passive='PASS' in ft
    def isbe(x): return x.startswith('be ')
    if 'PERF' in ft:
        if passive: v=f'{s} {be_past(s)} {pp}'
        elif isbe(base): v=f'{s} {be_past(s)} {base[3:]}'
        else: v=f'{s} {past}'
    elif 'IMPV' in ft:
        v=(base if not isbe(base) else base)+('' if obj else '!')
        if p in ('2MP','2FP'): v=v.rstrip('!')+' (all of you)'+('' if obj else '!')
        elif p in ('2D','2MD','2FD'): v=v.rstrip('!')+' (you two)'+('' if obj else '!')
    else:
        mood=next((x for x in ft if x.startswith('MOOD:')),'MOOD:IND')
        if 'FUT' in pre or 'EMPH_N' in pre:
            aux='will surely' if 'EMPH_N' in pre else 'will'
            v=f'{s} {aux} be {pp}' if passive else f'{s} {aux} {base}'
        elif 'LIMPV' in pre:
            ob={'he/it':'him','she/it':'her','they':'them','we':'us','I':'me','they two':'them two'}.get(s,s)
            v=f'let {ob} be {pp}' if passive else f'let {ob} {base}'
        elif passive: v=f'{s} {be_pres(s)} {pp}'
        elif isbe(base): v=f'{s} {be_pres(s)} {base[3:]}'
        elif s in ('he/it','she/it') and mood=='MOOD:IND': v=f'{s} {third(base)}'
        else: v=f'{s} {base}'
        if mood=='MOOD:SUBJ' and 'PRP' not in pre: v='(that) '+v
    if obj and 'IMPV' in ft:
        b=re.sub(r' \([^)]*\)','',base); who=' (all of you)' if p in ('2MP','2FP') else ' (you two)' if p in ('2D','2MD','2FD') else ''
        return f'{b} {OBJ[obj]}{who}!'
    if obj: v=re.sub(r' \([^)]*\)$','',v)+' '+OBJ[obj]
    return v

def tense_note(ft):
    p=next((x for x in ft if x in SUBJ),'')
    t='past' if 'PERF' in ft else 'command' if 'IMPV' in ft else 'present'
    m={'MOOD:SUBJ':'manṣūb','MOOD:JUS':'majzūm'}.get(next((x for x in ft if x.startswith('MOOD:')),''),'')
    vf=next((int(x[3:]) for x in ft if x.startswith('VF:')),1)
    bits=['verb',t]
    if 'PASS' in ft: bits.append('passive')
    if p: bits.append(f'“{PERSON_EN[p]}”')
    if m and t=='present': bits.append(m)
    if vf>1: bits.append('form '+ROMAN[vf])
    return ' · '.join(bits)

PREF_EN={'CONJ:و':'and','REM:و':'and','CIRC:و':'while','SUP:و':'and','COM:و':'with','P:و':'by',
         'CONJ:ف':'and','REM:ف':'so','RSLT:ف':'then','CAUS:ف':'so','SUP:ف':'then',
         'P:ب':'with/by','P:ل':'for/to','PRP:ل':'so that','EMPH:ل':'surely','IMPV:ل':'',
         'P:ك':'like','FUT:س':'','INTG:أ':'(question:)','EQ:أ':'whether','P:ت':'by','ATT:ه':'','VOC:ي':'O'}
PREF_AR={'و':'وَ','ف':'فَ','ب':'بِـ','ل':'لِـ','ك':'كَـ','س':'سَـ','أ':'أَ','ت':'تَـ','ه':'هَا','ي':'يَا'}

def compose(w,seg,G,CLOSED):
    pre=[];stem=None;suff=None;sufl=[];emph_n=False;det=False;extra=[]
    for f,p,ft in seg:
        tg=ft.split('|'); lem=(re.search(r'LEM:([^|]+)',ft) or [None,''])[1]
        if 'PREF' in tg:
            if 'DET' in tg: det=True; continue
            k=tg[0]+':'+lem; pre.append((k,lem))
        elif stem is None: stem=(f,p,tg,lem)
        elif 'PRON' in tg: sufl.append(next((x for x in tg if x in SUBJ),None))
        elif 'EMPH' in tg: emph_n=True
        else: extra.append((f,p,tg,lem))
    if not stem: return None
    f,p,tg,lem=stem
    if p=='V' and sufl:
        sp=next((x for x in tg if x in SUBJ),None)
        if sufl[0]==sp or (sp and sp[:2] in ('2M','3M','2F','3F') and sufl[0] and sufl[0][:1]==sp[:1] and sufl[0][1:]==sp[1:]): sufl=sufl[1:]
    suff=sufl[0] if sufl else None
    if lem=='ماتَ' and 'PASS' in tg: tg=[x for x in tg if x!='PASS']
    if 'FAM:إِنّ' in '|'.join(tg) and suff: subj_suff=True
    else: subj_suff=False
    root=(re.search(r'ROOT:([^|]+)','|'.join(tg)) or [None,''])[1]
    root=' '.join(root)
    pk=[k for k,_ in pre]
    flags=set()
    if 'FUT:س' in pk: flags.add('FUT')
    if 'IMPV:ل' in pk: flags.add('LIMPV')
    if 'PRP:ل' in pk and p=='V': flags.add('PRP')
    if emph_n and p=='V': flags.add('EMPH_N')
    g=G.get((lem,p))
    core=st(''.join(x[0] for x in seg if 'PREF' not in x[2])).replace('أ','ا').replace('إ','ا').replace('ٓ','').replace('ٔ','')
    cl=CLOSED.get(core) or CLOSED.get(st(f).replace('أ','ا').replace('إ','ا'))
    if 'PRON' in tg and not lem and len(seg)>=1:
        pp=next((x for x in tg if x in SUBJ),None)
        if pp:
            hasP=any(k.startswith('P:') for k in pk)
            cl=(OBJ if hasP else SUBJ)[pp]; suff=None
    if p=='P' and not lem: cl='(disjoined letters)'
    if cl: g=None
    note=[]
    if p=='V':
        if not g or g==['*']: return None
        en=verb_en(g,tg,flags,suff); note.append(tense_note(tg))
    elif cl and (not g or g==['*']):
        en=cl
        note.append('particle' if p=='P' else 'pronoun' if 'PRON' in tg else 'demonstrative' if 'DEM' in tg else 'relative pronoun' if 'REL' in tg else 'adverb')
        if suff and subj_suff: en=en.split(', ')[0]+' '+SUBJ[suff]
        elif suff: en=en.split(', ')[0]+' '+(OBJ[suff] if p=='P' or 'LOC' in tg or 'T' in tg else POSS[suff])
    else:
        if not g or g==['*']: return None
        sing=g[0]; plural=g[1] if len(g)>1 and g[1] else None
        num='P' if any(re.fullmatch(r'[MF]?P',x) for x in tg) else 'D' if any(re.fullmatch(r'[MF]?D',x) for x in tg) else ''
        pn='PN' in tg
        if num=='P': en=plural or (sing+' (ones)' if 'ADJ' in tg else pluralize(sing))
        elif num=='D': en='two '+(plural or pluralize(sing)) if 'ADJ' not in tg else sing+' (two)'
        else: en=sing
        if p=='P': en=sing
        isloc=any(t in tg for t in ('LOC','T')) or lem in LOCLEM
        if suff and subj_suff: en=en.split(', ')[0]+' '+SUBJ[suff]
        elif suff and p=='N' and not isloc: en=POSS[suff]+' '+en
        elif suff and lem in ('كُلّ','بَعْض','أَكْثَر','أَحَد','أَيّ'): en={'كُلّ':'all','بَعْض':'some','أَكْثَر':'most','أَحَد':'one','أَيّ':'which'}[lem]+' of '+OBJ[suff].replace('/it','')
        elif suff and lem=='مِثْل': en='the like of '+OBJ[suff]
        elif suff and lem=='غَيْر': en='other than '+OBJ[suff]
        elif suff: en=en.split(', ')[0]+' '+OBJ[suff]
        elif det and not pn and not en.startswith('those'): en='the '+en
        kind='proper noun' if pn else 'active participle' if 'ACT_PCPL' in tg else 'passive participle' if 'PASS_PCPL' in tg else 'verbal noun' if 'VN' in tg else 'adjective' if 'ADJ' in tg else 'particle' if p=='P' else 'noun'
        note.append(kind)
        if num=='P': note.append('plural')
        if num=='D': note.append('dual')
        vf=next((int(x[3:]) for x in tg if x.startswith('VF:')),1)
        if vf>1 and 'PCPL' in ''.join(tg): note.append('form '+ROMAN[vf])
        c=next((CASE[x] for x in tg if x in CASE),'')
        if c and not suff: note.append(c)
    # prefixes in front
    words=[];arp=[]
    for k,l in pre:
        e=PREF_EN.get(k)
        if e is None: e={'و':'and','ف':'so','ب':'with','ل':'for','ك':'like','أ':'(question:)'}.get(l,'')
        if e=='surely' and 'EMPH_N' in flags: e=''
        if e: words.append(e)
        arp.append(PREF_AR.get(l,l))
    if 'INTG:أ' in pk or 'EQ:أ' in pk:
        words=[x for x in words if x not in ('(question:)','whether')]; en='(question:) '+en if 'INTG:أ' in pk else 'whether '+en
    q=''
    if en.startswith('(question:) '): q='(question:) '; en=en[12:]
    en=q+(' '.join(words+[en]) if words else en)
    if arp: note.append(' + '.join(arp)+' + word')
    if suff:
        lab=SUBJ[suff] if subj_suff else OBJ[suff] if (p in ('V','P') or (p=='N' and (lem in LOCLEM or any(t in tg for t in ('LOC','T'))))) else POSS[suff]
        note.append(f'+ {PRON_AR[suff]} ({lab})')
    return [en, root, ' · '.join(note)]
