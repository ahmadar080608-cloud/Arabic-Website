// Verb-pattern drill, the Arbaʿīn reader and read-aloud (loaded after the main script)

// ---------- read aloud (the device's own Arabic voice) ----------
const TTS = (()=>{
  // 1) the device's own Arabic voice, if it has one; 2) otherwise an online Arabic voice
  const ok = 'speechSynthesis' in window;
  let voice = null, audio = null, gen = 0;
  // known male Arabic voices (Windows, Edge, Apple); used first unless the learner chose another voice
  const MALE=/naayf|hamed|shakir|taim|bassel|omar|moaz|jamal|rami|hedi|ali\b|saleh|fahed|laith|abdullah|maged|majed|tarik|male/i;
  const FEMALE=/zariyah|salma|hoda|laila|layla|amany|mouna|sana|iman|amina|fatima|noura|rana|reem|aysha|mona|mariam|female/i;
  const arVoices = ()=> ok ? speechSynthesis.getVoices().filter(x=>/^ar/i.test(x.lang)) : [];
  const gender = v => MALE.test(v.name)?'male':FEMALE.test(v.name)?'female':'';
  const pick = ()=>{ if(!ok) return; const v = arVoices();
    let mine=null; try{ mine=localStorage.getItem('arabic-voice'); }catch(e){}
    voice = (mine && v.find(x=>x.name===mine)) || (S.ttsVoice && v.find(x=>x.name===S.ttsVoice)) || v.find(x=>gender(x)==='male' && /^ar[-_]SA/i.test(x.lang)) || v.find(x=>gender(x)==='male') || v.find(x=>/^ar[-_]SA/i.test(x.lang)) || v[0] || null; };
  if(ok){ pick(); speechSynthesis.onvoiceschanged = pick; }
  const clean = t => String(t).replace(/ﷺ/g,' صلى الله عليه وسلم ').replace(/[«»﴿﴾()*]/g,' ').replace(/۝/g,'، ').replace(/\s+/g,' ').trim();
  // short pieces: Chrome cuts off long utterances and the online voice takes ~200 characters at a time
  const chunks = t => { const out=[]; t.split(/(?<=[.،؛؟!:])\s+/).forEach(s=>{ let cur=''; s.split(' ').forEach(w=>{ if((cur+' '+w).length>180){ out.push(cur); cur=w; } else cur=cur?cur+' '+w:w; }); if(cur) out.push(cur); }); return out.filter(Boolean); };
  let last=null; const busy=()=> (ok&&(speechSynthesis.speaking||speechSynthesis.pending)) || (audio&&!audio.paused);
  const stop = ()=>{ gen++; if(ok) speechSynthesis.cancel(); if(audio){ audio.pause(); audio=null; } };
  // two forms of the online voice; Google refuses requests that carry another site's address, so index.html sends none
  const SRC=[q=>'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q='+q,
             q=>'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=ar&q='+q];
  function online(parts, rate, my, done){
    let i=0, src=0;
    const fail=()=>{ if(my!==gen) return;
      if(src<SRC.length-1){ src++; i--; next(); return; }
      toast('Couldn’t play Arabic audio. Add an Arabic voice to this device: Settings → Read aloud shows how.'); };
    const next=()=>{ if(my!==gen) return; if(i>=parts.length){ done&&done(); return; }
      const a=new Audio(SRC[src](encodeURIComponent(parts[i++]))); audio=a;
      a.playbackRate = Math.max(0.6, Math.min(1, rate+0.1));
      a.onended=next; a.onerror=fail;
      a.play().catch(e=>{ if(e && e.name==='NotAllowedError'){ if(my===gen) toast('Tap 🔊 again to play'); } else fail(); });
    };
    next();
  }
  return {
    ok,
    say(text, rate, done){
      // tapping 🔊 again while the same thing is playing stops it
      if(text===last && busy() && !done){ stop(); return; }
      last=text; stop(); const my=gen; rate = rate || S.ttsRate || 0.85;
      const parts = chunks(clean(text)); if(!parts.length){ done&&done(); return; }
      pick();
      // the device's voice list loads a moment after the page; don't switch to the online voice just because it isn't ready yet
      if(ok && !voice && S.ttsMode!=='online' && !speechSynthesis.getVoices().length && !this._waited){
        this._waited=true; let fired=false; const go=()=>{ if(fired) return; fired=true; if(my===gen){ last=null; this.say(text, rate, done); } };
        speechSynthesis.addEventListener('voiceschanged', go, {once:true}); setTimeout(go, 900); return; }
      if(ok && voice && S.ttsMode!=='online'){
        setTimeout(()=>{ if(my!==gen) return; parts.forEach((p,k)=>{ const u=new SpeechSynthesisUtterance(p); u.voice=voice; u.lang=voice.lang; u.rate=rate; if(k===parts.length-1&&done) u.onend=()=>{ if(my===gen) done(); }; speechSynthesis.speak(u); }); }, 60);
      } else online(parts, rate, my, done);
    },
    stop, busy,
    voiceName(){ pick(); return voice ? voice.name+' ('+voice.lang+')' : null; },
    voices(){ pick(); return arVoices().map(v=>({name:v.name, lang:v.lang, g:gender(v), on:voice&&v.name===voice.name})); }
  };
})();
function say(t,e){ e&&e.stopPropagation(); TTS.say(t); }

// ---------- one Stop button for every sound on the site ----------
// Every <audio> that starts playing is remembered; while anything (recordings, recitation or the Arabic voice) is
// playing, a ⏹ Stop button floats above the menu. Tapping it stops all of it.
const SOUNDS=new Set();
(function(){ const P=HTMLMediaElement.prototype, orig=P.play;
  P.play=function(){ SOUNDS.add(this); stopBtn(); return orig.apply(this,arguments); }; })();
function anySound(){ for(const a of SOUNDS){ if(!a.paused&&!a.ended) return true; SOUNDS.delete(a); } return TTS.busy(); }
function stopAllSound(){ for(const a of SOUNDS){ try{ a.pause(); }catch(e){} } SOUNDS.clear(); TTS.stop(); if(typeof lsStop==='function') lsStop(); if(typeof ltMark==='function') try{ ltMark(); }catch(e){} stopBtn(); }
function stopBtn(){ let b=document.getElementById('sndStop');
  if(!b){ b=document.createElement('button'); b.id='sndStop'; b.innerHTML='⏹ Stop'; b.onclick=stopAllSound; document.body.appendChild(b); }
  setTimeout(()=>b.classList.toggle('on',anySound()),120); }
setInterval(()=>{ const b=document.getElementById('sndStop'); const on=anySound(); if(b) b.classList.toggle('on',on); else if(on) stopBtn(); },500);

