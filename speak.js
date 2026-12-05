// ---------- Speaking: say it in Arabic, read aloud, and answer questions out loud ----------
// Uses the browser's speech recognition (Arabic) to hear you and checks each word against the target.
// Where the browser has no speech recognition, you can still record yourself and compare with the model audio.
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let spk={mode:S.spMode||'say', src:S.spSrc||'phrases', item:null, heard:'', alts:[], listening:false, result:null, rec:null, recURL:null, recOn:false, showAns:false, score:S.spScore||{n:0,good:0}};
const SP_QUESTIONS=[
  ['مَا اسْمُكَ؟','What is your name?','اِسْمِي ...'],
  ['مِنْ أَيْنَ أَنْتَ؟','Where are you from?','أَنَا مِنْ ...'],
  ['كَيْفَ حَالُكَ؟','How are you?','أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلهِ.'],
  ['أَيْنَ تَسْكُنُ؟','Where do you live?','أَسْكُنُ فِي ...'],
  ['كَمْ عُمُرُكَ؟','How old are you?','عُمُرِي ... سَنَةً.'],
  ['مَاذَا تَدْرُسُ؟','What do you study?','أَدْرُسُ ...'],
  ['لِمَاذَا تَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ؟','Why are you learning Arabic?','أَتَعَلَّمُ الْعَرَبِيَّةَ لِأَفْهَمَ الْقُرْآنَ وَالسُّنَّةَ.'],
  ['مَا السُّورَةُ الَّتِي تُحِبُّهَا؟','Which sūrah do you love?','أُحِبُّ سُورَةَ ...'],
  ['مَاذَا أَكَلْتَ الْيَوْمَ؟','What did you eat today?','أَكَلْتُ ...'],
  ['مَتَى تَسْتَيْقِظُ؟','When do you wake up?','أَسْتَيْقِظُ فِي السَّاعَةِ ...'],
  ['مَاذَا تَفْعَلُ بَعْدَ صَلَاةِ الْفَجْرِ؟','What do you do after Fajr?','بَعْدَ صَلَاةِ الْفَجْرِ أَقْرَأُ ...'],
  ['كَمْ أَخًا لَكَ؟','How many brothers do you have?','لِي ... إِخْوَةٍ.'],
  ['مَنْ صَدِيقُكَ؟','Who is your friend?','صَدِيقِي ...'],
  ['مَا لَوْنُكَ الْمُفَضَّلُ؟','What is your favourite colour?','لَوْنِي الْمُفَضَّلُ ...'],
  ['أَيْنَ تُصَلِّي الْجُمُعَةَ؟','Where do you pray Jumuʿah?','أُصَلِّي الْجُمُعَةَ فِي الْمَسْجِدِ ...'],
  ['مَا الْكِتَابُ الَّذِي تَقْرَؤُهُ الْآنَ؟','Which book are you reading now?','أَقْرَأُ الْآنَ كِتَابَ ...'],
  ['صِفْ بَيْتَكَ.','Describe your house.','بَيْتِي كَبِيرٌ، فِيهِ ...'],
  ['مَاذَا فَعَلْتَ أَمْسِ؟','What did you do yesterday?','أَمْسِ ذَهَبْتُ إِلَى ...'],
  ['مَا الْجَوُّ الْيَوْمَ؟','What is the weather like today?','الْجَوُّ الْيَوْمَ ...'],
  ['مَا هِوَايَتُكَ؟','What is your hobby?','هِوَايَتِي ...']];
const spNorm=t=>(t||'').replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[^ء-ي\s]/g,' ').replace(/\s+/g,' ').trim();
function spLev(a,b){ const m=a.length,n=b.length; if(!m||!n) return m||n; let p=[...Array(n+1).keys()];
  for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }
