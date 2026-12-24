# usage: reg.py newfile stems…  → words whose fuzzy meaning changed (not exact keys)
import json,re,sys,subprocess,glob,os
new=sys.argv[1:]
def build(): subprocess.run(['python3','build.py'],stdout=subprocess.DEVNULL)
B=['fawaid','sayd-khatir','umdat-ahkam','da-wa-dawa','uddat-sabirin']
load=lambda:{b:json.load(open(f'out/{b}.json'))['gloss'] for b in B}
build(); A=load()
for n in new: os.rename(f'gl/{n}.txt',f'/tmp/glx/{n}.txt')
build(); O=load()
for n in new: os.rename(f'/tmp/glx/{n}.txt',f'gl/{n}.txt')
build()
keys={l.split('|')[0] for f in glob.glob('gl/*.txt') for l in open(f)}
m=lambda x:x[0] if isinstance(x,list) else x
seen={}
for b in B:
    for w in O[b]:
        if w in A[b] and m(A[b][w])!=m(O[b][w]) and w not in keys: seen.setdefault(w,(m(O[b][w]),m(A[b][w]),b))
for w,(o,a,b) in seen.items(): print(w,'|',o,'→',a,'|',b)