// ---------- verb patterns (أَوْزَانُ الْأَفْعَالِ) ----------
// Form I is irregular so it is written out; forms II–X are built from sound roots.
const VF_I = [
 ['ك ت ب','كَتَبَ','يَكْتُبُ','كِتَابَةٌ','كَاتِبٌ','write'],['د ر س','دَرَسَ','يَدْرُسُ','دِرَاسَةٌ','دَارِسٌ','study'],['ف ت ح','فَتَحَ','يَفْتَحُ','فَتْحٌ','فَاتِحٌ','open'],
 ['ج ل س','جَلَسَ','يَجْلِسُ','جُلُوسٌ','جَالِسٌ','sit'],['ش ر ب','شَرِبَ','يَشْرَبُ','شُرْبٌ','شَارِبٌ','drink'],['خ ر ج','خَرَجَ','يَخْرُجُ','خُرُوجٌ','خَارِجٌ','go out'],
 ['ع ل م','عَلِمَ','يَعْلَمُ','عِلْمٌ','عَالِمٌ','know'],['ذ ه ب','ذَهَبَ','يَذْهَبُ','ذَهَابٌ','ذَاهِبٌ','go'],['ف ه م','فَهِمَ','يَفْهَمُ','فَهْمٌ','فَاهِمٌ','understand'],
 ['ص ب ر','صَبَرَ','يَصْبِرُ','صَبْرٌ','صَابِرٌ','be patient'],['ح ف ظ','حَفِظَ','يَحْفَظُ','حِفْظٌ','حَافِظٌ','memorise, guard'],['ع ب د','عَبَدَ','يَعْبُدُ','عِبَادَةٌ','عَابِدٌ','worship'],
];
const VF = {
 2:[['د ر س','teach'],['ع ل م','teach'],['ك س ر','smash'],['ق د م','present'],['ن ظ ف','clean'],['ذ ك ر','remind'],['ج ر ب','try, test'],['ف ك ر','think'],['ك ل م','speak to'],['ر ت ب','arrange'],['ح ر م','forbid'],['ب ش ر','give glad tidings']],
 3:[['س ف ر','travel'],['ش ه د','watch'],['ق ت ل','fight'],['س ع د','help'],['ح ف ظ','preserve'],['ش ر ك','take part'],['ك ت ب','write to'],['ج ل س','sit with'],['ع م ل','deal with'],['ن ق ش','discuss'],['ج ه د','strive'],['ح ر ب','wage war on']],
 4:[['ك ر م','honour'],['ر س ل','send'],['خ ر ج','take out'],['س ل م','become Muslim'],['د خ ل','bring in'],['ح س ن','do well'],['غ ل ق','close'],['ن ز ل','send down'],['ص ل ح','set right'],['ع ل ن','announce'],['ن ف ق','spend'],['ش ر ك','associate partners']],
 5:[['ع ل م','learn'],['ك ل م','speak'],['ق د م','advance'],['خ ر ج','graduate'],['ذ ك ر','remember'],['ح د ث','talk'],['ك ب ر','be arrogant'],['ف ر ق','scatter'],['ع ر ف','get to know'],['ج ن ب','avoid'],['ف ك ر','reflect'],['ص د ق','give charity']],
 6:[['ب د ل','exchange'],['ع م ل','deal with each other'],['ق ت ل','fight each other'],['س ب ق','race each other'],['ش ر ك','share'],['ف ه م','understand each other'],['ص ل ح','make peace'],['ك ت ب','write to each other'],['ح س د','envy each other'],['ب غ ض','hate each other'],['ب ر ك','be blessed'],['ع ر ف','get to know each other']],
 7:[['ك س ر','be broken'],['ق ط ع','be cut off'],['ف ت ح','be opened'],['ط ل ق','set off'],['ص ر ف','leave'],['ق ل ب','be overturned'],['س ح ب','withdraw'],['ه ز م','be defeated'],['غ ل ق','be closed'],['ف ج ر','burst'],['ك ش ف','be uncovered'],['ق س م','be divided']],
 8:[['ج م ع','gather'],['س م ع','listen'],['ع ر ف','confess'],['ن ظ ر','wait'],['ق ر ب','come near'],['ح ر م','respect'],['ش ر ك','participate'],['ن ق ل','move'],['ك ش ف','discover'],['ع م د','rely'],['ح ت ر','be careful'],['خ ت ر','choose']],
 10:[['خ د م','use'],['ق ب ل','welcome'],['غ ف ر','seek forgiveness'],['ع م ل','employ'],['خ ر ج','extract'],['س ل م','surrender'],['ح س ن','approve of'],['ع ل م','enquire'],['ر ج ع','get back'],['ن ك ر','disapprove'],['ح ض ر','call to mind'],['ع ج ل','hurry']],
};
VF[8] = VF[8].filter(r=>!['ح ت ر','خ ت ر'].includes(r[0])); // keep only roots without assimilation
const ROMAN = {1:'I',2:'II',3:'III',4:'IV',5:'V',6:'VI',7:'VII',8:'VIII',10:'X'};
const VPAT = {1:['فَعَلَ','(varies)','(varies)','فَاعِلٌ'],2:['فَعَّلَ','يُفَعِّلُ','تَفْعِيلٌ','مُفَعِّلٌ'],3:['فَاعَلَ','يُفَاعِلُ','مُفَاعَلَةٌ','مُفَاعِلٌ'],4:['أَفْعَلَ','يُفْعِلُ','إِفْعَالٌ','مُفْعِلٌ'],
  5:['تَفَعَّلَ','يَتَفَعَّلُ','تَفَعُّلٌ','مُتَفَعِّلٌ'],6:['تَفَاعَلَ','يَتَفَاعَلُ','تَفَاعُلٌ','مُتَفَاعِلٌ'],7:['انْفَعَلَ','يَنْفَعِلُ','انْفِعَالٌ','مُنْفَعِلٌ'],8:['افْتَعَلَ','يَفْتَعِلُ','افْتِعَالٌ','مُفْتَعِلٌ'],10:['اسْتَفْعَلَ','يَسْتَفْعِلُ','اسْتِفْعَالٌ','مُسْتَفْعِلٌ']};
const VMEAN = {1:'the basic meaning; its present-tense vowel and maṣdar have to be learned for each verb',2:'often doing something to someone / intensively (دَرَسَ study → دَرَّسَ teach)',3:'doing something with or to someone else (كَتَبَ → كَاتَبَ write to)',
  4:'often making something happen (خَرَجَ go out → أَخْرَجَ take out)',5:'often the reflexive of II (عَلَّمَ teach → تَعَلَّمَ learn)',6:'doing something with each other (تَقَاتَلَ fight each other)',
  7:'often passive or “get done” (كَسَرَ break → انْكَسَرَ get broken)',8:'often reflexive or doing for yourself (جَمَعَ → اجْتَمَعَ gather together)',10:'often seeking or asking for (غَفَرَ → اسْتَغْفَرَ seek forgiveness)'};