// mark each target word: 'ok' (said), 'near' (one letter off, or said without/with ال), 'miss'
function spCompare(target,heard){
  const T=target.split(/\s+/).filter(w=>spNorm(w)), H=spNorm(heard).split(' ').filter(Boolean), used=new Set();
  const marks=T.map(w=>{ const n=spNorm(w), bare=n.replace(/^(وال|فال|بال|ال|و|ف)/,'');
    let best=null;
    H.forEach((h,i)=>{ if(used.has(i)) return; const hb=h.replace(/^(وال|فال|بال|ال|و|ف)/,'');
      const d=h===n?0:(hb===bare&&bare.length>1)?0.5:spLev(h,n)<=(n.length>=6?2:n.length>=4?1:0)?1:9;
      if(d<9&&(!best||d<best.d)) best={i,d}; });
    if(best){ used.add(best.i); return best.d===0?'ok':'near'; } return 'miss'; });
  const pts=marks.reduce((a,m)=>a+(m==='ok'?1:m==='near'?.6:0),0);
  return {T,marks,pct:T.length?Math.round(100*pts/T.length):0};
}
function spPool(){
  const ok=a=>a&&a.split(/\s+/).length<=14;
  if(spk.src==='phrases') return CARDS.filter(c=>c.cat==='Common Phrases'&&ok(c.ar)).map(c=>({ar:c.ar.split(/\s*\/\s*/)[0],en:c.en,aud:c.aud}));
  if(spk.src==='sentences') return (window.SENTENCES||[]).filter(x=>ok(x.ar)).map(x=>({ar:x.ar,en:x.en}));
  if(spk.src==='mine') return Object.values(S.mine||{}).concat(CARDS.filter(c=>c.cat!=='Common Phrases')).filter(c=>c.ar&&(S.r||{})[c.id]).map(c=>({ar:c.ar.split(/\s*\/\s*/)[0],en:c.en,aud:c.aud}));
  if(spk.src==='quran'){ const out=[]; (window.QURAN||[]).forEach(q=>q.a.forEach((t,i)=>{ const n=t.split(/\s+/).length; if(n>=2&&n<=7) out.push({ar:t,en:`${q.en} ${q.n}:${i+1}`,ref:[q.n,i+1]}); })); return out; }
  return [];
}
function spNew(){
  spk.result=null; spk.heard=''; spk.alts=[]; spk.showAns=false; spRecClear();
  if(spk.mode==='ask'){ const q=SP_QUESTIONS[Math.floor(Math.random()*SP_QUESTIONS.length)]; spk.item={ar:q[0],en:q[1],model:q[2]}; return; }
  const P=spPool(); spk.item=P.length?P[Math.floor(Math.random()*P.length)]:null;
}
function spListen(){
  if(!SR){ toast('Your browser can’t hear speech — use “Record myself” instead (or open the site in Chrome or Safari).'); return; }
  if(spk.listening){ try{spk.rec&&spk.rec.stop();}catch(e){} return; }
  TTS.stop&&TTS.stop();
  const r=new SR(); r.lang='ar-SA'; r.interimResults=true; r.maxAlternatives=4; r.continuous=false;
  spk.rec=r; spk.listening=true; spk.heard=''; spk.alts=[]; renderSpeak();
  r.onresult=e=>{ const res=e.results[e.results.length-1]; spk.heard=[...e.results].map(x=>x[0].transcript).join(' ');
    if(res.isFinal) spk.alts=[...res].map(a=>a.transcript); const h=$('#spHeard'); if(h) h.textContent=spk.heard; };
  r.onerror=e=>{ spk.listening=false; toast(e.error==='not-allowed'?'Allow the microphone for this site to practise speaking':e.error==='no-speech'?'I didn’t hear anything — try again a little louder':'Speech recognition stopped ('+e.error+')'); renderSpeak(); };
  r.onend=()=>{ spk.listening=false; spGrade(); renderSpeak(); };
  try{ r.start(); }catch(e){ spk.listening=false; renderSpeak(); }
}
function spGrade(){
  if(!spk.heard||spk.mode==='ask'){ if(spk.heard&&spk.mode==='ask'){ spk.score.n++; S.spScore=spk.score; save(); } return; }
  const target=spk.item.ar; let best=spCompare(target,spk.heard);
  (spk.alts||[]).forEach(a=>{ const c=spCompare(target,a); if(c.pct>best.pct){ best=c; spk.heard=a; } });
  spk.result=best; spk.score.n++; if(best.pct>=80) spk.score.good++; S.spScore=spk.score; save(); logReview(best.pct>=80);
}
// ---- record yourself (works in every browser with a microphone) ----
let spMR=null, spChunks=[];
function spRecClear(){ if(spk.recURL){ URL.revokeObjectURL(spk.recURL); spk.recURL=null; } }
async function spRecord(){
  if(spk.recOn&&spMR){ spMR.stop(); return; }
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    spChunks=[]; spMR=new MediaRecorder(st); spMR.ondataavailable=e=>spChunks.push(e.data);
    spMR.onstop=()=>{ st.getTracks().forEach(t=>t.stop()); spRecClear(); spk.recURL=URL.createObjectURL(new Blob(spChunks,{type:spMR.mimeType||'audio/webm'})); spk.recOn=false; renderSpeak(); };
    spMR.start(); spk.recOn=true; renderSpeak();
  }catch(e){ toast('Allow the microphone for this site to record yourself'); }
}
function spPlayModel(){ const it=spk.item; if(!it) return;
  if(it.aud){ new Audio(it.aud).play().catch(()=>TTS.say(it.ar)); } else TTS.say(spk.mode==='ask'&&spk.showAns?it.model:it.ar); }

