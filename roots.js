// ---------- Roots & Iʿrāb: a section built from the Qurʾān word list ----------
// Root explorer: every word of a root that appears in the sūrahs on this site, with its meaning, form and where it occurs.
// Iʿrāb drill: a word from an āyah — is it marfūʿ, manṣūb or majrūr?
let rt={tab:S.rtTab||'roots', root:null, q:'', drill:null, score:S.rtScore||{right:0,total:0}};
const rtNorm=r=>(r||'').replace(/[أإآؤئ]/g,'ء').replace(/[\sً-ْٰ]/g,'');
const rtShow=r=>[...rtNorm(r)].join(' ');
const RT_CLEAN=/[،.:!؟?؛«»"()﴿﴾–—…\[\]۝]/g;
function rtKey(w,G){
  if(G[w]) return w;
  const n=/^[وف]َ/.test(w)?2:/^[وف]/.test(w)?1:0;
  if(n&&G[w.slice(n)]) return w.slice(n);
  return null;
}
let RTI=null;
function rtIndex(){
  if(RTI) return RTI;
  const G=window.QURAN_GLOSS||{}, Q=window.QURAN||[], roots={}, toks=[];
  Q.forEach(q=>q.a.forEach((t,ai)=>{
    const ws=t.split(/\s+/);
    ws.forEach((w0,wi)=>{
      const w=w0.replace(RT_CLEAN,''); if(!w) return;
      const k=rtKey(w,G); if(!k) return;
      const g=G[k], r=rtNorm(g[1]);
      toks.push({s:q.n,a:ai+1,wi,k,form:g[2]||''});
      if(!r||r.length<2||r.length>4) return;
      const R=roots[r]??={r,n:0,words:{}};
      R.n++;
      const W=R.words[k]??={ar:k,en:g[0],form:g[2]||'',n:0,refs:[]};
      W.n++; if(W.refs.length<6) W.refs.push([q.n,ai+1]);
    });
  }));
  const list=Object.values(roots).sort((a,b)=>b.n-a.n);
  return RTI={roots,list,toks};
}
function rtOpenAyah(s,a){
  rc.tab='q'; qr.n=s; go('reading');
  setTimeout(()=>{ const el=document.querySelector(`.qa[data-a="${a}"]`); if(el){ el.classList.add('now'); el.scrollIntoView({block:'center'}); setTimeout(()=>el.classList.remove('now'),2500);} },60);
}
const rtSurahName=n=>((window.QURAN||[]).find(x=>x.n===n)||{}).en||n;
function rtHead(){
  return `<div class="pagehead grain g3"><i class="bgl">جذر</i><span class="otag">Roots &amp; Iʿrāb</span><div class="ph-ar">الْجُذُورُ وَالْإِعْرَابُ</div><div class="ph-en">Learn Qurʾānic words by their roots, and practise the cases</div></div>
  <div class="rtabs"><button class="${rt.tab==='roots'?'on':''}" data-rt="roots">Root explorer</button><button class="${rt.tab==='irab'?'on':''}" data-rt="irab">Iʿrāb drill</button></div>`;
}
function renderRoots(){
  curGloss=window.QURAN_GLOSS||null;
  if(rt.tab==='irab') return renderIrab();
  const I=rtIndex();
  let body='';
  if(rt.root&&I.roots[rt.root]){
    const R=I.roots[rt.root], ws=Object.values(R.words).sort((a,b)=>b.n-a.n);
    const bw=[...R.r].map(c=>BW[c]||'').join('');
    const mine=ws.filter(w=>inDeck(w.ar)).length;
    body=`<section class="panel rt-root"><div class="bk-top"><button class="ghost" id="rtBack">← All roots</button><span style="flex:1"></span>
        <a class="pill" href="https://ejtaal.net/aa/#q=${encodeURIComponent(bw)}" target="_blank" rel="noopener">Hans Wehr &amp; Lane’s ↗</a></div>
      <div class="rt-big ar">${rtShow(R.r)}</div>
      <p class="muted small" style="text-align:center;margin-top:0">${R.n} time${R.n>1?'s':''} in the ${(window.QURAN||[]).length} sūrahs on this site · ${ws.length} different word${ws.length>1?'s':''}${mine?` · ${mine} already in your flashcards`:''}</p>
      <ul class="rt-words">${ws.map(w=>`<li><div class="rt-w"><b class="ar">${tapAr(w.ar)}</b> <button class="vsay" onclick="say('${esc(w.ar)}')" title="Listen">🔊</button><span class="rt-n">×${w.n}</span></div>
        <div>${esc(w.en)}</div><div class="muted small">${esc(w.form)}</div>
        <div class="rt-refs">${w.refs.map(([s,a])=>`<button class="ghost small" data-ref="${s}:${a}">${esc(rtSurahName(s))} ${s}:${a}</button>`).join('')}</div></li>`).join('')}</ul>
      <div class="rpt-b"><span class="muted small">Words already in your flashcards are skipped.</span><span style="flex:1"></span><button class="cta" id="rtAdd">＋ Add this root’s words to my flashcards</button></div></section>`;
  } else {
    const q=rt.q.trim(), day=Math.floor(Date.now()/864e5), top=I.list.slice(0,300), today=top[day%top.length];
    let hits=null;
    if(q){
      if(/[؀-ۿ]/.test(q)){ const n=rtNorm(q); hits=I.list.filter(R=>R.r===n||(n.length>=2&&R.r.startsWith(n))||Object.keys(R.words).some(k=>stripT(k)===stripT(q))).slice(0,40); }
      else { const t=q.toLowerCase(); hits=I.list.filter(R=>Object.values(R.words).some(w=>w.en.toLowerCase().includes(t))).slice(0,40); }
    }
    const card=R=>{ const w=Object.values(R.words).sort((a,b)=>b.n-a.n)[0]; return `<button class="rt-card" data-root="${R.r}"><span class="ar rt-l">${rtShow(R.r)}</span><span class="rt-c">${R.n}×</span><span class="small muted">${esc(w.en)}</span></button>`; };
    body=`<section class="panel"><div class="own-row"><input id="rtQ" placeholder="Search a root (e.g. ك ت ب or علم), a word, or an English meaning" value="${esc(rt.q)}"><button class="cta" id="rtGo">Search</button></div>
      ${hits?`<h3 style="margin:16px 0 8px">${hits.length?`Results`:'No roots found'}</h3><div class="rt-grid">${hits.map(card).join('')}</div>`:''}</section>
      ${!q&&today?`<section class="panel rt-today"><div class="panel-h"><h2>Root of the day</h2><span class="muted small">a new one every day</span></div>
        <button class="rt-card big" data-root="${today.r}"><span class="ar rt-l">${rtShow(today.r)}</span><span class="rt-c">${today.n}× · ${Object.keys(today.words).length} words</span><span class="small muted">${Object.values(today.words).sort((a,b)=>b.n-a.n).slice(0,3).map(w=>esc(w.en)).join(' · ')}</span></button></section>`:''}
      <section class="panel"><div class="panel-h"><h2>Most common roots</h2><span class="muted small">in the sūrahs on this site</span></div>
        <p class="muted small" style="margin-top:0">A few hundred roots make up most of the words of the Qurʾān. Learn these first and you will recognise the family of a new word straight away.</p>
        <div class="rt-grid">${I.list.slice(0,60).map(card).join('')}</div></section>`;
  }
  $('#app').innerHTML=rtHead()+body;
  rtBindTabs();
  document.querySelectorAll('[data-root]').forEach(b=>b.onclick=()=>{ rt.root=b.dataset.root; renderRoots(); scrollTo(0,0); });
  document.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{ const [s,a]=b.dataset.ref.split(':').map(Number); rtOpenAyah(s,a); });
  if($('#rtBack')) $('#rtBack').onclick=()=>{ rt.root=null; renderRoots(); };
  if($('#rtGo')){ const go_=()=>{ rt.q=$('#rtQ').value; renderRoots(); const i=$('#rtQ'); i.focus(); i.setSelectionRange(i.value.length,i.value.length); };
    $('#rtGo').onclick=go_; $('#rtQ').onkeydown=e=>{ if(e.key==='Enter') go_(); }; }
  if($('#rtAdd')) $('#rtAdd').onclick=()=>{
    const R=I.roots[rt.root], now=Date.now(); let k=0;
    Object.values(R.words).sort((a,b)=>b.n-a.n).forEach(w=>{ if(inDeck(w.ar)) return;
      const [s,a]=w.refs[0]||[], ctx=s?((window.QURAN||[]).find(x=>x.n===s)||{a:[]}).a[a-1]||'':'';
      const c={en:w.en, ar:w.ar, pl:'', g:'', cat:/verb/i.test(w.form)?'Verbs':'My Words', ctx, at:0, mine:1, lesson:'Qurʾān roots', ln:100, tr:'', id:String(now+k++)};
      S.mine[c.id]={...c,t:now}; });
    save(); loadMine();
    toast(k?`Added ${k} word${k>1?'s':''} from ${rtShow(R.r)}`:'They’re all in your flashcards already');
    renderRoots();
  };
}
function rtBindTabs(){ document.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{ rt.tab=b.dataset.rt; S.rtTab=rt.tab; save(); renderRoots(); }); }