const VTYPE = [['past','Past (he did)'],['pres','Present (he does)'],['masdar','Maṣdar (the action)'],['fail','Ism fāʿil (the doer)']];
function vBuild(form, root){
  const [a,b,c] = root.split(' ');
  const T = {
    2:[`${a}َ${b}َّ${c}َ`,`يُ${a}َ${b}ِّ${c}ُ`,`تَ${a}ْ${b}ِي${c}ٌ`,`مُ${a}َ${b}ِّ${c}ٌ`],
    3:[`${a}َا${b}َ${c}َ`,`يُ${a}َا${b}ِ${c}ُ`,`مُ${a}َا${b}َ${c}َةٌ`,`مُ${a}َا${b}ِ${c}ٌ`],
    4:[`أَ${a}ْ${b}َ${c}َ`,`يُ${a}ْ${b}ِ${c}ُ`,`إِ${a}ْ${b}َا${c}ٌ`,`مُ${a}ْ${b}ِ${c}ٌ`],
    5:[`تَ${a}َ${b}َّ${c}َ`,`يَتَ${a}َ${b}َّ${c}ُ`,`تَ${a}َ${b}ُّ${c}ٌ`,`مُتَ${a}َ${b}ِّ${c}ٌ`],
    6:[`تَ${a}َا${b}َ${c}َ`,`يَتَ${a}َا${b}َ${c}ُ`,`تَ${a}َا${b}ُ${c}ٌ`,`مُتَ${a}َا${b}ِ${c}ٌ`],
    7:[`انْ${a}َ${b}َ${c}َ`,`يَنْ${a}َ${b}ِ${c}ُ`,`انْ${a}ِ${b}َا${c}ٌ`,`مُنْ${a}َ${b}ِ${c}ٌ`],
    8:[`ا${a}ْتَ${b}َ${c}َ`,`يَ${a}ْتَ${b}ِ${c}ُ`,`ا${a}ْتِ${b}َا${c}ٌ`,`مُ${a}ْتَ${b}ِ${c}ٌ`],
    10:[`اسْتَ${a}ْ${b}َ${c}َ`,`يَسْتَ${a}ْ${b}ِ${c}ُ`,`اسْتِ${a}ْ${b}َا${c}ٌ`,`مُسْتَ${a}ْ${b}ِ${c}ٌ`],
  }[form];
  return T;
}
function vEntry(form, i){
  if(form===1){ const r=VF_I[i]; return {form, root:r[0], w:[r[1],r[2],r[3],r[4]], en:r[5]}; }
  const r = VF[form][i]; return {form, root:r[0], w:vBuild(form, r[0]), en:r[1]};
}
function vAll(forms){ const out=[]; forms.forEach(f=>{ const n=f===1?VF_I.length:VF[f].length; for(let i=0;i<n;i++) out.push(vEntry(f,i)); }); return out; }
const VFORMS=[1,2,3,4,5,6,7,8,10];
S.vb = S.vb || {right:0,total:0};
let vd = {mode:S.vdMode||'form', forms:S.vdForms||VFORMS.slice(), q:null, pick:null, table:false};
const vSh = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const vR = a=>a[Math.floor(Math.random()*a.length)];
function vNew(){
  const forms = vd.forms.length ? vd.forms : VFORMS;
  const e = vR(vAll(forms)), t = Math.floor(Math.random()*4);
  const mode = vd.mode==='mix' ? vR(['form','type','build']) : vd.mode;
  let q;
  if(mode==='form'){
    const others = vSh(VFORMS.filter(f=>f!==e.form)).slice(0,3);
    q = {mode, e, t, prompt:'Which pattern (wazn) is this word on?', word:e.w[t], opts:vSh([e.form,...others]).map(f=>({k:String(f), label:VPAT[f][0], ar:true, sub:`Form ${ROMAN[f]}`})), ans:String(e.form)};
  } else if(mode==='type'){
    q = {mode, e, t, prompt:'What kind of word is this?', word:e.w[t], opts:VTYPE.map(([k,l],i)=>({k:String(i), label:l})), ans:String(t)};
  } else {
    // build: root + form + type → choose the right word (distractors: same root, other forms, same type)
    const others = vSh(VFORMS.filter(f=>f!==e.form && f!==1)).slice(0,3).map(f=>vBuild(f,e.root)[t]);
    q = {mode, e, t, prompt:`Build the ${VTYPE[t][1].toLowerCase()} of root ${e.root.split(' ').join(' · ')} on the pattern ${VPAT[e.form][0]} (Form ${ROMAN[e.form]})`, word:null, opts:vSh([e.w[t],...others]).map(w=>({k:w, label:w, ar:true})), ans:e.w[t]};
  }
  vd.q=q; vd.pick=null;
}
function renderVerbs(){
  if(!vd.q) vNew();
  const q=vd.q, e=q.e, done=vd.pick!==null, right=done&&vd.pick===q.ans;
  const fp=(f)=>`<button class="pill ${vd.forms.includes(f)?'on':''}" data-vf="${f}"><span class="ar">${VPAT[f][0]}</span> <span class="small">${ROMAN[f]}</span></button>`;
  const mp=(m,l)=>`<button class="pill ${vd.mode===m?'on':''}" data-vm="${m}">${l}</button>`;
  const table=`<table class="vtab"><thead><tr><th>No.</th><th>Past</th><th>Present</th><th>Maṣdar</th><th>Doer</th><th>Usual meaning</th></tr></thead><tbody>${VFORMS.map(f=>`<tr><td><b>${ROMAN[f]}</b></td>${VPAT[f].map(w=>`<td class="ar">${w==='(varies)'?'<span class="muted small">varies</span>':`<button class="vsay" onclick="say('${w}')">${w}</button>`}</td>`).join('')}<td class="small muted">${esc(VMEAN[f])}</td></tr>`).join('')}</tbody></table>`;
  $('#app').innerHTML=`<div class="pagehead grain g3"><i class="bgl">صرف</i><span class="otag">Verb patterns</span><div class="ph-ar">أَوْزَانُ الْأَفْعَالِ</div><div class="ph-en">The ten patterns (awzān): past, present, maṣdar and doer</div></div>
  <section class="panel rc-set"><div class="optgrid">
    <div><label>Drill</label><div>${mp('form','Name the pattern')}${mp('type','Name the word type')}${mp('build','Build the word')}${mp('mix','Mixed')}</div></div>
    <div><label>Patterns</label><div>${VFORMS.map(fp).join('')}</div></div>
  </div><p class="muted small" style="margin:12px 0 0">Score this session: <b>${S.vb.right}</b> / ${S.vb.total}. <button class="ghost" id="vtab" style="margin-left:8px">${vd.table?'Hide':'Show'} the pattern table</button></p>
  ${vd.table?table:''}</section>
  <section class="panel vq"><div class="vq-p">${esc(q.prompt)}</div>
    ${q.word?`<div class="vq-w ar">${tapAr(q.word)} <button class="vsay" onclick="say('${q.word}')" title="Listen">🔊</button></div>`:''}
    <div class="vq-o">${q.opts.map(o=>{const cls=done?(o.k===q.ans?'right':o.k===vd.pick?'wrong':''):''; return `<button class="rc-o ${o.ar?'ar':''} ${cls}" data-vk="${esc(o.k)}" ${done?'disabled':''}>${esc(o.label)}${o.sub?`<span class="vsub">${o.sub}</span>`:''}</button>`;}).join('')}</div>
    ${done?`<div class="vq-fb ${right?'ok':'no'}"><b>${right?'Correct!':'Not quite.'}</b> Root <span class="ar">${e.root.split(' ').join(' · ')}</span>, pattern <span class="ar">${VPAT[e.form][0]}</span> (Form ${ROMAN[e.form]}, ${esc(e.en)}):
      <div class="vq-row">${e.w.map((w,i)=>`<span class="wchip ${i===q.t?'on':''}"><span class="ar">${w}</span><em>${VTYPE[i][1].split(' (')[0]}</em></span>`).join('')}</div>
      <div class="muted small">Pattern: <span class="ar">${VPAT[e.form].filter(w=>w!=='(varies)').join(' – ')}</span> · ${esc(VMEAN[e.form])}</div></div>
      <div class="rpt-b"><span style="flex:1"></span><button class="cta" id="vnext">Next</button></div>`:''}
  </section>`;
  document.querySelectorAll('[data-vf]').forEach(b=>b.onclick=()=>{const f=+b.dataset.vf; vd.forms=vd.forms.includes(f)?vd.forms.filter(x=>x!==f):[...vd.forms,f].sort((a,b)=>a-b); if(!vd.forms.length) vd.forms=[f]; S.vdForms=vd.forms; save(); vNew(); renderVerbs();});
  document.querySelectorAll('[data-vm]').forEach(b=>b.onclick=()=>{vd.mode=b.dataset.vm; S.vdMode=vd.mode; save(); vNew(); renderVerbs();});
  $('#vtab').onclick=()=>{vd.table=!vd.table; renderVerbs();};
  document.querySelectorAll('[data-vk]').forEach(b=>b.onclick=()=>{ if(vd.pick!==null) return; vd.pick=b.dataset.vk; S.vb.total++; if(vd.pick===q.ans) S.vb.right++; logReview&&logReview(vd.pick===q.ans); save(); const y=scrollY; renderVerbs(); scrollTo(0,y);});
  $('#vnext')&&($('#vnext').onclick=()=>{vNew(); renderVerbs();});
}