function renderSpeak(){
  if(!spk.item) spNew();
  const it=spk.item, R=spk.result;
  const head=`<div class="pagehead grain g2"><i class="bgl">كلام</i><span class="otag">Speaking</span><div class="ph-ar">تَكَلَّمْ بِالْعَرَبِيَّةِ</div><div class="ph-en">Say it out loud — the site listens and checks every word</div></div>`;
  const M=(k,l)=>`<button class="${spk.mode===k?'on':''}" data-spm="${k}">${l}</button>`;
  const Sx=(k,l)=>`<button class="pill ${spk.src===k?'on':''}" data-sps="${k}">${l}</button>`;
  const hide=spk.mode==='say'&&!R&&!spk.showAns;   // in “Say it in Arabic” the Arabic stays hidden until you’ve tried
  let prompt;
  if(!it) prompt=`<p class="muted">Nothing to practise here yet — choose another set.</p>`;
  else if(spk.mode==='ask') prompt=`<div class="sp-p ar">${tapAr(it.ar)}</div><div class="muted sp-en">${esc(it.en)}</div><p class="muted small sp-tip">Answer out loud in a full sentence. ${spk.showAns?`Model answer: <span class="ar sp-model">${esc(it.model)}</span>`:'<button class="ghost small" id="spModel">Show a model answer</button>'}</p>`;
  else if(spk.mode==='say') prompt=`<div class="sp-en big">${esc(it.en)}</div><div class="sp-p ar ${hide?'sp-hide':''}">${hide?'••• say it in Arabic •••':tapAr(it.ar)}</div>`;
  else prompt=`<div class="sp-p ar">${tapAr(it.ar)}</div><div class="muted sp-en">${esc(it.en)}</div>`;
  const marks=R?`<div class="sp-res ar" dir="rtl">${R.T.map((w,i)=>`<span class="sp-${R.marks[i]}">${esc(w)}</span>`).join(' ')}</div>
    <div class="sp-score ${R.pct>=80?'ok':R.pct>=50?'mid':'no'}">${R.pct}%</div>
    <p class="small muted" style="text-align:center">${R.pct>=90?'Excellent — mā shāʾ Allāh!':R.pct>=80?'Very good. Listen once more and repeat it.':R.pct>=50?'Getting there — listen to the red words and try again.':'Listen to it first, then say it slowly, word by word.'}
     <br><span class="sp-ok">green</span> = said · <span class="sp-near">orange</span> = nearly · <span class="sp-miss">red</span> = missed</p>`:'';
  $('#app').innerHTML=head+`<div class="rtabs">${M('say','Say it in Arabic')}${M('read','Read aloud')}${M('ask','Answer questions')}</div>
  ${spk.mode!=='ask'?`<section class="panel sp-set"><label class="small muted">Practise with</label><div>${Sx('phrases','Everyday phrases')}${Sx('sentences','Sentences')}${Sx('mine','Words I’ve studied')}${spk.mode==='read'?Sx('quran','Short āyāt'):''}</div></section>`:''}
  <section class="panel sp">
    <div class="qz-top"><span class="muted small">${{say:'Say this in Arabic',read:'Read this out loud',ask:'Answer this question'}[spk.mode]}</span><span class="muted small">${spk.score.good} / ${spk.score.n} spoken well</span></div>
    ${prompt}
    <div class="sp-mic-row"><button class="sp-mic ${spk.listening?'on':''}" id="spMic" ${!it?'disabled':''} title="Tap and speak">${spk.listening?'■':'🎤'}</button></div>
    <p class="sp-heard" id="spHeard" dir="rtl">${esc(spk.heard)||`<span class="muted small" dir="ltr">${SR?(spk.listening?'Listening… speak now':'Tap the microphone and speak'):'This browser can’t recognise speech — use “Record myself” below, or open the site in Chrome or Safari.'}</span>`}</p>
    ${marks}
    <div class="sp-btns">
      ${it?`<button class="ghost" id="spHear">🔊 ${spk.mode==='ask'?'Hear the question':'Hear it'}</button>`:''}
      ${spk.mode==='say'&&!R&&!spk.showAns&&it?`<button class="ghost" id="spReveal">Show the Arabic</button>`:''}
      <button class="ghost ${spk.recOn?'on':''}" id="spRec">${spk.recOn?'■ Stop recording':'⏺ Record myself'}</button>
      ${spk.recURL?`<audio controls src="${spk.recURL}" class="sp-audio"></audio>`:''}
      <span style="flex:1"></span>
      ${R&&R.pct<80?`<button class="ghost" id="spAgain">Try again</button>`:''}
      <button class="cta" id="spNext">Next ›</button>
    </div>
  </section>
  <section class="panel"><div class="panel-h"><h2>Tips</h2></div><ul class="ir-key small">
    <li>Use headphones or a quiet room, hold the phone close and speak clearly at a normal speed.</li>
    <li>Pronounce the last vowel of each word — the app ignores vowels when it checks, but your teacher won’t!</li>
    <li>Use <b>Record myself</b> to hear your own ḥ / ʿ / q / ḍ against the model audio.</li>
    <li>Speech recognition works best in Chrome (Android, computer) and Safari (iPhone). Allow the microphone when asked.</li></ul></section>`;
  document.querySelectorAll('[data-spm]').forEach(b=>b.onclick=()=>{ spk.mode=b.dataset.spm; S.spMode=spk.mode; if(spk.mode!=='read'&&spk.src==='quran') spk.src='phrases'; S.spSrc=spk.src; save(); spk.item=null; renderSpeak(); });
  document.querySelectorAll('[data-sps]').forEach(b=>b.onclick=()=>{ spk.src=b.dataset.sps; S.spSrc=spk.src; save(); spk.item=null; renderSpeak(); });
  $('#spMic').onclick=spListen;
  $('#spNext').onclick=()=>{ spNew(); renderSpeak(); };
  $('#spRec').onclick=spRecord;
  if($('#spHear')) $('#spHear').onclick=spPlayModel;
  if($('#spReveal')) $('#spReveal').onclick=()=>{ spk.showAns=true; renderSpeak(); };
  if($('#spModel')) $('#spModel').onclick=()=>{ spk.showAns=true; renderSpeak(); };
  if($('#spAgain')) $('#spAgain').onclick=()=>{ spk.result=null; spk.heard=''; renderSpeak(); };
}
