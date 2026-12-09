// ---------- Dictionary: one word, several dictionaries side by side ----------
// Sources searched here: the site's own glossaries, Wiktionary, Lane's Lexicon (by root), Mukhtār al-Ṣiḥāḥ (by root)
// and the Qurʾān (how often the root occurs). Hans Wehr, Almaany and the classical dictionaries on Baheth open as links,
// because they can't be searched from another website.
let dq={q:S.dqLast||'', res:null, busy:false, hist:S.dqHist||[]};
const DQ_HAR=/[ً-ْٰـ]/g;
const dqBare=w=>(w||'').replace(DQ_HAR,'').replace(/[،.:!؟?؛«»"()﴿﴾]/g,'').trim();
const dqIsAr=w=>/[ء-ي]/.test(w);

function dqHead(){
  return `<div class="pagehead grain g2"><i class="bgl">قاموس</i><span class="otag">Dictionary</span><div class="ph-ar">الْقَامُوسُ</div><div class="ph-en">One word, several dictionaries side by side</div></div>`;
}
// what the root of this word is, from the glossaries, Wiktionary, or the word itself when you type a bare root
function dqRootOf(q,gl,wk){
  const fromGl=gl&&gl.entries&&(gl.entries.find(e=>e.r)||{}).r; if(fromGl) return fromGl;
  if(wk&&wk.root) return wk.root;
  const b=dqBare(q).replace(/\s+/g,'');
  if(/^\S(\s\S){2,3}$/.test(q.trim())||(b.length===3&&!/^ال/.test(b)&&!gl?.entries?.length)) return [...b].join(' ');
  return '';
}
async function dqWiki(q){
  const t=dqBare(q).replace(/^ال(?=..)/,''); if(!t) return null;
  let sec=await wikiAr(t); if(!sec&&t!==dqBare(q)) sec=await wikiAr(dqBare(q));
  if(!sec) return null;
  const rb=(sec.match(/\{\{ar-rootbox\|([^}|]+)/)||[])[1];
  const POS={verb:'verb',noun:'noun',adj:'adjective',adv:'adverb',prep:'preposition',pron:'pronoun',part:'particle',conj:'conjunction',interj:'interjection',vn:'verbal noun',ap:'active participle',pp:'passive participle',coll:'collective noun',sing:'singulative',plural:'plural',nisba:'adjective',proper:'proper noun',noun_proper:'proper noun'};
  const ents=wkEntries(sec).filter(x=>x.senses).slice(0,5).map(x=>{
    const head=(x.args.match(/^([^|]*[ء-ي][^|]*)/)||x.args.match(/head=([^|]+)/)||[])[1]||'';
    const form=x.pos==='verb'?((x.args.match(/^(XI{0,3}|IX|IV|VI{0,3}|I{1,3})\b/)||x.args.match(/form=([IVX]+)/)||[])[1]||''):'';
    const pl=(x.args.match(/(?:^|\|)pl=([^|}]+)/)||[])[1];
    return {pos:POS[x.pos]||x.pos, head:head.replace(/<.*$/,'').split(',')[0].trim(), form, pl:pl&&!/^(sp|p|cp)$/.test(pl)?pl.split(',')[0].replace(/<.*$/,''):'', en:x.senses}; });
  return {root:rb?rb.trim().split(/\s+/).join(' '):'', ents, title:t};
}
function dqEnglish(q){
  const w=q.trim().toLowerCase().replace(/^to\s+/,''), re=new RegExp('(^|[^a-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)','i');
  const out=new Map();
  (window.CARDS||[]).forEach(c=>{ if(c.en&&re.test(c.en)) out.set(dqBare(c.ar.split(/\s*\/\s*/)[0]),{a:c.ar.split(/\s*\/\s*/)[0],e:c.en,n:c.cat}); });
  const D=window.DICT||{}; ['V','E'].forEach(k=>(Array.isArray(D[k])?D[k]:Object.values(D[k]||{}).flat()).forEach(e=>{ if(e&&e.e&&e.a&&re.test(e.e)&&!out.has(dqBare(e.a))) out.set(dqBare(e.a),e); }));
  const G=window.QURAN_GLOSS||{}; for(const k in G){ const g=G[k]; if(g&&g[0]&&re.test(g[0])&&!out.has(dqBare(k))) out.set(dqBare(k),{a:k,e:g[0],n:'Qurʾān'}); if(out.size>80) break; }
  return [...out.values()].sort((a,b)=>a.e.length-b.e.length).slice(0,30);
}

// guess the root of a word nobody listed, by peeling off the common patterns (اِفْتَعَلَ، اِسْتَفْعَلَ، مَفْعُول، تَفْعِيل…)
function dqGuessRoots(q){
  let w=dqBare(q).replace(/[أإآ]/g,'ا').replace(/^(و|ف)(?=...)/,'').replace(/^(ال|بال|وال|فال|لل)(?=...)/,'').replace(/(ة|ات|ون|ين|ان)$/,'');
  const out=[], add=x=>{ if(!x||x.length<3||x.length>4) return; x=x.replace(/ى$/,'ي'); out.push([...x].join(' '));
    if(/[يو]$/.test(x)) out.push([...x.slice(0,-1)+(x.endsWith('ي')?'و':'ي')].join(' ')); };
  const P=[[/^است(...)$/,1],[/^مست(...)$/,1],[/^ا(.)[تطد](..)$/,'12'],[/^م(.)[تطد](..)$/,'12'],[/^ان(...)$/,1],[/^من(...)$/,1],[/^ت(.)ا(..)$/,'12'],[/^ت(...)$/,1],[/^مت(...)$/,1],
           [/^ت(..)ي(.)$/,'12'],[/^م(..)و(.)$/,'12'],[/^م(...)$/,1],[/^(.)ا(..)$/,'12'],[/^(..)ا(.)$/,'12'],[/^(..)ي(.)$/,'12'],[/^(..)و(.)$/,'12'],[/^ا(...)$/,1],[/^ي(...)$/,1],[/^(...)$/,1]];
  for(const [re,how] of P){ const m=w.match(re); if(!m) continue; add(how==='12'?m[1]+m[2]:m[1]); }
  // hollow verbs (قال، باع، اختار): a long ā in the middle stands for و or ي
  const h=w.match(/^(?:است|ا.[تطد]|ان)?(.)ا(.)$/)||w.match(/^(.)ا(.)$/); if(h){ out.push([h[1],'و',h[2]].join(' ')); out.push([h[1],'ي',h[2]].join(' ')); }
  if(/^ا.[تطد].ى$/.test(w)||/^ا.[تطد].ا$/.test(w)){ out.push([w[1],w[3],'ي'].join(' ')); out.push([w[1],w[3],'و'].join(' ')); }
  return [...new Set(out)];
}
async function dqSearch(q){
  q=(q||'').trim(); if(!q) return;
  dq.q=q; dq.busy=true; dq.res=null; S.dqLast=q;
  dq.hist=[q,...dq.hist.filter(x=>x!==q)].slice(0,12); S.dqHist=dq.hist; save(); renderDict();
  if(!dqIsAr(q)){ dq.res={en:dqEnglish(q)}; dq.busy=false; return renderDict(); }
  const gl=window.lookupWord?lookupWord(q):null;
  let wk=null; try{ wk=await dqWiki(q); }catch(e){}
  let root=dqRootOf(q,gl,wk);
  let lex=null; try{ if(root) lex=await dictRoot(root); }catch(e){}
  let guessed=false;
  if(!lex) for(const c of dqGuessRoots(q)){ try{ const d=await dictRoot(c); if(d&&d.lane){ lex=d; root=c; guessed=!dqRootOf(q,gl,wk); break; } }catch(e){} }
  let qn=0, qwords=[];
  try{ if(root&&window.rtIndex){ const I=rtIndex(), R=I.roots[rtNorm(root)]; if(R){ qwords=Object.values(R.words).sort((a,b)=>b.n-a.n); qn=qwords.reduce((s,w)=>s+w.n,0); } } }catch(e){}
  if(dq.q!==q) return;                                        // a newer search started meanwhile
  dq.res={gl,wk,root,lex,qn,qwords,guessed}; dq.busy=false; renderDict();
}
function dqLinks(q,root){
  const w=dqBare(q), rq=root?[...root.replace(/\s/g,'')].map(c=>BW[c]||'').join(''):'';
  const L=[
    ['Almaany المعاني','https://www.almaany.com/ar/dict/ar-en/'+encodeURIComponent(w)+'/','Modern Arabic–English, with many example phrases'],
    ['Hans Wehr & Lane (Arabic Almanac)','https://ejtaal.net/aa/#q='+encodeURIComponent(rq||[...w].map(c=>BW[c]||'').join('')),'Scanned pages of Hans Wehr, Lane, Hava and more, opened at the root'],
    ['Baheth الباحث العربي','https://www.baheth.info/all.jsp?term='+encodeURIComponent(w),'Lisān al-ʿArab, al-Qāmūs al-Muḥīṭ, al-Ṣiḥāḥ and other classical dictionaries'],
    ['Wiktionary','https://en.wiktionary.org/wiki/'+encodeURIComponent(w.replace(/^ال(?=..)/,''))+'#Arabic','Free dictionary — meanings, plurals, verb tables'],
  ];
  if(root) L.push(['Quranic Arabic Corpus','https://corpus.quran.com/qurandictionary.jsp?q='+encodeURIComponent(rq),'Every place this root comes in the Qurʾān, with grammar']);
  return `<div class="dq-links">${L.map(([t,u,d])=>`<a href="${u}" target="_blank" rel="noopener"><b>${t} ↗</b><span>${d}</span></a>`).join('')}</div>`;
}
function renderDict(){
  const r=dq.res, q=dq.q;
  let body='';
  if(dq.busy) body=`<section class="panel"><p class="muted">Looking “${esc(q)}” up in the dictionaries…</p></section>`;
  else if(r&&r.en){
    body=`<section class="panel"><div class="panel-h"><h2>Arabic words for “${esc(q)}”</h2><span class="muted small">from the site’s glossaries · tap one to look it up</span></div>
      ${r.en.length?`<div class="dq-enlist">${r.en.map(e=>`<button class="dq-en" data-dq="${esc(e.a)}"><span class="ar">${esc(e.a)}</span><span>${esc(e.e)}</span>${e.n?`<i>${esc(e.n)}</i>`:''}</button>`).join('')}</div>`:'<p class="muted">Nothing in the site’s glossaries — try the links below.</p>'}
      <div class="dq-links">${[['Almaany','https://www.almaany.com/en/dict/en-ar/'+encodeURIComponent(q)+'/'],['Wiktionary (English → Arabic translations)','https://en.wiktionary.org/wiki/'+encodeURIComponent(q.toLowerCase())+'#Translations']].map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener"><b>${t} ↗</b></a>`).join('')}</div></section>`;
  } else if(r){
    const g=r.gl, ents=(g&&g.entries||[]).slice(0,4);
    const site=ents.length||g&&g.parts&&g.parts.length?`<section class="panel"><div class="panel-h"><h2>On this site</h2><span class="muted small">glossaries for your books, the Qurʾān and your cards</span></div>
      ${g.parts&&g.parts.length?`<div class="dq-parts">${g.parts.map(p=>`<span><b class="ar">${esc(p[0])}</b> ${esc(p[1])}</span>`).join('')}</div>`:''}
      ${ents.map(e=>`<div class="dq-row"><span class="ar">${esc(e.a)}</span><div><b>${esc(e.e)}</b>${e.n?`<div class="muted small">${esc(e.n)}</div>`:''}</div></div>`).join('')}</section>`:'';
    const wk=r.wk&&r.wk.ents.length?`<section class="panel"><div class="panel-h"><h2>Wiktionary</h2><span class="muted small">modern meanings</span></div>
      ${r.wk.ents.map(e=>`<div class="dq-row"><span class="ar">${esc(e.head||r.wk.title)}</span><div><b>${esc(e.en)}</b><div class="muted small">${esc(e.pos)}${e.form?` · form ${e.form}`:''}${e.pl?` · plural <span class="ar">${esc(e.pl)}</span>`:''}</div></div></div>`).join('')}</section>`:'';
    const lane=r.lex&&r.lex.lane;
    const laneHTML=lane?`<section class="panel"><div class="panel-h"><h2>Lane’s Lexicon</h2><span class="muted small">classical meanings, by verb form</span></div>
      ${Object.keys(lane).sort((a,b)=>a-b).map(f=>{ const L=lane[f]; return `<div class="dq-row"><span class="dq-fm">${LANE_ROMAN[f]||f}</span><div>${L.hw?`<span class="ar dq-hw">${esc(L.hw)}</span>`:''}${L.msd?` <span class="muted small">maṣdar</span> <span class="ar dq-hw">${esc(L.msd)}</span>`:''}${L.pv?` <span class="muted small">present vowel: ${{a:'a (يَفْعَلُ)',i:'i (يَفْعِلُ)',u:'u (يَفْعُلُ)'}[L.pv]}</span>`:''}<div>${esc(L.en||'')}</div></div></div>`; }).join('')}
      <p class="af-cred">Text provided by Perseus Digital Library, with funding from The U.S. Department of Education and The Max Planck Society.</p></section>`:'';
    const muk=r.lex&&r.lex.muk?`<section class="panel"><div class="panel-h"><h2>مُخْتَارُ الصِّحَاحِ</h2><span class="muted small">al-Rāzī — the classical Arabic entry for the root · tap a word for its meaning</span></div>
      <div class="ar dq-muk" dir="rtl">${tapAr(r.lex.muk)}</div><p class="af-cred">Text from the OpenITI corpus.</p></section>`:'';
    const qur=r.qn?`<section class="panel"><div class="panel-h"><h2>In the Qurʾān</h2><span class="muted small">${r.qn} time${r.qn===1?'':'s'} from this root</span></div>
      <div class="dq-parts">${r.qwords.slice(0,12).map(w=>`<span><b class="ar">${esc(w.ar)}</b> ${esc(w.en||'')} <i>×${w.n}</i></span>`).join('')}</div>
      <button class="ghost" id="dqRoot">Open this root in Roots &amp; Iʿrāb ›</button></section>`:'';
    const none=!site&&!wk&&!laneHTML&&!muk?`<section class="panel"><p class="muted">None of the built-in dictionaries had “${esc(q)}”. Try the dictionary form (past tense for verbs, singular without ال for nouns), type the root (e.g. <span class="ar">ك ت ب</span>), or use the links below.</p></section>`:'';
    body=`<section class="panel dq-word"><div class="ar dq-big"><span class="tw">${esc(q)}</span> <button class="wp-say" onclick="say(${JSON.stringify(q).replace(/"/g,'&quot;')},event)">🔊</button></div>
      ${r.root?`<div class="muted">Root <span class="ar dq-root">${esc(r.root.replace(/ء/g,'أ').split(' ').join(' · '))}</span>${r.guessed?' <span class="small">(worked out from the word’s pattern — check it)</span>':''}</div>`:''}
      <p class="muted small">Tap the word to add it to your flashcards.</p><a class="dq-alm" href="${almaany(q)}" target="_blank" rel="noopener">Open in Almaany المعاني ↗</a></section>
      ${site}${wk}${laneHTML}${muk}${qur}${none}
      <section class="panel"><div class="panel-h"><h2>More dictionaries</h2><span class="muted small">open in a new tab</span></div>${dqLinks(q,r.root)}</section>`;
  } else {
    body=`<section class="panel"><p>Type an Arabic word (with or without vowels), a root like <span class="ar">ك ت ب</span>, or an English word. The site checks its own glossaries, Wiktionary, Lane’s Lexicon and Mukhtār al-Ṣiḥāḥ, and links you to Hans Wehr, Almaany and the classical dictionaries.</p>
      <p class="muted small">Tip: you can also tap any word in your books, the Qurʾān tab or the transcripts to get its meaning straight away.</p></section>`;
  }
  $('#app').innerHTML=dqHead()+`
    <section class="panel"><form id="dqForm" class="dq-form"><input id="dqIn" value="${esc(q)}" placeholder="اكتب كلمة… or type an English word" autocomplete="off" autocapitalize="off" dir="auto"><button class="cta">Look up</button></form>
    ${dq.hist.length?`<div class="dq-hist">${dq.hist.map(h=>`<button class="pill" data-dq="${esc(h)}">${esc(h)}</button>`).join('')}</div>`:''}</section>${body}`;
  $('#dqForm').onsubmit=e=>{ e.preventDefault(); dqSearch($('#dqIn').value); };
  document.querySelectorAll('[data-dq]').forEach(b=>b.onclick=()=>dqSearch(b.dataset.dq));
  if($('#dqRoot')) $('#dqRoot').onclick=()=>{ rt.tab='roots'; rt.root=rtNorm(r.root); go('roots'); scrollTo(0,0); };
  if(!dq.busy&&!r&&q) dqSearch(q);
}