// ---------- al-Arbaʿūn al-Nawawiyyah reader ----------
let hd = {n:null, en:false, tash:true, src:'n'};
function renderHadith(){
  curGloss=window.ARBAIN_GLOSS||null;
  const H=window.ARBAIN||[], T=t=>hd.tash?t:stripT(t);
  S.hdRead=S.hdRead||[];
  const head=hadithHead();
  if(!hd.n){
    $('#app').innerHTML=head+`<section class="panel"><p class="muted small" style="margin-top:0">${S.hdRead.length} of ${H.length} read. Tap a ḥadīth to read it; tap any word for its meaning.</p>
      <ol class="chlist hlist">${H.map(h=>`<li><button data-h="${h.n}"><span class="hn">${h.n}</span><span class="ar">${esc(h.t[0])}</span><span class="muted small">${esc(h.t[1])}${S.hdRead.includes(h.n)?' · ✓ read':''}</span></button></li>`).join('')}</ol></section>`;
    document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{hd.n=+b.dataset.h; hd.en=false; renderHadith(); scrollTo(0,0);});
    hadithSwitch(); return;
  }
  const i=H.findIndex(h=>h.n===hd.n), h=H[i], prev=H[i-1], next=H[i+1];
  if(!S.hdRead.includes(h.n)){ S.hdRead.push(h.n); save(); }
  $('#app').innerHTML=head+`<section class="panel bk-read"><div class="bk-top"><button class="ghost" id="hBack">← All forty</button><span style="flex:1"></span>
      <button class="pill" id="hSay" title="Listen">🔊 Listen</button><button class="pill ${hd.tash?'on':''}" id="hT">${hd.tash?'✓ ':''}Tashkīl</button><button class="pill ${hd.en?'on':''}" id="hE">${hd.en?'✓ ':''}English</button></div>
    <div class="bk-h ar"><span class="hnum">${h.n}</span> ${tapAr(T(h.t[0]))}</div><div class="muted small" style="text-align:center;margin:-6px 0 10px">${esc(h.t[1])}</div>
    <div class="bk-text ar" dir="rtl">${h.a.map((p,k)=>`<p>${tapAr(T(p))}</p>${hd.en?`<p class="h-en" dir="ltr">${esc(h.e[k]||'')}</p>`:''}`).join('')}<p class="src">${tapAr(T(h.s))}</p></div>
    <div class="bk-notes"><div class="wp-rl">Key words</div><div class="rc-vocab">${h.v.map(([a,e])=>`<span class="wchip"><span class="ar">${esc(T(a))}</span><em>${esc(e)}</em></span>`).join('')}</div></div>
    <p class="muted small">Tap any word for its meaning, or tap a word → <b>Translate a phrase</b> → the last word to translate several words together. The English is a close rendering written for this site.</p>
    <div class="rpt-b">${prev?`<button class="ghost" id="hP">‹ ${prev.n}</button>`:''}<span style="flex:1"></span>${next?`<button class="cta" id="hN">Next: ${next.n} ›</button>`:''}</div></section>`;
  hadithSwitch();
  $('#hBack').onclick=()=>{hd.n=null; TTS.stop(); renderHadith();};
  $('#hT').onclick=()=>{hd.tash=!hd.tash; const y=scrollY; renderHadith(); scrollTo(0,y);};
  $('#hE').onclick=()=>{hd.en=!hd.en; const y=scrollY; renderHadith(); scrollTo(0,y);};
  $('#hSay').onclick=()=>TTS.say(h.a.join(' '));
  if(prev) $('#hP').onclick=()=>{hd.n=prev.n; TTS.stop(); renderHadith(); scrollTo(0,0);};
  if(next) $('#hN').onclick=()=>{hd.n=next.n; TTS.stop(); renderHadith(); scrollTo(0,0);};
}


// ---------- Ḥadīth tab: al-Arbaʿīn al-Nawawiyyah and Jawāmiʿ al-Akhbār ----------
const HD_SRC={n:['الْأَرْبَعُونَ النَّوَوِيَّةُ','Imam al-Nawawī’s Forty Ḥadīth','The Forty (al-Nawawī)'],
  u:['عُمْدَةُ الْأَحْكَامِ','ʿAbd al-Ghanī al-Maqdisī’s ḥadīth of rulings, all from al-Bukhārī and Muslim','ʿUmdat al-Aḥkām'],
  j:['جَوَامِعُ الْأَخْبَارِ','Al-Saʿdī’s Jawāmiʿ al-Akhbār, with his commentary','Jawāmiʿ al-Akhbār (al-Saʿdī)']};