// ---- Iʿrāb drill ----
const CASES=[['marfūʿ','مَرْفُوعٌ','ḍammah — e.g. the subject, the mubtadaʾ and khabar, the ism of kāna, the khabar of inna'],
             ['manṣūb','مَنْصُوبٌ','fatḥah — e.g. the object, the ḥāl, the tamyīz, a ẓarf (time/place), the ism of inna, the khabar of kāna'],
             ['majrūr','مَجْرُورٌ','kasrah — after a preposition, or as the second word of an iḍāfah (possession)']];
const RT_JARR=['في','من','إلى','على','عن','حتى','الى'];
const RT_INNA=['إن','أن','لكن','كأن','لعل','ليت','ان','لان','فإن','وإن','بأن'];
function irabNew(){
  const I=rtIndex(), pool=I.toks.filter(t=>/marfūʿ|manṣūb|majrūr/.test(t.form)&&stripT(t.k).length>=3);
  if(!pool.length) return null;
  const byK={}; pool.forEach(t=>(byK[t.k]??=[]).push(t));   // pick a word first, so common words like اللهُ don't crowd out the rest
  const ks=Object.keys(byK), occ=byK[ks[Math.floor(Math.random()*ks.length)]];
  const t=occ[Math.floor(Math.random()*occ.length)], ans=t.form.match(/marfūʿ|manṣūb|majrūr/)[0];
  const ay=((window.QURAN||[]).find(x=>x.n===t.s)||{a:[]}).a[t.a-1]||'', ws=ay.split(/\s+/);
  const prev=t.wi>0?stripT(ws[t.wi-1].replace(RT_CLEAN,'')):'';
  let why='';
  if(ans==='majrūr'&&/^(بِ|لِ|كَ|بِـ|لِـ)\s*\+/.test(t.form)) why='It has a preposition joined to it ('+t.form.split('+')[0].trim()+'), so it is majrūr.';
  else if(ans==='majrūr'&&RT_JARR.includes(prev)) why=`It comes straight after the preposition <span class="ar">${esc(ws[t.wi-1])}</span>, so it is majrūr.`;
  else if(ans==='manṣūb'&&RT_INNA.includes(prev)) why=`It comes straight after <span class="ar">${esc(ws[t.wi-1])}</span> (inna or one of her sisters), which makes its ism manṣūb.`;
  else if(ans==='manṣūb'&&/adverb/.test(t.form)) why='It is a ẓarf (an adverb of time or place), which is manṣūb.';
  return {...t,ans,ay,why};
}
function renderIrab(){
  if(!rt.drill) rt.drill={q:irabNew(),pick:null};
  const D=rt.drill, q=D.q;
  if(!q){ $('#app').innerHTML=rtHead()+'<section class="panel"><p>No words to practise yet.</p></section>'; rtBindTabs(); return; }
  const ws=q.ay.split(/(\s+)/); let wi=-1;
  const ayah=ws.map(w=>{ if(!/\S/.test(w)) return w; wi++; return wi===q.wi?`<mark class="ir-w">${esc(w)}</mark>`:`<span class="tw">${esc(w)}</span>`; }).join('');
  const done=D.pick!==null, ok=done&&D.pick===q.ans, g=(window.QURAN_GLOSS||{})[q.k]||[];
  const C=CASES.find(c=>c[0]===q.ans);
  $('#app').innerHTML=rtHead()+`<section class="panel ir">
    <div class="qz-top"><span class="muted small">What case is the highlighted word?</span><span class="muted small">Score: <b>${rt.score.right}</b> / ${rt.score.total}</span></div>
    <p class="ir-ay ar" dir="rtl">${ayah} <span class="muted">(${AR_N(q.a)})</span></p>
    <p class="muted small" style="text-align:center;margin-top:-6px">${esc(rtSurahName(q.s))} ${q.s}:${q.a}</p>
    <div class="ir-opts">${CASES.map(([k,ar])=>`<button class="rc-o ${done?(k===q.ans?'right':k===D.pick?'wrong':''):''}" data-case="${k}" ${done?'disabled':''}><span class="ar">${ar}</span> <span>${k}</span></button>`).join('')}</div>
    ${done?`<div class="vq-fb ${ok?'ok':'no'}"><b>${ok?'Correct!':'Not quite.'}</b> <span class="ar">${esc(q.k)}</span> — ${esc(g[0]||'')} · <span class="small">${esc(q.form)}</span><br>
      ${q.why?q.why:`It is <b>${q.ans}</b>: the case of ${esc(C[2].split(' — ')[1]||'')}. Look at the words around it to see which one applies here.`}
      <div class="muted small" style="margin-top:6px">${q.ans} = ${esc(C[2])}</div></div>
      <div class="rpt-b"><button class="ghost" id="irOpen">Open the āyah</button><span style="flex:1"></span><button class="cta" id="irNext">Next word ›</button></div>`:''}
  </section>
  <section class="panel"><div class="panel-h"><h2>The three cases</h2></div><ul class="ir-key">${CASES.map(([k,ar,d])=>`<li><b class="ar">${ar}</b> <b>${k}</b>: ${esc(d)}</li>`).join('')}</ul>
    <p class="muted small">Words are taken from the sūrahs on this site; their case comes from the site’s word list. Indeclinable words and verbs are left out.</p></section>`;
  rtBindTabs();
  document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{ D.pick=b.dataset.case; const r=D.pick===q.ans; rt.score.total++; if(r) rt.score.right++; S.rtScore=rt.score; logReview(r); save(); renderIrab(); });
  if($('#irNext')) $('#irNext').onclick=()=>{ rt.drill=null; renderIrab(); };
  if($('#irOpen')) $('#irOpen').onclick=()=>rtOpenAyah(q.s,q.a);
}
