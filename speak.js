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
  spk.result=null; spk.heard=''; spk.alts=[]; spk.showAns=false; spk.tips=null; spk.better=''; spk.by=''; spk.status=''; spRecClear(); spk.tries=0; spk.fixShown=false;
  if(spk.mode==='ask'){ const q=SP_QUESTIONS[Math.floor(Math.random()*SP_QUESTIONS.length)]; spk.item={ar:q[0],en:q[1],model:q[2]}; return; }
  spk.recent=spk.recent||[];
  let it=null;
  // “Sentences” never runs out: most of them are freshly built by the sentence generator, the rest come from the hand-written list
  if(spk.src==='sentences'&&window.makeSentence&&Math.random()<.75){
    const d=[1,1,2,2,3,3,4][Math.floor(Math.random()*7)];
    for(let k=0;k<5&&!it;k++){ const r=makeSentence({d,ok:()=>true,avoid:new Set(spk.recent)}); if(r) it={ar:r.ar,en:r.en,gen:1}; }
  }
  if(!it){ const P=spPool().filter(x=>!spk.recent.includes(x.ar)), Q=P.length?P:spPool(); it=Q.length?Q[Math.floor(Math.random()*Q.length)]:null; }
  spk.item=it; if(it){ spk.recent.push(it.ar); if(spk.recent.length>40) spk.recent.shift(); }
}
function spListenBrowser(){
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

// ---- the listener: record → Gemini (best) → Whisper on this device (backup); “Browser” keeps the old live recogniser ----
const SP_ENG={auto:'Gemini (best)',device:'Whisper (on this device)',browser:'Browser (live)'};
function spEngine(){ return SP_ENG[S.spEng]?S.spEng:'auto'; }
async function spListen(){
  if(spEngine()==='browser') return spListenBrowser();
  if(spk.recOn&&spMR){ if(spMR.state==='recording') spMR.stop(); return; }   // second tap = finished
  if(spk.busy) return;
  TTS.stop&&TTS.stop();
  let st; try{ st=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ toast('Allow the microphone for this site to practise speaking'); return; }
  spChunks=[]; spMR=new MediaRecorder(st); spMR.ondataavailable=e=>{ if(e.data&&e.data.size) spChunks.push(e.data); };
  const auto=setTimeout(()=>{ if(spMR&&spMR.state==='recording') spMR.stop(); },25000);
  spMR.onstop=async()=>{
    clearTimeout(auto); st.getTracks().forEach(t=>t.stop());
    spk.listening=false; spk.recOn=false;
    const blob=new Blob(spChunks,{type:spMR.mimeType||'audio/webm'}); spRecClear(); spk.recURL=URL.createObjectURL(blob);
    spk.busy=true; spk.status='Checking what you said…'; renderSpeak();
    try{ const r=await spHear(blob); spk.heard=r.heard; spk.tips=r.tips; spk.better=r.better; spk.by=r.by; spk.secs=r.secs||0; spk.alts=[]; spk.status=''; }
    catch(e){ spk.busy=false; spk.heard=''; spk.status=(e&&e.message)||'Something went wrong — try again.'; renderSpeak(); return; }
    spk.busy=false;
    if(!spk.heard){ spk.status='I didn’t catch any Arabic — try again a little louder and closer to the microphone.'; renderSpeak(); return; }
    spGrade(); renderSpeak();
  };
  spk.heard=''; spk.tips=null; spk.better=''; spk.by=''; spk.result=null;
  spk.listening=true; spk.recOn=true; spk.status='Listening… tap ■ when you’ve finished'; spMR.start(); renderSpeak();
}
// recording → 16 kHz mono samples
async function spDecode(blob){
  const buf=await blob.arrayBuffer(), AC=window.AudioContext||window.webkitAudioContext, ctx=new AC();
  const ab=await new Promise((ok,no)=>{ const p=ctx.decodeAudioData(buf,ok,no); if(p&&p.then) p.then(ok,no); });
  try{ ctx.close(); }catch(_){}
  const n=Math.max(1,Math.round(ab.duration*16000)), off=new OfflineAudioContext(1,n,16000), src=off.createBufferSource();
  src.buffer=ab; src.connect(off.destination); src.start(0);
  return (await off.startRendering()).getChannelData(0);
}
// cut the silence before and after speaking (keeps ¼ s either side)
function spTrim(pcm){
  const W=320, loud=[]; let peak=0;
  for(let i=0;i<pcm.length;i+=W){ let e=0; for(let j=i;j<Math.min(i+W,pcm.length);j++) e+=pcm[j]*pcm[j]; e=Math.sqrt(e/W); loud.push(e); if(e>peak) peak=e; }
  const th=Math.max(0.01,peak*0.08); let a=loud.findIndex(e=>e>th), b=loud.length-1-[...loud].reverse().findIndex(e=>e>th);
  if(a<0) return pcm.subarray(0,0);
  a=Math.max(0,a*W-4000); b=Math.min(pcm.length,(b+1)*W+4000);
  return pcm.subarray(a,b);
}
function spWav64(pcm){
  const b=new ArrayBuffer(44+pcm.length*2), v=new DataView(b), w=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
  w(0,'RIFF'); v.setUint32(4,36+pcm.length*2,true); w(8,'WAVE'); w(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,16000,true); v.setUint32(28,32000,true); v.setUint16(32,2,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,pcm.length*2,true);
  for(let i=0;i<pcm.length;i++){ const x=Math.max(-1,Math.min(1,pcm[i])); v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true); }
  let bin=''; const u=new Uint8Array(b); for(let i=0;i<u.length;i+=0x8000) bin+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));
  return btoa(bin);
}
async function spHear(blob){
  let pcm=await spDecode(blob);
  pcm=spTrim(pcm);
  if(pcm.length<16000*0.4) throw new Error('That was too short — hold the microphone and speak, then tap ■.');
  const it=spk.item||{}, target=it.ar||'', quran=spk.mode==='read'&&spk.src==='quran';
  if(spEngine()==='auto'&&navigator.onLine!==false){
    if(!window.AIPassage) await new Promise(r=>{ addEventListener('aiready',r,{once:true}); setTimeout(r,4000); });
    if(window.AIPassage&&AIPassage.hear){
      try{ const r=await AIPassage.hear(spWav64(pcm),target,spk.mode,it.en||''); return {...r,by:'gemini'}; }
      catch(e){ console.warn('Gemini listener failed, using Whisper on this device',e); }
    }
  }
  return {heard:await spWhisper(pcm,quran?'quran':'general'),tips:[],better:'',by:quran?'device-quran':'device'};
}
let spW=null, spWid=0; const spWjobs={};
function spWhisper(pcm,kind){
  if(!spW){
    spW=new Worker('whisper-worker.js?v=1',{type:'module'});
    spW.onmessage=e=>{ const m=e.data||{};
      if(m.type==='progress'){ if(m.ready) return; const h=$('#spHeard'); spk.status=`Downloading the on-device listener (once only)… ${m.pct||0}%`; if(h) h.innerHTML=`<span class="muted small" dir="ltr">${esc(spk.status)}</span>`; return; }
      const j=spWjobs[m.id]; if(!j) return; delete spWjobs[m.id];
      if(m.type==='done') j.ok(m.text); else j.no(new Error('The on-device listener couldn’t run here ('+String(m.message||'').slice(0,80)+'). Try “Browser (live)” below.'));
    };
    spW.onerror=e=>{ Object.values(spWjobs).forEach(j=>j.no(new Error('The on-device listener couldn’t start in this browser. Try “Browser (live)” below.'))); for(const k in spWjobs) delete spWjobs[k]; spW=null; };
  }
  return new Promise((ok,no)=>{ const id=++spWid; spWjobs[id]={ok,no}; spW.postMessage({id,kind,audio:pcm}); });
}
function spHint(dlg){
  if(spk.status) return spk.status;
  if(spEngine()==='browser') return SR?(spk.listening?'Listening… speak now':dlg?'Tap the microphone and say your line':'Tap the microphone and speak'):'This browser can’t recognise speech live — choose another listener below.';
  return dlg?'Tap the microphone, say your line, then tap ■':'Tap the microphone, speak, then tap ■';
}
// first try under 80%: show which words were wrong, but hold back the fix so the learner corrects themselves first
function spHold(){ return !!(spk.result&&spk.result.pct<80&&spk.tries===1&&!spk.fixShown); }
function spExtras(){
  const by={gemini:'Heard by Gemini'+(spk.secs?` · ${spk.secs} s`:''),device:'Heard on this device (Whisper)','device-quran':'Heard on this device (Whisper, Qurʾān model)'}[spk.by]||'';
  if(spHold()) return `<div class="sp-hold small">Not quite — the red words need fixing. Have another go before you see the correction.<div class="rpt-b" style="justify-content:center;margin-top:6px"><button class="ghost" id="spFix">Show the fix</button></div></div>${spk.recURL&&!spk.recOn?`<audio controls src="${spk.recURL}" class="sp-audio"></audio>`:''}`;
  return `${spk.tips&&spk.tips.length?`<ul class="sp-tips small">${spk.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${spk.better?`<div class="sp-better"><span class="small muted">A correct way to say it</span><div class="ar" dir="rtl">${tapAr(spk.better)}</div></div>`:''}${spk.recURL&&!spk.recOn?`<audio controls src="${spk.recURL}" class="sp-audio"></audio>`:''}${by?`<p class="small muted" style="text-align:center;margin:4px 0 0">${by}</p>`:''}`;
}
function spEngRow(){ return `<div class="sp-eng"><span class="small muted">Listener</span>${Object.entries(SP_ENG).map(([k,l])=>`<button class="pill ${spEngine()===k?'on':''}" data-speng="${k}">${l}</button>`).join('')}</div>`; }
function spBindEng(){ document.querySelectorAll('[data-speng]').forEach(b=>b.onclick=()=>{ S.spEng=b.dataset.speng; save(); spk.status=''; renderSpeak(); }); }

// ---- 🎯 Speaking tasks: a goal and target words, spoken freely; Gemini checks it and gives a better version ----
const TASKS=[
  'Describe what you did yesterday, from fajr until you slept, in 4–5 sentences.',
  'Retell the story of a prophet you know (for example Yūsuf, Mūsā or Ibrāhīm, ʿalayhim al-salām) in 5 sentences.',
  'Explain to a friend why seeking knowledge is important, in 4 sentences.',
  'Describe your family: who they are, what they do and what you love about them, in 4–5 sentences.',
  'Describe your local masjid and what happens there in a week, in 4–5 sentences.',
  'Tell me about a book you have read: what it is about and what you learned, in 4 sentences.',
  'Describe your plans for next week and why, using the future tense (سَـ / سَوْفَ), in 4–5 sentences.',
  'Give advice to a new student of Arabic: what to do every day, using commands, in 4 sentences.',
  'Describe a journey you made: where you went, how, with whom and what happened, in 5 sentences.',
  'Explain how you prepare for and pray ṣalāh, step by step, in 5 sentences.'
];
function taskNew(){
  const pool=Object.values(S.mine||{}).concat(CARDS.filter(c=>c.cat!=='Common Phrases'&&!/phrase/i.test(c.cat||''))).filter(c=>c.ar&&!/\s/.test(c.ar.split(/\s*\/\s*/)[0].trim()));
  const studied=pool.filter(c=>(S.r||{})[c.id]), src=studied.length>=8?studied:pool;
  const words=[], seen=new Set();
  for(let n=0;n<200&&words.length<4;n++){ const c=src[Math.floor(Math.random()*src.length)]; if(!c) break; const ar=c.ar.split(/\s*\/\s*/)[0].trim(); if(seen.has(ar)) continue; seen.add(ar); words.push({ar,en:c.en}); }
  let t; do{ t=TASKS[Math.floor(Math.random()*TASKS.length)]; }while(spk.task&&t===spk.task.en&&TASKS.length>1);
  spk.task={en:t,words,used:null};
  spk.item={ar:'',en:`${t} Try to use: ${words.map(w=>w.ar+' ('+w.en+')').join(', ')}`};
  spk.heard=''; spk.tips=null; spk.better=''; spk.by=''; spk.status=''; spk.result=null; spk.tries=0; spk.fixShown=false; spRecClear();
}
const tNorm=w=>(w||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[،.:!؟?«»]/g,'');
function taskUsed(ar,heard){
  let core=tNorm(ar).replace(/^ال/,'').replace(/[هاي]$/,''); if(core.length<2) core=tNorm(ar);
  return heard.split(/\s+/).some(h=>{ const x=tNorm(h).replace(/^(وال|فال|بال|لل|ال|و|ف|ب|ل)/,''); return x.includes(core)||(core.length>=3&&x.length>=3&&core.includes(x)); });
}
function renderTask(head,tabs){
  if(!spk.task) taskNew();
  const T=spk.task, U=T.used;
  $('#app').innerHTML=head+tabs+`<section class="panel sp">
    <div class="qz-top"><span class="muted small">Speaking task</span><span class="muted small">${spk.score.n} attempts</span></div>
    <p class="sp-task">${esc(T.en)}</p>
    <div class="sp-words"><span class="small muted">Use these words</span>${T.words.map((w,i)=>`<span class="sp-wd ${U?(U[i]?'ok':'no'):''}"><b class="ar">${esc(w.ar)}</b> <span class="small">${esc(w.en)}</span>${U?(U[i]?' ✓':' ✗'):''}</span>`).join('')}</div>
    <div class="sp-mic-row"><button class="sp-mic ${spk.listening?'on':''}" id="spMic" title="Tap and speak">${spk.listening?'■':'🎤'}</button></div>
    <p class="sp-heard" id="spHeard" dir="rtl">${esc(spk.heard)||`<span class="muted small" dir="ltr">${esc(spk.status||(spEngine()==='browser'?'Tap the microphone and speak':'Tap the microphone, speak for as long as you need, then tap ■'))}</span>`}</p>
    ${U?`<p class="small muted" style="text-align:center">You used ${U.filter(Boolean).length} of ${U.length} target words.</p>`:''}
    ${spExtras()}
    <div class="sp-btns"><button class="ghost" id="tkNew">↻ Another task</button><span style="flex:1"></span>${spk.heard?`<button class="cta" id="tkAgain">Try it again</button>`:''}</div>
  </section>
  <section class="panel">${spEngRow()}</section>
  <section class="panel"><div class="panel-h"><h2>How to use it</h2></div><ul class="ir-key small">
    <li>Plan for a few seconds, then speak in full sentences — it doesn’t have to be perfect.</li>
    <li>Read Gemini’s better version out loud, then do the same task again: repeating a task is what builds fluency.</li>
    <li>Free tasks need Gemini for the tips and the better version; Whisper only writes down what you said.</li></ul></section>`;
  spBindTabs(); spBindEng();
  $('#spMic').onclick=spListen;
  $('#tkNew').onclick=()=>{ taskNew(); renderSpeak(); };
  if($('#tkAgain')) $('#tkAgain').onclick=()=>{ spk.heard=''; spk.tips=null; spk.better=''; spk.by=''; spk.status=''; T.used=null; renderSpeak(); };
}
function spGrade(){
  if(spk.mode==='task'){ if(spk.heard&&spk.task){ spk.task.used=spk.task.words.map(w=>taskUsed(w.ar,spk.heard)); spk.score.n++; S.spScore=spk.score; save(); } return; }
  if(!spk.heard||spk.mode==='ask'){ if(spk.heard&&spk.mode==='ask'){ spk.score.n++; S.spScore=spk.score; save(); } return; }
  const target=spk.item.ar; let best=spCompare(target,spk.heard);
  (spk.alts||[]).forEach(a=>{ const c=spCompare(target,a); if(c.pct>best.pct){ best=c; spk.heard=a; } });
  spk.tries=(spk.tries||0)+1;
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

function spBindTabs(){ document.querySelectorAll('[data-spm]').forEach(b=>b.onclick=()=>{ TTS.stop&&TTS.stop(); if(typeof lsStop==='function') lsStop(); spk.mode=b.dataset.spm; S.spMode=spk.mode; if(spk.mode!=='read'&&spk.src==='quran') spk.src='phrases'; S.spSrc=spk.src; save(); spk.item=null; spk.dlg=null; spk.result=null; spk.tries=0; spk.fixShown=false; spk.heard=''; renderSpeak(); }); }
function renderSpeak(){
  { const _D=(spk.mode==='dlg'&&spk.dlg&&typeof dlgFind==='function')?dlgFind(spk.dlg.id):null; curGloss=(_D&&_D.g&&Object.keys(_D.g).length)?_D.g:null; }
  if(!spk.item&&spk.mode!=='dlg'&&spk.mode!=='listen') spNew();
  const it=spk.item, R=spk.result;
  const head=`<div class="pagehead grain g2"><i class="bgl">كلام</i><span class="otag">Speaking &amp; Listening</span><div class="ph-ar">${spk.mode==='listen'?'اسْتَمِعْ وَافْهَمْ':'تَكَلَّمْ بِالْعَرَبِيَّةِ'}</div><div class="ph-en">${spk.mode==='listen'?'Someone speaks — you answer questions about it':'Say it out loud — the site listens and checks every word'}</div></div>`;
  const M=(k,l)=>`<button class="${spk.mode===k?'on':''}" data-spm="${k}">${l}</button>`;
  const Sx=(k,l)=>`<button class="pill ${spk.src===k?'on':''}" data-sps="${k}">${l}</button>`;
  const hide=spk.mode==='say'&&(!R||spHold())&&!spk.showAns;   // in “Say it in Arabic” the Arabic stays hidden until you’ve tried
  let prompt;
  if(!it) prompt=`<p class="muted">Nothing to practise here yet — choose another set.</p>`;
  else if(spk.mode==='ask') prompt=`<div class="sp-p ar">${tapAr(it.ar)}</div><div class="muted sp-en">${esc(it.en)}</div><p class="muted small sp-tip">Answer out loud in a full sentence. ${spk.showAns?`Model answer: <span class="ar sp-model">${esc(it.model)}</span>`:'<button class="ghost small" id="spModel">Show a model answer</button>'}</p>`;
  else if(spk.mode==='say') prompt=`<div class="sp-en big">${esc(it.en)}</div><div class="sp-p ar ${hide?'sp-hide':''}">${hide?'••• say it in Arabic •••':tapAr(it.ar)}</div>`;
  else prompt=`<div class="sp-p ar">${tapAr(it.ar)}</div><div class="muted sp-en">${esc(it.en)}</div>`;
  const marks=R?`<div class="sp-res ar" dir="rtl">${R.T.map((w,i)=>`<span class="sp-${R.marks[i]}">${spHold()&&spk.mode==='say'&&R.marks[i]!=='ok'?'＿＿＿':esc(w)}</span>`).join(' ')}</div>
    <div class="sp-score ${R.pct>=80?'ok':R.pct>=50?'mid':'no'}">${R.pct}%</div>
    <p class="small muted" style="text-align:center">${R.pct>=90?'Excellent — mā shāʾ Allāh!':R.pct>=80?'Very good. Listen once more and repeat it.':R.pct>=50?'Getting there — listen to the red words and try again.':'Listen to it first, then say it slowly, word by word.'}
     <br><span class="sp-ok">green</span> = said · <span class="sp-near">orange</span> = nearly · <span class="sp-miss">red</span> = missed</p>`:'';
  const tabs=`<div class="rtabs">${M('say','Say it in Arabic')}${M('read','Read aloud')}${M('ask','Answer questions')}${M('task','🎯 Tasks')}${M('dlg','Dialogues')}${M('listen','👂 Listening')}</div>`;
  if(spk.mode==='dlg') return renderDialogue(head,tabs);
  if(spk.mode==='listen') return renderListen(head,tabs);
  if(spk.mode==='task') return renderTask(head,tabs);
  $('#app').innerHTML=head+tabs+`
  ${spk.mode!=='ask'?`<section class="panel sp-set"><label class="small muted">Practise with</label><div>${Sx('phrases','Everyday phrases')}${Sx('sentences','Sentences (endless)')}${Sx('mine','Words I’ve studied')}${spk.mode==='read'?Sx('quran','Short āyāt'):''}</div></section>`:''}
  <section class="panel sp">
    <div class="qz-top"><span class="muted small">${{say:'Say this in Arabic',read:'Read this out loud',ask:'Answer this question'}[spk.mode]}</span><span class="muted small">${spk.score.good} / ${spk.score.n} spoken well</span></div>
    ${prompt}
    <div class="sp-mic-row"><button class="sp-mic ${spk.listening?'on':''}" id="spMic" ${!it?'disabled':''} title="Tap and speak">${spk.listening?'■':'🎤'}</button></div>
    <p class="sp-heard" id="spHeard" dir="rtl">${esc(spk.heard)||`<span class="muted small" dir="ltr">${esc(spHint(false))}</span>`}</p>
    ${marks}${spExtras()}
    <div class="sp-btns">
      ${it?`<button class="ghost" id="spHear">🔊 ${spk.mode==='ask'?'Hear the question':'Hear it'}</button>`:''}
      ${spk.mode==='say'&&(!R||spHold())&&!spk.showAns&&it?`<button class="ghost" id="spReveal">Show the Arabic</button>`:''}
      <span style="flex:1"></span>
      ${R&&R.pct<80?`<button class="ghost" id="spAgain">Try again</button>`:''}
      <button class="cta" id="spNext">Next ›</button>
    </div>
  </section>
  <section class="panel">${spEngRow()}</section>
  <section class="panel"><div class="panel-h"><h2>Tips</h2></div><ul class="ir-key small">
    <li>Use headphones or a quiet room, hold the phone close and speak clearly at a normal speed.</li>
    <li>Pronounce the last vowel of each word — the app ignores vowels when it checks, but your teacher won’t!</li>
    <li>Every attempt is recorded — play it back to compare your ḥ / ʿ / q / ḍ with the model audio.</li>
    <li><b>Gemini</b> listens best and gives tips. If it can’t be reached, the site uses <b>Whisper on this device</b> (the “Whisper” button) (a one-time download; reading Qurʾān uses a model trained on recitation). Allow the microphone when asked.</li></ul></section>`;
  spBindTabs();
  document.querySelectorAll('[data-sps]').forEach(b=>b.onclick=()=>{ spk.src=b.dataset.sps; S.spSrc=spk.src; save(); spk.item=null; renderSpeak(); });
  $('#spMic').onclick=spListen; spBindEng();
  if($('#spFix')) $('#spFix').onclick=()=>{ spk.fixShown=true; renderSpeak(); };
  $('#spNext').onclick=()=>{ spNew(); renderSpeak(); };
  if($('#spHear')) $('#spHear').onclick=spPlayModel;
  if($('#spReveal')) $('#spReveal').onclick=()=>{ spk.showAns=true; renderSpeak(); };
  if($('#spModel')) $('#spModel').onclick=()=>{ spk.showAns=true; renderSpeak(); };
  if($('#spAgain')) $('#spAgain').onclick=()=>{ spk.result=null; spk.heard=''; spk.tips=null; spk.better=''; spk.status=''; renderSpeak(); };
}

// ---------- Dialogues: act out a conversation — the site says the other person's lines, you say yours ----------
const DIALOGUES=[
 {id:'meet',lv:1,ar:'التَّعَارُفُ',en:'Getting to know someone',a:'Yūsuf',b:'You',l:[
  ['a','السَّلَامُ عَلَيْكُمْ.','Peace be upon you.'],
  ['b','وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللهِ.','And upon you be peace and the mercy of Allah.'],
  ['a','مَا اسْمُكَ؟','What is your name?'],
  ['b','اسْمِي أَحْمَدُ. وَمَا اسْمُكَ أَنْتَ؟','My name is Aḥmad. And what is your name?'],
  ['a','اسْمِي يُوسُفُ. مِنْ أَيْنَ أَنْتَ؟','My name is Yūsuf. Where are you from?'],
  ['b','أَنَا مِنْ لَنْدَنَ. وَأَنْتَ؟','I am from London. And you?'],
  ['a','أَنَا مِنْ مِصْرَ. تَشَرَّفْتُ بِمَعْرِفَتِكَ.','I am from Egypt. I am honoured to know you.'],
  ['b','وَأَنَا أَيْضًا، بَارَكَ اللهُ فِيكَ.','Me too, may Allah bless you.']]},
 {id:'masjid',lv:1,ar:'فِي الْمَسْجِدِ',en:'At the masjid',a:'Brother',b:'You',l:[
  ['b','مَتَى صَلَاةُ الْعِشَاءِ الْيَوْمَ؟','When is the ʿIshāʾ prayer today?'],
  ['a','صَلَاةُ الْعِشَاءِ فِي السَّاعَةِ السَّابِعَةِ.','The ʿIshāʾ prayer is at seven o’clock.'],
  ['b','هَلْ هُنَاكَ دَرْسٌ بَعْدَ الصَّلَاةِ؟','Is there a lesson after the prayer?'],
  ['a','نَعَمْ، هُنَاكَ دَرْسٌ فِي التَّفْسِيرِ.','Yes, there is a lesson in tafsīr.'],
  ['b','مَنِ الشَّيْخُ الَّذِي يُدَرِّسُ؟','Who is the shaykh who teaches?'],
  ['a','الشَّيْخُ عَبْدُ اللهِ، وَهُوَ يَشْرَحُ تَفْسِيرَ السَّعْدِيِّ.','Shaykh ʿAbdullāh — he explains Tafsīr al-Saʿdī.'],
  ['b','مَا شَاءَ اللهُ! سَأَحْضُرُ مَعَكَ إِنْ شَاءَ اللهُ.','Mā shāʾ Allāh! I will attend with you, in shāʾ Allāh.'],
  ['a','جَزَاكَ اللهُ خَيْرًا.','May Allah reward you with good.']]},
 {id:'class',lv:2,ar:'فِي الْفَصْلِ',en:'In Arabic class',a:'Teacher',b:'You',l:[
  ['a','هَلْ حَفِظْتَ الْكَلِمَاتِ الْجَدِيدَةَ؟','Have you memorised the new words?'],
  ['b','نَعَمْ يَا أُسْتَاذُ، حَفِظْتُهَا أَمْسِ.','Yes, teacher, I memorised them yesterday.'],
  ['a','مَا مَعْنَى كَلِمَةِ «مَكْتَبَةٌ»؟','What does the word “maktabah” mean?'],
  ['b','مَعْنَاهَا مَكَانُ الْكُتُبِ.','It means the place of books.'],
  ['a','أَحْسَنْتَ! وَمَا جَمْعُ «كِتَابٌ»؟','Well done! And what is the plural of “kitāb”?'],
  ['b','جَمْعُهُ «كُتُبٌ».','Its plural is “kutub”.'],
  ['a','مُمْتَازٌ. لَا تَنْسَ الْوَاجِبَ لِلْغَدِ.','Excellent. Don’t forget the homework for tomorrow.'],
  ['b','إِنْ شَاءَ اللهُ، لَنْ أَنْسَاهُ.','In shāʾ Allāh, I won’t forget it.']]},
 {id:'books',lv:2,ar:'فِي الْمَكْتَبَةِ',en:'At the bookshop',a:'Bookseller',b:'You',l:[
  ['a','أَهْلًا وَسَهْلًا، كَيْفَ أُسَاعِدُكَ؟','Welcome, how can I help you?'],
  ['b','أُرِيدُ كِتَابًا فِي النَّحْوِ لِلْمُبْتَدِئِينَ.','I want a book on grammar for beginners.'],
  ['a','عِنْدَنَا «الْآجُرُّومِيَّةُ» وَشَرْحُهَا.','We have al-Ājurrūmiyyah and its commentary.'],
  ['b','كَمْ ثَمَنُ هَذَا الْكِتَابِ؟','How much is this book?'],
  ['a','ثَمَنُهُ عَشَرَةُ جُنَيْهَاتٍ.','It costs ten pounds.'],
  ['b','هَلْ عِنْدَكُمْ تَفْسِيرُ السَّعْدِيِّ أَيْضًا؟','Do you also have Tafsīr al-Saʿdī?'],
  ['a','نَعَمْ، هُوَ عَلَى الرَّفِّ هُنَاكَ.','Yes, it is on the shelf over there.'],
  ['b','سَآخُذُ الْكِتَابَيْنِ، شُكْرًا جَزِيلًا.','I will take both books, thank you very much.'],
  ['a','عَفْوًا، فِي أَمَانِ اللهِ.','You’re welcome — go in Allah’s protection.']]},
 {id:'food',lv:2,ar:'فِي الْمَطْعَمِ',en:'At the restaurant',a:'Waiter',b:'You',l:[
  ['a','مَاذَا تُرِيدُ أَنْ تَأْكُلَ؟','What would you like to eat?'],
  ['b','أُرِيدُ دَجَاجًا مَعَ الْأَرُزِّ، مِنْ فَضْلِكَ.','I would like chicken with rice, please.'],
  ['a','وَمَاذَا تَشْرَبُ؟','And what will you drink?'],
  ['b','كُوبًا مِنَ الشَّايِ بِدُونِ سُكَّرٍ.','A cup of tea without sugar.'],
  ['a','هَلْ تُرِيدُ شَيْئًا آخَرَ؟','Do you want anything else?'],
  ['b','لَا، شُكْرًا. كَمِ الْحِسَابُ؟','No, thank you. How much is the bill?'],
  ['a','الْحِسَابُ خَمْسَةَ عَشَرَ جُنَيْهًا.','The bill is fifteen pounds.'],
  ['b','تَفَضَّلْ. الطَّعَامُ لَذِيذٌ جِدًّا!','Here you are. The food is very tasty!']]},
 {id:'way',lv:2,ar:'السُّؤَالُ عَنِ الطَّرِيقِ',en:'Asking the way',a:'Passer-by',b:'You',l:[
  ['b','عَفْوًا، أَيْنَ الْمَسْجِدُ الْكَبِيرُ؟','Excuse me, where is the big masjid?'],
  ['a','اذْهَبْ مُسْتَقِيمًا، ثُمَّ خُذِ الشَّارِعَ الثَّانِيَ عَلَى الْيَمِينِ.','Go straight on, then take the second street on the right.'],
  ['b','هَلْ هُوَ بَعِيدٌ مِنْ هُنَا؟','Is it far from here?'],
  ['a','لَا، هُوَ قَرِيبٌ، عَلَى بُعْدِ خَمْسِ دَقَائِقَ مَشْيًا.','No, it is near — five minutes’ walk away.'],
  ['b','وَهَلْ بِجَانِبِهِ مَكْتَبَةٌ؟','And is there a bookshop next to it?'],
  ['a','نَعَمْ، الْمَكْتَبَةُ أَمَامَ الْمَسْجِدِ.','Yes, the bookshop is in front of the masjid.'],
  ['b','جَزَاكَ اللهُ خَيْرًا.','May Allah reward you with good.'],
  ['a','وَإِيَّاكَ.','And you.']]},
 {id:'sick',lv:3,ar:'عِيَادَةُ الْمَرِيضِ',en:'Visiting a sick friend',a:'Friend',b:'You',l:[
  ['b','السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ الْيَوْمَ؟','Peace be upon you, how are you today?'],
  ['a','وَعَلَيْكُمُ السَّلَامُ، الْحَمْدُ لِلهِ، أَنَا أَحْسَنُ مِنْ أَمْسِ.','And upon you be peace. Praise be to Allah, I am better than yesterday.'],
  ['b','لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللهُ.','No harm — it is a purification, in shāʾ Allāh. (the Prophet’s ﷺ words to the sick)'],
  ['a','جَزَاكَ اللهُ خَيْرًا عَلَى زِيَارَتِكَ.','May Allah reward you for your visit.'],
  ['b','هَلْ ذَهَبْتَ إِلَى الطَّبِيبِ؟','Did you go to the doctor?'],
  ['a','نَعَمْ، أَعْطَانِي دَوَاءً، وَقَالَ: اسْتَرِحْ ثَلَاثَةَ أَيَّامٍ.','Yes, he gave me medicine and said: rest for three days.'],
  ['b','أَسْأَلُ اللهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ.','I ask Allah the Mighty, Lord of the Mighty Throne, to cure you. (a duʿāʾ from the Sunnah)'],
  ['a','آمِينَ، وَإِيَّاكَ.','Āmīn, and you.']]},
 {id:'study',lv:3,ar:'عَنْ دِرَاسَةِ الْعَرَبِيَّةِ',en:'Talking about studying Arabic',a:'Friend',b:'You',l:[
  ['a','لِمَاذَا تَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ؟','Why do you study Arabic?'],
  ['b','أَدْرُسُهَا لِأَفْهَمَ الْقُرْآنَ وَالسُّنَّةَ وَكُتُبَ الْعُلَمَاءِ.','I study it to understand the Qurʾān, the Sunnah and the books of the scholars.'],
  ['a','أَيْنَ تَدْرُسُ؟','Where do you study?'],
  ['b','أَدْرُسُ فِي أَكَادِيمِيَّةٍ عَلَى الْإِنْتَرْنِتِ.','I study at an academy online.'],
  ['a','وَكَمْ سَاعَةً تَدْرُسُ كُلَّ يَوْمٍ؟','And how many hours do you study every day?'],
  ['b','أَدْرُسُ سَاعَةً وَاحِدَةً، وَأُرَاجِعُ الْكَلِمَاتِ بَعْدَ الْفَجْرِ.','I study for one hour, and I revise the words after Fajr.'],
  ['a','مَا شَاءَ اللهُ! أَيُّ شَيْءٍ أَصْعَبُ عَلَيْكَ فِي الْعَرَبِيَّةِ؟','Mā shāʾ Allāh! What is hardest for you in Arabic?'],
  ['b','النَّحْوُ صَعْبٌ قَلِيلًا، لَكِنَّهُ مُمْتِعٌ.','Grammar is a little hard, but it is enjoyable.'],
  ['a','وَفَّقَكَ اللهُ.','May Allah grant you success.']]}
];
const dlgAll=()=>DIALOGUES.concat(S.myDlg||[]);
const dlgFind=id=>dlgAll().find(d=>d.id===id);
const DLG_IDEAS=['buying a new phone','at the airport','Eid morning','a visit to the dentist','planning a trip to Makkah for ʿUmrah','at the library','renting a flat','a football match with friends','helping in the masjid kitchen','meeting a new student at the academy','at the barber','asking a shaykh about a book to read','shopping at the market','a phone call with a cousin','at the doctor’s','Ramadan iftar at home','getting lost in a new city','at the bank','a job interview','cooking with your mother'];
function dlgStart(id){ spk.dlg={id, i:0, me:spk.dlgMe||'b', res:{}, hide:!!S.dlgHide}; spk.heard=''; spk.result=null; spk.tries=0; spk.fixShown=false; dlgStep(); }
// advance: say the other person's lines aloud until it is your turn (or the end)
function dlgStep(){
  const g=spk.dlg, D=dlgFind(g.id), L=D.l[g.i];
  spk.heard=''; spk.result=null; spk.tries=0; spk.fixShown=false; spk.alts=[];
  if(!L){ spk.item=null; renderSpeak(); return; }
  spk.item={ar:L[1],en:L[2]};
  renderSpeak();
  if(L[0]!==g.me) TTS.say(L[1]);
}
function renderDialogue(head,tabs){
  const g=spk.dlg;
  if(!g){
    const card=d=>{ const b=(S.dlgBest||{})[d.id]; return `<div class="dl-cw"><button class="dl-card" data-dl="${d.id}"><span class="ar dl-t">${esc(d.ar)}</span><span>${esc(d.en)}</span><span class="small muted">${'●'.repeat(d.lv)}${'○'.repeat(3-d.lv)} · ${d.l.length} lines${b!=null?` · best ${b}%`:''}${d.ai?' · AI':''}</span></button>${d.ai?`<button class="dl-del" data-del="${d.id}" title="Delete">×</button>`:''}</div>`; };
    const mine=S.myDlg||[];
    $('#app').innerHTML=head+tabs+`<section class="panel"><div class="panel-h"><h2>Make a new conversation</h2><span class="muted small">written for you by AI on any topic</span></div>
      <div class="own-row"><input id="dlTopic" placeholder="e.g. at the airport, buying a phone, Eid morning" maxlength="120" value="${esc(spk.dlTopic||'')}">
        <select id="dlLv"><option value="1">Beginner</option><option value="2" ${spk.dlLv==2?'selected':''}>Intermediate</option><option value="3" ${spk.dlLv==3?'selected':''}>Advanced</option></select>
        <button class="cta" id="dlMake" ${spk.dlBusy?'disabled':''}>${spk.dlBusy?'Writing…':'Create'}</button><button class="ghost" id="dlRand" ${spk.dlBusy?'disabled':''}>🎲 Surprise me</button></div>
      <p class="muted small" style="margin:8px 0 0">AI-written conversations are checked automatically for shape, not by a teacher — if a line looks odd, ask your teacher.</p></section>
      ${mine.length?`<section class="panel"><div class="panel-h"><h2>Your conversations</h2><span class="muted small">${mine.length}</span></div><div class="dl-grid">${mine.slice().reverse().map(card).join('')}</div></section>`:''}
      <section class="panel"><div class="panel-h"><h2>Choose a conversation</h2><span class="muted small">the site plays the other person — you say your lines</span></div>
      <div class="dl-grid">${DIALOGUES.map(card).join('')}</div></section>`;
    document.querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>dlgStart(b.dataset.dl));
    document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ if(!confirm('Delete this conversation?')) return; S.myDlg=(S.myDlg||[]).filter(d=>d.id!==b.dataset.del); save(); renderSpeak(); });
    const make=async topic=>{
      topic=(topic||'').trim(); if(!topic){ toast('Type a topic first, or tap Surprise me'); $('#dlTopic').focus(); return; }
      if(!window.AIPassage||!AIPassage.dialogue){ toast('The AI is still loading — try again in a moment'); return; }
      spk.dlTopic=topic; spk.dlLv=+$('#dlLv').value; spk.dlBusy=true; renderSpeak();
      try{ const d=await AIPassage.dialogue(topic,spk.dlLv); S.myDlg=(S.myDlg||[]).concat(d).slice(-40); save(); spk.dlBusy=false; spk.dlTopic=''; dlgStart(d.id); }
      catch(e){ spk.dlBusy=false; renderSpeak(); toast(String(e.message||e)); }
    };
    $('#dlMake').onclick=()=>make($('#dlTopic').value);
    $('#dlTopic').onkeydown=e=>{ if(e.key==='Enter') make($('#dlTopic').value); };
    $('#dlRand').onclick=()=>{ const t=DLG_IDEAS[Math.floor(Math.random()*DLG_IDEAS.length)]; $('#dlTopic').value=t; make(t); };
    spBindTabs(); return;
  }
  const D=dlgFind(g.id), cur=D.l[g.i], mine=cur&&cur[0]===g.me, R=spk.result;
  const who=r=>r===g.me?'You':D.a;
  const bubble=(L,k)=>{ const me=L[0]===g.me, r=g.res[k];
    return `<div class="dl-row ${me?'me':'them'}"><div class="dl-who small muted">${esc(who(L[0]))}</div><div class="dl-b">
      ${r?`<div class="ar dl-ar" dir="rtl">${r.T.map((w,i)=>`<span class="sp-${r.marks[i]}">${esc(w)}</span>`).join(' ')}</div>`:`<div class="ar dl-ar" dir="rtl">${tapAr(L[1])}</div>`}
      <div class="small muted">${esc(L[2])}${r?` · <b>${r.pct}%</b>`:''}</div><button class="dl-say" data-say="${k}" title="Listen">🔊</button></div></div>`; };
  const done=!cur, scores=Object.values(g.res).map(r=>r.pct), avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
  if(done){ S.dlgBest=S.dlgBest||{}; if(scores.length&&(S.dlgBest[D.id]==null||avg>S.dlgBest[D.id])){ S.dlgBest[D.id]=avg; save(); } }
  $('#app').innerHTML=head+tabs+`<section class="panel dl">
    <div class="bk-top"><button class="ghost" id="dlBack">← All conversations</button><span style="flex:1"></span>
      <button class="pill ${g.hide?'on':''}" id="dlHide">${g.hide?'✓ ':''}Hide my lines</button><button class="pill" id="dlSwap">Swap roles</button></div>
    <div class="dl-title"><span class="ar">${esc(D.ar)}</span> · ${esc(D.en)}</div>
    <div class="dl-chat">${D.l.slice(0,g.i).map(bubble).join('')}
    ${cur?(mine?`<div class="dl-row me now"><div class="dl-who small muted">You — your turn</div><div class="dl-b">
        ${R?`<div class="ar dl-ar" dir="rtl">${R.T.map((w,i)=>`<span class="sp-${R.marks[i]}">${spHold()&&spk.mode==='say'&&R.marks[i]!=='ok'?'＿＿＿':esc(w)}</span>`).join(' ')}</div>`:(g.hide&&!spk.showAns?`<div class="dl-hidden">Say: <b>${esc(cur[2])}</b></div>`:`<div class="ar dl-ar" dir="rtl">${tapAr(cur[1])}</div>`)}
        ${!(g.hide&&!spk.showAns&&!R)?`<div class="small muted">${esc(cur[2])}</div>`:''}</div></div>`
      :`<div class="dl-row them now"><div class="dl-who small muted">${esc(who(cur[0]))}</div><div class="dl-b"><div class="ar dl-ar" dir="rtl">${tapAr(cur[1])}</div><div class="small muted">${esc(cur[2])}</div><button class="dl-say" data-say="${g.i}" title="Listen again">🔊</button></div></div>`):''}
    </div>
    ${done?`<div class="dl-end"><div class="sp-score ${avg>=80?'ok':avg>=50?'mid':'no'}">${scores.length?avg+'%':'✓'}</div><p class="muted" style="text-align:center">${scores.length?'Conversation finished — your average for your lines.':'Conversation finished.'} ${avg>=80?'Try it again with “Hide my lines”, or swap roles.':'Listen to the lines you missed, then try again.'}</p>
      <div class="rpt-b" style="justify-content:center"><button class="ghost" id="dlAgain">Again</button><button class="cta" id="dlBack2">Another conversation</button></div></div>`
    :mine?`<div class="sp-mic-row"><button class="sp-mic ${spk.listening?'on':''}" id="spMic" title="Tap and speak">${spk.listening?'■':'🎤'}</button></div>
      <p class="sp-heard" id="spHeard" dir="rtl">${esc(spk.heard)||`<span class="muted small" dir="ltr">${esc(spHint(true))}</span>`}</p>${spExtras()}
      <div class="sp-btns"><button class="ghost" id="dlHear">🔊 Hear my line</button>${g.hide&&!spk.showAns&&!R?`<button class="ghost" id="dlShow">Show the Arabic</button>`:''}${R&&R.pct<80?`<button class="ghost" id="spAgain">Try again</button>`:''}<span style="flex:1"></span><button class="${R?'cta':'ghost'}" id="dlNext">${R?'Continue ›':'Skip ›'}</button></div>`
    :`<div class="sp-btns"><span class="muted small">Listen, then continue.</span><span style="flex:1"></span><button class="cta" id="dlNext">Continue ›</button></div>`}
  </section>`;
  spBindTabs();
  const back=()=>{ TTS.stop&&TTS.stop(); spk.dlg=null; spk.item=null; renderSpeak(); };
  $('#dlBack').onclick=back; if($('#dlBack2')) $('#dlBack2').onclick=back;
  if($('#dlAgain')) $('#dlAgain').onclick=()=>dlgStart(D.id);
  $('#dlHide').onclick=()=>{ g.hide=!g.hide; S.dlgHide=g.hide; save(); renderSpeak(); };
  $('#dlSwap').onclick=()=>{ spk.dlgMe=g.me==='a'?'b':'a'; dlgStart(D.id); };
  document.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>TTS.say(D.l[+b.dataset.say][1]));
  if($('#spMic')) $('#spMic').onclick=spListen;
  if($('#spFix')) $('#spFix').onclick=()=>{ spk.fixShown=true; renderSpeak(); };
  if($('#dlHear')) $('#dlHear').onclick=()=>TTS.say(cur[1]);
  if($('#dlShow')) $('#dlShow').onclick=()=>{ spk.showAns=true; renderSpeak(); };
  if($('#spAgain')) $('#spAgain').onclick=()=>{ spk.result=null; spk.heard=''; spk.tips=null; spk.better=''; spk.status=''; renderSpeak(); };
  if($('#dlNext')) $('#dlNext').onclick=()=>{ if(spk.result) g.res[g.i]=spk.result; g.i++; spk.showAns=false; dlgStep(); };
  const n=document.querySelector('.dl-row.now'); if(n) n.scrollIntoView({block:'nearest'});
}

// Listening lives in listening.js