function hadithHead(){
  const c=HD_SRC[hd.src]||HD_SRC.n;
  return `<div class="pagehead grain g2"><i class="bgl">حديث</i><span class="otag">Ḥadīth</span><div class="ph-ar">${c[0]}</div><div class="ph-en">${c[1]}</div></div>${readTabs('h')}
  <div class="hsw">${Object.entries(HD_SRC).map(([k,v])=>`<button class="pill ${hd.src===k?'on':''}" data-hs="${k}">${v[2]}</button>`).join('')}</div>`;
}
function hadithSwitch(){ document.querySelectorAll('[data-hs]').forEach(b=>b.onclick=()=>{ TTS.stop(); hd.src=b.dataset.hs; if(hd.src!=='n'){ bk.ch=null; } else { bk.h=false; } renderReading(); scrollTo(0,0); }); }
function renderUmdah(){
  const id='umdat-ahkam';
  if(window.UMDAH_BOOK) S.books[id]=window.UMDAH_BOOK;
  if(!S.books[id]){ $('#app').innerHTML=hadithHead()+`<section class="panel"><p class="muted">Couldn’t load ʿUmdat al-Aḥkām — refresh the page.</p></section>`; hadithSwitch(); return; }
  bk.h=true; bk.book=id; return renderBooks();
}
function renderJawami(){
  const id='jawami-akhbar';
  if(S.books[id]){ bk.h=true; bk.book=id; return renderBooks(); }
  curGloss=null; bk.h=false;
  $('#app').innerHTML=hadithHead()+`<section class="panel"><p>Jawāmiʿ al-Akhbār is one of your locked books. Type your password once and it opens here and in My books.</p><button class="cta" id="jwU">🔒 Unlock your books</button></section>`;
  hadithSwitch();
  $('#jwU').onclick=async()=>{ await unlockLibrary(); if(S.books[id]) renderReading(); };
}

// ---------- Qurʾān: all 114 sūrahs ----------
let qr={n:null, en:!!S.qEn, tf:!!S.qTf, playing:null};
const AR_N=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const qTr={};  // Saheeh International, loaded from api.alquran.cloud when a sūrah is opened
function qLoadTr(n){
  if(qTr[n]) return;
  qTr[n]='loading';
  fetch(`https://api.alquran.cloud/v1/surah/${n}/en.sahih`).then(r=>r.json()).then(j=>{ qTr[n]=j.data.ayahs.map(a=>a.text); if(rc.tab==='q'&&qr.n===n){ const y=scrollY; renderQuran(); scrollTo(0,y);} })
    .catch(()=>{ qTr[n]='err'; if(rc.tab==='q'&&qr.n===n) renderQuran(); });
}
let qAudio=null, qTick=null;
// recitation: Shaykh Manṣūr al-Sālimī (mp3quran.net), one file per sūrah plus each āyah's start and end time
const QREC='https://cdn.mp3quran.net/audio/mansour-salimi/r1/', qTime={};
function qTimes(n){
  if(qTime[n]) return Promise.resolve(qTime[n]);
  return fetch(`https://www.mp3quran.net/api/v3/ayat_timing?surah=${n}&read=245`).then(r=>r.json())
    .then(j=>{ const m={}; (Array.isArray(j)?j:[]).forEach(x=>{ if(x.ayah>0) m[x.ayah]=[x.start_time/1000,x.end_time/1000]; }); return qTime[n]=m; })
    .catch(()=>({}));
}
function qStop(){ if(qAudio){ qAudio.pause(); qAudio=null; } if(qTick){ clearInterval(qTick); qTick=null; } qr.playing=null; document.querySelectorAll('.qa.now').forEach(x=>x.classList.remove('now')); }
function qMark(a){ const cur=document.querySelector('.qa.now'); if(cur&&+cur.dataset.a===a) return; if(cur) cur.classList.remove('now'); const el=document.querySelector(`.qa[data-a="${a}"]`); if(el){ el.classList.add('now'); el.scrollIntoView({block:'center',behavior:'smooth'}); } }
async function qPlay(s,from,all){
  qStop(); TTS.stop();
  const my={s,all}; qr.playing=my; renderQuranBtn();
  const T=await qTimes(s); if(qr.playing!==my) return;
  const au=new Audio(QREC+String(s).padStart(3,'0')+'.mp3'); qAudio=au;
  const t0=T[from]?T[from][0]:0, stopAt=!all&&T[from]?T[from][1]:Infinity;
  if(!all && !T[from]){ qStop(); renderQuranBtn(); toast('Couldn’t find that āyah in the recitation'); return; }
  au.onerror=()=>{ if(qr.playing===my){ qStop(); renderQuranBtn(); toast('Couldn’t load the recitation — check your internet connection'); } };
  au.onended=()=>{ if(qr.playing===my){ qStop(); renderQuranBtn(); } };
  const start=()=>{ try{ au.currentTime=t0; }catch(e){} au.play().catch(()=>{}); };
  if(au.readyState>=1) start(); else au.addEventListener('loadedmetadata',start,{once:true});
  qTick=setInterval(()=>{ if(qr.playing!==my||!qAudio) return; const t=au.currentTime;
    if(t>=stopAt){ qStop(); renderQuranBtn(); return; }
    for(const k in T){ if(t>=T[k][0]&&t<T[k][1]){ qMark(+k); break; } } },200);
}
function renderQuranBtn(){ const b=$('#qPlay'); if(b) b.textContent=qr.playing&&qr.playing.all?'⏸ Stop':'▶ Play the sūrah'; }

// ---- Qurʾān vocabulary meter: how much of the Qurʾān your flashcards cover, and the next most useful words ----
// dict/qfreq.json: every dictionary word (lemma) of the Qurʾān with how often it occurs, overall and per sūrah
// (from the Quranic Arabic Corpus morphology, GNU GPL). A word counts as "known" when its flashcard is known
// (interval 4+ days), "learning" when it has been studied, or when you mark it "I know it".
let QF=null;
function qfLoad(){ if(QF) return QF; QF=fetch('dict/qfreq.json?v=2').then(r=>r.json()).then(d=>{ QF=d; if(!qr.n) renderQuran(); return d; }).catch(()=>{ QF=null; }); return QF; }
const qfNorm=w=>(w||'').split(/\s*\/\s*/)[0].replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة$/,'ه').replace(/[،.:!؟?«»()]/g,'').trim().replace(/^ال(?=..)/,'');
function qfStatus(){
  const deck={};
  for(const c of CARDS.concat(Object.values(S.mine||{}).filter(c=>!c.del))){
    const k=qfNorm(c.ar); if(!k) continue; const r=(S.r||{})[c.id], v=r&&!r.del?(r.ivl>=4?2:1):0; if(v>(deck[k]||0)) deck[k]=v; }
  const mk=new Set(S.qKnown||[]);
  return QF.lem.map((x,i)=>mk.has(i)?2:(deck[qfNorm(x[0])]||0));
}
function qfCover(st,list){ let k=0,l=0,t=0; for(const [i,n] of list){ t+=n; if(st[i]===2) k+=n; else if(st[i]===1) l+=n; } return {k:t?100*k/t:0,l:t?100*l/t:0}; }
function qfPanel(){
  if(!QF||QF.then){ qfLoad(); return `<section class="panel qf"><p class="muted small" style="margin:0">Loading your Qurʾān vocabulary…</p></section>`; }
  const st=qfStatus(), all=QF.lem.map((x,i)=>[i,x[3]]), c=qfCover(st,all), nk=st.filter(v=>v===2).length;
  const next=[]; for(let i=0;i<QF.lem.length&&next.length<8;i++) if(!st[i]) next.push(i);
  return `<section class="panel qf"><div class="panel-h"><h2>Your Qurʾān vocabulary</h2></div>
    <div class="qf-big"><b>${c.k.toFixed(1)}%</b> <span class="muted small">of the Qurʾān’s words are ones you know${c.l>=0.1?` · <span class="qf-l">+${c.l.toFixed(1)}% learning</span>`:''}</span></div>
    <div class="qf-bar"><i style="width:${c.k}%"></i><u style="width:${c.l}%"></u></div>
    <p class="muted small">${nk} of ${QF.lem.length.toLocaleString()} different words known. The 500 most common words make up 81% of the Qurʾān, and the top 1,000 make up 89%.</p>
    <div class="wp-rl" style="margin-top:10px">Next most useful words — tap one for its meaning, then add it to your flashcards</div>
    <ul class="qf-next">${next.map(i=>{ const x=QF.lem[i]; return `<li><span class="tw ar" data-o="${esc(x[4])}">${esc(x[0])}</span><span class="qf-m">${esc(x[5]||'')}</span><span class="muted small">${x[3].toLocaleString()}×</span><button class="ghost small" data-qk="${i}" title="I already know this word">I know it</button></li>`; }).join('')}</ul>
  </section>`;
}
function qfBind(){ document.querySelectorAll('[data-qk]').forEach(b=>b.onclick=()=>{ S.qKnown=S.qKnown||[]; S.qKnown.push(+b.dataset.qk); save(); renderQuran(); }); }
function qfSura(n){ if(!QF||QF.then||!QF.sura[n]) return ''; const c=qfCover(qfStatus(),QF.sura[n]); return `<p class="small muted qf-s">You know <b>${c.k.toFixed(0)}%</b> of the words in this sūrah${c.l>=0.5?` (+${c.l.toFixed(0)}% learning)`:''}.</p>`; }
function renderQuran(){
  const Q=window.QURAN||[]; curGloss=window.QURAN_GLOSS||null; S.qRead=S.qRead||[]; qfLoad();
  const head=`<div class="pagehead grain g1"><i class="bgl">قرآن</i><span class="otag">Qurʾān</span><div class="ph-ar">الْقُرْآنُ الْكَرِيمُ</div><div class="ph-en">Tap any word for its meaning, root and form</div></div>${readTabs('q')}`;
  if(!qr.n){
    qStop();
    $('#app').innerHTML=head+qfPanel()+`<section class="panel"><p class="muted small" style="margin-top:0">${S.qRead.length} of ${Q.length} sūrahs read.${S.qPos?' Last read: '+esc((Q.find(x=>x.n===S.qPos)||{}).en||''):''}</p>
      <ol class="chlist qlist">${Q.map(x=>`<li><button data-q="${x.n}"><span class="hn">${x.n}</span><span class="ar">سُورَةُ ${esc(x.ar)}</span><span class="muted small">${esc(x.en)} · ${x.a.length} āyāt${S.qRead.includes(x.n)?' · ✓':''}</span></button></li>`).join('')}</ol></section>`;
    document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ qr.n=+b.dataset.q; renderQuran(); scrollTo(0,0); });
    qfBind(); return;
  }
  const i=Q.findIndex(x=>x.n===qr.n), q=Q[i], prev=Q[i-1], next=Q[i+1];
  if(S.qPos!==q.n||!S.qRead.includes(q.n)){ S.qPos=q.n; if(!S.qRead.includes(q.n)) S.qRead.push(q.n); save(); }
  if(qr.en) qLoadTr(q.n);
  const tr=Array.isArray(qTr[q.n])?qTr[q.n]:null, taf=S.books['tafsir-saadi']&&S.books['tafsir-saadi'].chapters.find(c=>c.id==='ts-'+q.n);
  const TG=qr.tf&&taf?qTafGroups(taf):null;
  if(TG) curGloss=qMergedGloss();
  const ayat=q.a.map((t,k)=>`<div class="qa" data-a="${k+1}"><p class="ar" dir="rtl">${tapAr(t)} <button class="qn" data-p="${k+1}" title="Play this āyah">${AR_N(k+1)}</button></p>${qr.en&&tr?`<p class="q-en">${k+1}. ${esc(tr[k]||'')}</p>`:''}</div>${TG&&TG[k+1]?`<div class="q-taf"><div class="q-taf-h">تَفْسِيرُ السَّعْدِيِّ <span>· āyāt ${TG[k+1].a}–${k+1}</span></div>${TG[k+1].ps.map(x=>`<p class="ar" dir="rtl">${tapAr(x)}</p>`).join('')}</div>`:''}`).join('');
  $('#app').innerHTML=head+`<section class="panel bk-read"><div class="bk-top"><button class="ghost" id="qBack">← All sūrahs</button><span style="flex:1"></span>
      <button class="pill" id="qPlay">▶ Play the sūrah</button><button class="pill ${qr.en?'on':''}" id="qE">${qr.en?'✓ ':''}English</button>${taf?`<button class="pill ${qr.tf?'on':''}" id="qTf">${qr.tf?'✓ ':''}Saʿdī under each āyah</button><button class="pill" id="qTaf">Tafsīr al-Saʿdī</button>`:''}<button class="pill" id="qQz">🎯 Test this sūrah’s words</button></div>
    <div class="bk-h ar">سُورَةُ ${esc(q.ar)}</div><div class="muted small" style="text-align:center;margin:-6px 0 10px">${q.n}. ${esc(q.en)} · ${q.a.length} āyāt</div>${qfSura(q.n)}
    ${q.n!==1&&q.n!==9?`<div class="q-bas ar">${tapAr('بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ')}</div>`:''}
    <div class="q-text">${ayat}</div>
    ${qr.en&&qTr[q.n]==='loading'?'<p class="muted small">Loading the translation…</p>':''}${qr.en&&qTr[q.n]==='err'?'<p class="muted small">Couldn’t load the translation — check your internet connection.</p>':''}
    <p class="muted small">Tap any word for its meaning, root and form. To translate several words together, tap the first word → <b>Translate a phrase</b> → tap the last word. Tap an āyah number to hear it. Recitation: Shaykh Manṣūr al-Sālimī. ${qr.en?'Translation: Saheeh International.':''}${q.src==='tanzil'?' Text: Tanzil Quran Text (Simple), tanzil.net, CC BY 3.0.':''}</p>
    <div class="rpt-b">${prev?`<button class="ghost" id="qP">‹ ${esc(prev.en)}</button>`:''}<span style="flex:1"></span>${next?`<button class="cta" id="qN">Next: ${esc(next.en)} ›</button>`:''}</div></section>`;
  $('#qBack').onclick=()=>{ qStop(); qr.n=null; renderQuran(); };
  $('#qPlay').onclick=()=>{ if(qr.playing&&qr.playing.all){ qStop(); renderQuranBtn(); } else qPlay(q.n,1,true); };
  $('#qE').onclick=()=>{ qr.en=!qr.en; S.qEn=qr.en; save(); const y=scrollY; renderQuran(); scrollTo(0,y); };
  if(taf) $('#qTf').onclick=()=>{ qr.tf=!qr.tf; S.qTf=qr.tf; save(); const y=scrollY; renderQuran(); scrollTo(0,y); };
  $('#qQz').onclick=()=>{ qStop(); qzStart(q); };
  if(taf) $('#qTaf').onclick=()=>{ qStop(); rc.tab='b'; bk.h=false; bk.book='tafsir-saadi'; bk.ch='ts-'+q.n; bk.q=q.n; renderReading(); scrollTo(0,0); };
  document.querySelectorAll('.qn').forEach(b=>b.onclick=e=>{ e.stopPropagation(); qPlay(q.n,+b.dataset.p,false); });
  if(prev) $('#qP').onclick=()=>{ qStop(); qr.n=prev.n; renderQuran(); scrollTo(0,0); };
  if(next) $('#qN').onclick=()=>{ qStop(); qr.n=next.n; renderQuran(); scrollTo(0,0); };
}

// ---------- translate a phrase (several words together) ----------
// Two ways: tap a word → "Translate a phrase from here" → tap the last word; or select the words by dragging.
let phStart=null, phHint=null;
const phClear=()=>document.querySelectorAll('.tw-ph,.tw-ph0').forEach(x=>x.classList.remove('tw-ph','tw-ph0'));
const _closePop=closePop;
closePop=function(){ _closePop(); phClear(); };
function phraseStart(e){
  e&&e.stopPropagation();
  const el=popFor; if(!el) return;
  _closePop(); phClear(); phStart=el; el.classList.add('tw-ph0');
  phHint?.remove(); phHint=document.createElement('div'); phHint.className='ph-hint'; phHint.textContent='Now tap the last word of the phrase (tap empty space to cancel)'; document.body.appendChild(phHint);
}
function phEnd(){ phStart=null; phHint?.remove(); phHint=null; }
// the words between two tapped words, in reading order, inside the same passage
function phSpan(a,b){
  let box=a.parentElement; while(box&&!box.contains(b)) box=box.parentElement;
  if(!box) return [a];
  const all=[...box.querySelectorAll('.tw')]; let i=all.indexOf(a), j=all.indexOf(b); if(i>j) [i,j]=[j,i];
  return all.slice(i,j+1).slice(0,40);
}
const phClean=w=>w.replace(/[،.:!؟?؛«»"()﴿﴾۝–—…\d٠-٩]/g,'').trim();
const phCache={};
async function phTranslate(text){
  if(phCache[text]) return phCache[text];
  const u='https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q='+encodeURIComponent(text);
  const r=await fetch(u); if(!r.ok) throw 0; const j=await r.json();
  return phCache[text]=(j[0]||[]).map(x=>x[0]).join('').trim();
}
function phShow(words){
  if(words.length<2){ if(words[0]) showWord(words[0]); return; }
  _closePop(); phClear();
  words.forEach((w,k)=>w.classList.add(k?'tw-ph':'tw-ph0'));
  const ar=words.map(w=>phClean(w.textContent)).filter(Boolean).join(' ');
  const rows=words.map(w=>{ const t=phClean(w.textContent); if(!t) return '';
    const r=bookLookup(w.textContent)||lookupWord(w.textContent); const e=r&&r.entries&&r.entries[0];
    const pre=r&&r.parts&&r.parts.length?r.parts.map(p=>p[1]).join(' + ')+' + ':'';
    return `<b class="ar">${esc(t)}</b><span>${e?esc(pre+e.e):'<i class="muted">not in the dictionary yet</i>'}</span>`; }).join('');
  pop.innerHTML=`<button class="wp-x" aria-label="Close">×</button>
    <div class="ph-ar ar">${esc(ar)} <button class="wp-say" title="Listen" onclick="say(this.dataset.t,event)" data-t="${esc(ar)}">🔊</button></div>
    <div class="ph-tr" id="phTr">Translating…</div><div class="ph-src">Machine translation (Google): a rough guide, not a tafsīr</div>
    <div class="ph-ww">${rows}</div>`;
  pop.classList.add('on');
  const b=words[0].getBoundingClientRect(), W=innerWidth;
  if(W<600){ pop.style.left='';pop.style.top=''; pop.classList.add('sheet'); }
  else { pop.classList.remove('sheet'); const pw=Math.min(380,W-24); pop.style.width=pw+'px';
    let x=b.left+b.width/2-pw/2; x=Math.max(12,Math.min(W-pw-12,x)); pop.style.left=x+'px';
    const below=b.bottom+10, h=pop.offsetHeight; pop.style.top=(below+h>innerHeight-10? Math.max(10,b.top-h-10):below)+'px'; }
  pop.querySelector('.wp-x').onclick=closePop;
  popFor=words[0];
  phTranslate(ar).then(t=>{ const d=document.getElementById('phTr'); if(d) d.textContent=t||'—'; })
    .catch(()=>{ const d=document.getElementById('phTr'); if(d){ d.textContent='Couldn’t reach the translator (needs internet). The word-by-word meanings are below.'; d.style.fontWeight='400'; d.style.fontSize='14px'; } });
}
// second tap while choosing a phrase
document.addEventListener('click',e=>{
  if(!phStart) return;
  const t=e.target.closest('.tw'); e.stopPropagation(); e.preventDefault();
  const a=phStart; phEnd();
  if(t) phShow(phSpan(a,t)); else phClear();
},true);
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&phStart){ phEnd(); phClear(); } });
// selecting the words by dragging (mouse) or long-press (phone)
let phSelT=null;
function phFromSelection(){
  const sel=getSelection(); if(!sel||sel.isCollapsed||!sel.rangeCount) return;
  const rg=sel.getRangeAt(0), root=rg.commonAncestorContainer.nodeType===1?rg.commonAncestorContainer:rg.commonAncestorContainer.parentElement;
  const ws=[...(root.closest('.tw')?[root.closest('.tw')]:root.querySelectorAll('.tw'))].filter(w=>sel.containsNode(w,true));
  if(ws.length>=2){ sel.removeAllRanges(); phShow(ws); }
}
document.addEventListener('mouseup',e=>{ if(e.target.closest('#wpop')) return; setTimeout(phFromSelection,10); });
document.addEventListener('selectionchange',()=>{ if(!('ontouchstart' in window)) return; clearTimeout(phSelT); phSelT=setTimeout(phFromSelection,700); });


// ---------- al-Saʿdī under each āyah ----------
// The tafsīr chapter is a list of blocks; a group starts with a block like "(١–١١) ﴿…﴾" and its
// commentary is every paragraph after it up to the next group. Returns {lastAyah: {a: firstAyah, ps: [paragraphs]}}.
const qFromAr=d=>+String(d).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
function qTafGroups(ch){
  if(ch.__g) return ch.__g;
  const out={}; let cur=null;
  for(const b of ch.blocks){
    const t=b.p; if(t==null) continue;
    const m=t.match(/^\(([٠-٩]+)(?:\s*[–-]\s*([٠-٩]+))?\)\s*﴿/);
    if(m){ const a=qFromAr(m[1]), z=m[2]?qFromAr(m[2]):a; cur={a,ps:[]}; out[z]=cur;
      const e=t.indexOf('﴾'), rest=e>0?t.slice(e+1).trim():''; if(rest) cur.ps.push(rest);   // commentary written straight after the āyāt
      continue; }
    if(cur) cur.ps.push(t);
  }
  Object.defineProperty(ch,'__g',{value:out,enumerable:false});
  return out;
}
let qMG=null;
function qMergedGloss(){
  const b=S.books['tafsir-saadi'], g=(b&&b.gloss)||{};
  if(qMG&&qMG.src===g) return qMG.g;
  qMG={src:g,g:Object.assign({},g,window.QURAN_GLOSS||{})}; return qMG.g;
}

// ---------- test the words of a sūrah ----------
// Ten words from the sūrah's own glossary: pick the meaning from four. Words you miss can go straight into your flashcards.
let qz=null;
const QZ_SKIP=/particle|pronoun|letter|demonstrative|oath/i;
function qzStart(q){
  const G=window.QURAN_GLOSS||{}, seen=new Set(), pool=[];
  q.a.forEach((t,k)=>t.split(/\s+/).forEach(w0=>{
    const w=w0.replace(/[،.:!؟?؛«»"()﴿﴾–—…\[\]]/g,''); if(!w) return;
    const n=/^[وف]َ/.test(w)?2:/^[وف]/.test(w)?1:0;
    const key=G[w]?w:(n&&G[w.slice(n)]?w.slice(n):null); if(!key) return;
    const g=G[key], plain=stripT(key); if(seen.has(plain)||QZ_SKIP.test(g[2]||'')||plain.length<3) return;
    seen.add(plain); pool.push({ar:key,en:g[0],root:g[1],form:g[2],ay:k+1,ctx:t});
  }));
  if(pool.length<4){ toast('Not enough words in this sūrah’s glossary yet'); return; }
  const qs=shuffle(pool.slice()).slice(0,10).map(x=>{
    const wrong=shuffle(pool.filter(y=>y.en!==x.en).map(y=>y.en).filter((v,i,a)=>a.indexOf(v)===i)).slice(0,3);
    return {...x,opts:shuffle([x.en,...wrong])};
  });
  qz={n:q.n,name:q.en,qs,i:0,pick:null,right:0,missed:[]};
  qzRender();
}
function qzRender(){
  const z=qz, x=z.qs[z.i], done=z.i>=z.qs.length;
  const head=`<div class="pagehead grain g1"><i class="bgl">اختبار</i><span class="otag">Word test</span><div class="ph-ar">كَلِمَاتُ السُّورَةِ</div><div class="ph-en">${esc(z.name)} — choose the meaning of each word</div></div>`;
  if(done){
    const pct=Math.round(100*z.right/z.qs.length);
    $('#app').innerHTML=head+`<section class="panel qz"><div class="qz-score">${z.right} / ${z.qs.length}</div>
      <p class="muted" style="text-align:center">${pct===100?'Full marks, mā shāʾ Allāh!':pct>=70?'Well done — review the ones you missed.':'Keep going — these words come back again and again in the Qurʾān.'}</p>
      ${z.missed.length?`<h3>Words to review</h3><ul class="qz-miss">${z.missed.map(m=>`<li><b class="ar">${esc(m.ar)}</b> <span>${esc(m.en)}</span> <span class="muted small">${esc(m.root||'')} · ${esc(m.form||'')} · āyah ${m.ay}</span></li>`).join('')}</ul>
      <button class="cta" id="qzAdd">＋ Add these ${z.missed.length} to my flashcards</button>`:''}
      <div class="rpt-b"><button class="ghost" id="qzBack">‹ Back to the sūrah</button><span style="flex:1"></span><button class="cta" id="qzAgain">New test</button></div></section>`;
    $('#qzBack').onclick=()=>{ qz=null; renderQuran(); scrollTo(0,0); };
    $('#qzAgain').onclick=()=>{ const q=(window.QURAN||[]).find(s=>s.n===z.n); qzStart(q); scrollTo(0,0); };
    if($('#qzAdd')) $('#qzAdd').onclick=()=>{
      const now=Date.now(); let k=0, dup=0;
      z.missed.forEach(m=>{ if(inDeck(m.ar)){ dup++; return; }
        const c={en:m.en, ar:m.ar, pl:'', g:'', cat:/verb/i.test(m.form||'')?'Verbs':'My Words', ctx:m.ctx, at:0, mine:1, lesson:'Added from reading', ln:100, tr:'', id:String(now+k++)};
        S.mine[c.id]={...c,t:now}; });
      save(); loadMine(); $('#qzAdd').disabled=true;
      toast(k?`Added ${k} card${k>1?'s':''} to your flashcards${dup?` (${dup} already there)`:''}`:'They’re already in your flashcards');
    };
    return;
  }
  const ctx=x.ctx.split(/(\s+)/).map(w=>w.replace(/[﴿﴾]/g,'')===x.ar||stripT(w).endsWith(stripT(x.ar))&&stripT(w).length-stripT(x.ar).length<=2?`<mark>${esc(w)}</mark>`:esc(w)).join('');
  $('#app').innerHTML=head+`<section class="panel qz"><div class="qz-top"><span class="muted small">Word ${z.i+1} of ${z.qs.length}</span><span class="muted small">${z.right} right</span></div>
    <div class="qz-w ar">${esc(x.ar)}</div><p class="qz-ctx ar" dir="rtl">${ctx} <span class="muted">(${AR_N(x.ay)})</span></p>
    <div class="qz-opts">${x.opts.map(o=>`<button class="rc-o ${z.pick?(o===x.en?'right':o===z.pick?'wrong':''):''}" data-o="${esc(o)}" ${z.pick?'disabled':''}>${esc(o)}</button>`).join('')}</div>
    ${z.pick?`<p class="muted small qz-info">Root ${esc(x.root||'—')} · ${esc(x.form||'')}</p><div class="rpt-b"><span style="flex:1"></span><button class="cta" id="qzNext">${z.i+1<z.qs.length?'Next word ›':'See my score'}</button></div>`:`<div class="rpt-b"><button class="ghost" id="qzQuit">‹ Stop</button></div>`}</section>`;
  document.querySelectorAll('.qz-opts .rc-o').forEach(b=>b.onclick=()=>{ z.pick=b.dataset.o; const ok=z.pick===x.en; if(ok) z.right++; else z.missed.push(x); logReview(ok); qzRender(); });
  if($('#qzNext')) $('#qzNext').onclick=()=>{ z.i++; z.pick=null; qzRender(); };
  if($('#qzQuit')) $('#qzQuit').onclick=()=>{ qz=null; renderQuran(); };
}

