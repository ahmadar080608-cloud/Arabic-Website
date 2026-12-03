// GCSE-style reading comprehension: builds a new passage each time from story templates,
// then writes questions from the facts that ended up in that passage.
// makeComprehension({level:'f'|'h', topic:'any'|'day'|'family'|'trip'}) ->
//   {title:{ar,en}, paras:[[{ar,en}]], vocab:[[ar,en]], qs:[{type,q,opts,ans,ar?}]}
(function(){
const R = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pickN = (a,n) => shuffle(a).slice(0,n);
const O = (ar,en,x={}) => ({ar,en,...x});
const fromAr = w => (w.startsWith('ال')?'مِنَ ':'مِنْ ')+w;
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const an = w => (/^[aeiou]/i.test(w)?'an ':'a ')+w;

const NAMES = {
  m:[O('يُوسُفُ','Yusuf'),O('أَحْمَدُ','Ahmad'),O('عُمَرُ','Umar'),O('خَالِدٌ','Khalid'),O('إِبْرَاهِيمُ','Ibrahim'),O('بِلَالٌ','Bilal'),O('حَمْزَةُ','Hamza'),O('زَيْدٌ','Zayd')],
  f:[O('فَاطِمَةُ','Fatimah'),O('مَرْيَمُ','Maryam'),O('عَائِشَةُ','Aishah'),O('خَدِيجَةُ','Khadijah'),O('زَيْنَبُ','Zaynab'),O('سَارَةُ','Sarah'),O('آمِنَةُ','Aminah'),O('هِنْدٌ','Hind')],
};
const CITY = [O('لَنْدَنَ','London'),O('مَكَّةَ','Makkah'),O('المَدِينَةِ','Madinah'),O('القَاهِرَةِ','Cairo'),O('دِمَشْقَ','Damascus'),O('عَمَّانَ','Amman'),O('الرِّيَاضِ','Riyadh'),O('بِرْمِنْغْهَامَ','Birmingham')];

// a passage under construction
function Doc(p){
  const d = {paras:[[]], facts:[], nm:[], vocab:[]};
  d.s = (ar,en,gl=[]) => { d.paras[d.paras.length-1].push({ar,en}); gl.forEach(v=>d.vocab.push(v)); };
  d.para = () => d.paras.push([]);
  // a fact the questions can use. ans/pool items are {ar,en}; st(en) makes a statement for true/false.
  d.fact = (q,ans,pool,st,x={}) => d.facts.push({q,ans,pool,st,...x});
  return d;
}

// ---------------------------------------------------------------- My day (present tense)
function myDay(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = O('يَوْمِي', `${N}'s day`);
  const city = R(CITY);
  const ROLES = [
    O(g('أَنَا طَالِبٌ فِي الجَامِعَةِ','أَنَا طَالِبَةٌ فِي الجَامِعَةِ'),'a university student',{k:'uni',place:O('الجَامِعَةِ','university'),enS:'I am a university student'}),
    O(g('أَنَا طَالِبٌ فِي المَدْرَسَةِ','أَنَا طَالِبَةٌ فِي المَدْرَسَةِ'),'a school student',{k:'school',place:O('المَدْرَسَةِ','school'),enS:'I am a school student'}),
    O(g('أَعْمَلُ مُدَرِّسًا فِي مَدْرَسَةٍ كَبِيرَةٍ','أَعْمَلُ مُدَرِّسَةً فِي مَدْرَسَةٍ كَبِيرَةٍ'),'a teacher',{k:'teacher',place:O('العَمَلِ','work'),enS:'I work as a teacher in a big school'}),
    O(g('أَعْمَلُ طَبِيبًا فِي المُسْتَشْفَى','أَعْمَلُ طَبِيبَةً فِي المُسْتَشْفَى'),'a doctor',{k:'med',place:O('العَمَلِ','work'),enS:'I work as a doctor in the hospital'}),
    O(g('أَعْمَلُ مُمَرِّضًا فِي المُسْتَشْفَى','أَعْمَلُ مُمَرِّضَةً فِي المُسْتَشْفَى'),'a nurse',{k:'med',place:O('العَمَلِ','work'),enS:'I work as a nurse in the hospital'}),
    O(g('أَعْمَلُ مُهَنْدِسًا فِي شَرِكَةٍ كَبِيرَةٍ','أَعْمَلُ مُهَنْدِسَةً فِي شَرِكَةٍ كَبِيرَةٍ'),'an engineer',{k:'eng',place:O('العَمَلِ','work'),enS:'I work as an engineer in a big company'}),
  ];
  const role = R(ROLES);
  d.s(`اسْمِي ${P.name.ar}، وَأَنَا ${fromAr(city.ar)}. ${role.ar}.`, `My name is ${N}, and I am from ${city.en}. ${role.enS}.`,
      [['المُسْتَشْفَى','the hospital'],['شَرِكَةٌ','company'],['الجَامِعَةُ','university']].filter(v=>role.ar.includes(v[0].slice(0,-1))));
  d.fact(`What does ${N} do?`, role, ROLES, v=>`${N} is ${v}.`);
  d.fact(`Where is ${N} from?`, city, CITY, v=>`${N} is from ${v}.`);

  // home
  const HOMES = [O('بَيْتٍ','house',{f:false}),O('شُقَّةٍ','flat',{f:true})];
  const HADJ = [['كَبِيرٍ','كَبِيرَةٍ','big'],['صَغِيرٍ','صَغِيرَةٍ','small'],['جَدِيدٍ','جَدِيدَةٍ','new'],['قَدِيمٍ','قَدِيمَةٍ','old']];
  const FAM = [O('أُسْرَتِي','my family',{e3:`${his} family`}),O('أَبِي وَأُمِّي','my parents',{e3:`${his} parents`}),O('جَدَّتِي','my grandmother',{e3:`${his} grandmother`}),O('ثَلَاثَةِ أَصْدِقَاءَ','three friends',{e3:'three friends'})];
  const home = R(HOMES), ha = R(HADJ), fam = R(FAM);
  const homeOpts = HOMES.flatMap(h=>HADJ.map(a=>O(h.ar+' '+(h.f?a[1]:a[0]), an(`${a[2]} ${h.en}`))));
  const homeO = O(home.ar+' '+(home.f?ha[1]:ha[0]), an(`${ha[2]} ${home.en}`));
  d.s(`أَسْكُنُ مَعَ ${fam.ar} فِي ${homeO.ar}.`, `I live with ${fam.en} in ${homeO.en}.`, [['أَسْكُنُ','I live']]);
  d.fact(`Who does ${N} live with?`, O(fam.ar,fam.e3), FAM.map(f=>O(f.ar,f.e3)), v=>`${N} lives with ${v}.`);
  d.fact(`What is ${N}'s home like?`, homeO, homeOpts, v=>`${N} lives in ${v}.`);

  // morning
  const WAKE = [O('الرَّابِعَةِ','4 o’clock'),O('الخَامِسَةِ','5 o’clock'),O('السَّادِسَةِ','6 o’clock'),O('السَّابِعَةِ','7 o’clock')];
  const FAJR = [O('فِي المَسْجِدِ','at the mosque'),O('فِي البَيْتِ','at home'),O('مَعَ أَبِي فِي المَسْجِدِ','with my father at the mosque',{e3:`with ${his} father at the mosque`})];
  const wake = R(WAKE), fajr = R(FAJR);
  d.para();
  d.s(`أَسْتَيْقِظُ كُلَّ يَوْمٍ فِي السَّاعَةِ ${wake.ar}، ثُمَّ أَتَوَضَّأُ وَأُصَلِّي الفَجْرَ ${fajr.ar}.`,
      `I wake up every day at ${wake.en}, then I do wudu and pray Fajr ${fajr.en}.`, [['أَسْتَيْقِظُ','I wake up'],['أَتَوَضَّأُ','I do wudu'],['ثُمَّ','then']]);
  d.fact(`What time does ${N} wake up?`, wake, WAKE, v=>`${N} wakes up at ${v}.`);
  d.fact(`Where does ${N} pray Fajr?`, O(fajr.ar,fajr.e3||fajr.en), [...FAJR.map(f=>O(f.ar,f.e3||f.en)),O('فِي المَدْرَسَةِ','at school')], v=>`${N} prays Fajr ${v}.`);

  const FOOD = [O('الخُبْزَ وَالجُبْنَ','bread and cheese'),O('البَيْضَ','eggs'),O('التَّمْرَ','dates'),O('الفُولَ','fava beans'),O('الشُّوفَانَ','porridge'),O('الخُبْزَ بِالعَسَلِ','bread with honey')];
  const DRINK = [O('الشَّايَ','tea'),O('القَهْوَةَ','coffee'),O('الحَلِيبَ','milk'),O('عَصِيرَ البُرْتُقَالِ','orange juice'),O('المَاءَ','water')];
  const food = R(FOOD), drink = R(DRINK);
  d.s(`بَعْدَ ذَلِكَ آكُلُ ${food.ar} وَأَشْرَبُ ${drink.ar} فِي الفُطُورِ.`, `After that I eat ${food.en} and drink ${drink.en} for breakfast.`, [['بَعْدَ ذَلِكَ','after that'],['الفُطُورُ','breakfast']]);
  d.fact(`What does ${N} eat for breakfast?`, food, FOOD, v=>`${N} eats ${v} for breakfast.`);
  d.fact(`What does ${N} drink for breakfast?`, drink, DRINK, v=>`${N} drinks ${v} for breakfast.`);

  // journey
  const NEAR = [O('مَشْيًا','on foot'),O('بِالدَّرَّاجَةِ','by bike')], FAR = [O('بِالحَافِلَةِ','by bus'),O('بِالقِطَارِ','by train'),O('بِالسَّيَّارَةِ','by car')];
  const near = Math.random()<.4, how = R(near?NEAR:FAR);
  const WHY = near ? [O('لِأَنَّ الطَّرِيقَ قَصِيرٌ','because it is not far'),O('لِأَنِّي أُحِبُّ الرِّيَاضَةَ','because '+he+' likes exercise')]
                   : [O('لِأَنَّ الطَّرِيقَ طَوِيلٌ','because it is a long way'),O('لِأَنَّ الجَوَّ بَارِدٌ','because the weather is cold')];
  const WHY_ALL = [O('لِأَنَّ الطَّرِيقَ قَصِيرٌ','because it is not far'),O('لِأَنِّي أُحِبُّ الرِّيَاضَةَ','because '+he+' likes exercise'),O('لِأَنَّ الطَّرِيقَ طَوِيلٌ','because it is a long way'),O('لِأَنَّ الجَوَّ بَارِدٌ','because the weather is cold'),O('','because it is cheap')];
  const DUR = near ? [O('عَشْرَ دَقَائِقَ','ten minutes'),O('رُبْعَ سَاعَةٍ','a quarter of an hour'),O('عِشْرِينَ دَقِيقَةً','twenty minutes')]
                   : [O('نِصْفَ سَاعَةٍ','half an hour'),O('أَرْبَعِينَ دَقِيقَةً','forty minutes'),O('سَاعَةً كَامِلَةً','a whole hour')];
  const DUR_ALL = [O('عَشْرَ دَقَائِقَ','ten minutes'),O('رُبْعَ سَاعَةٍ','a quarter of an hour'),O('عِشْرِينَ دَقِيقَةً','twenty minutes'),O('نِصْفَ سَاعَةٍ','half an hour'),O('أَرْبَعِينَ دَقِيقَةً','forty minutes'),O('سَاعَةً كَامِلَةً','a whole hour')];
  const why = R(WHY), dur = R(DUR);
  const whyEn1 = why.en.replace(' he likes',' I like').replace(' she likes',' I like');
  d.s(`أَذْهَبُ إِلَى ${role.place.ar} ${how.ar} ${why.ar}، وَتَسْتَغْرِقُ الرِّحْلَةُ ${dur.ar}.`,
      `I go to ${role.place.en} ${how.en} ${whyEn1}, and the journey takes ${dur.en}.`, [['الطَّرِيقُ','the way, road'],['تَسْتَغْرِقُ','it takes (time)'],['الرِّحْلَةُ','the journey']]);
  d.fact(`How does ${N} get to ${role.place.en}?`, how, [...NEAR,...FAR], v=>`${N} goes to ${role.place.en} ${v}.`);
  d.fact(`Why does ${N} go to ${role.place.en} ${how.en}?`, why, WHY_ALL, null, {why:1});
  d.fact(`How long does ${N}'s journey take?`, dur, DUR_ALL, v=>`${cap(his)} journey takes ${v}.`);

  // what they do there
  d.para();
  if(role.k==='uni'){
    const SUB = [O('الطِّبَّ','medicine'),O('طِبَّ الأَسْنَانِ','dentistry'),O('الهَنْدَسَةَ','engineering'),O('اللُّغَةَ العَرَبِيَّةَ','Arabic'),O('القَانُونَ','law'),O('الصَّيْدَلَةَ','pharmacy')];
    const W = [O('لِأَنَّ الأَسَاتِذَةَ مُمْتَازُونَ','because the lecturers are excellent'),O('لِأَنَّ المَوَادَّ مُمْتِعَةٌ','because the subjects are interesting'),O('لِأَنَّ أَصْدِقَائِي يَدْرُسُونَ مَعِي','because '+his+' friends study with '+(g('him','her')),{e1:'because my friends study with me'})];
    const sub = R(SUB), w = R(W);
    d.s(`أَدْرُسُ ${sub.ar} فِي الجَامِعَةِ، وَأُحِبُّ دِرَاسَتِي ${w.ar}.`, `I study ${sub.en} at university, and I love my studies ${w.e1||w.en}.`, [['دِرَاسَةٌ','studies'],['مُمْتِعٌ','interesting, enjoyable']]);
    d.fact(`What does ${N} study?`, sub, SUB, v=>`${N} studies ${v}.`);
    d.fact(`Why does ${N} love ${his} studies?`, w, [...W,O('','because the exams are easy')], null, {why:1});
  } else if(role.k==='school'){
    const SUB = [O('الرِّيَاضِيَّاتِ','maths'),O('العُلُومِ','science'),O('التَّارِيخِ','history'),O('الجُغْرَافِيَا','geography'),O('اللُّغَةِ الإِنْجِلِيزِيَّةِ','English'),O('اللُّغَةِ العَرَبِيَّةِ','Arabic'),O('الفَنِّ','art')];
    const W = [O('لِأَنَّ المُدَرِّسَ لَطِيفٌ','because the teacher is kind'),O('لِأَنَّ الدُّرُوسَ مُمْتِعَةٌ','because the lessons are interesting'),O('لِأَنَّ المَادَّةَ سَهْلَةٌ','because the subject is easy')];
    const [s1,s2] = pickN(SUB,2), w = R(W);
    d.s(`أُحِبُّ مَادَّةَ ${s1.ar} كَثِيرًا ${w.ar}، لَكِنِّي لَا أُحِبُّ مَادَّةَ ${s2.ar} لِأَنَّهَا صَعْبَةٌ.`,
        `I really like ${s1.en} ${w.en}, but I don’t like ${s2.en} because it is difficult.`, [['مَادَّةٌ','school subject'],['لَكِنِّي','but I'],['صَعْبٌ','difficult']]);
    d.fact(`Which subject does ${N} like most?`, s1, SUB, v=>`${N}'s favourite subject is ${v}.`);
    d.fact(`Why does ${N} like ${s1.en}?`, w, [...W,O('','because the exams are easy')], null, {why:1});
    d.fact(`Which subject does ${N} find difficult?`, s2, SUB, v=>`${N} finds ${v} difficult.`);
  } else {
    const OP = [O('مُتْعِبٌ لَكِنَّهُ مُهِمٌّ','tiring but important'),O('مُمْتِعٌ لَكِنَّهُ صَعْبٌ','enjoyable but difficult'),O('سَهْلٌ لَكِنَّهُ مُمِلٌّ','easy but boring')];
    const op = R(OP);
    const DO = {teacher:[`أُدَرِّسُ مَادَّةَ ${R(['الرِّيَاضِيَّاتِ','العُلُومِ','التَّارِيخِ'])} لِطُلَّابٍ صِغَارٍ`,'I teach young pupils'],
                med:['أُسَاعِدُ المَرْضَى كُلَّ يَوْمٍ','I help patients every day'],
                eng:['أُصَمِّمُ المَبَانِيَ وَالجُسُورَ','I design buildings and bridges']}[role.k];
    const doEn = role.k==='teacher' ? DO[0].includes('الرِّيَاضِيَّاتِ')?'I teach maths to young pupils':DO[0].includes('العُلُومِ')?'I teach science to young pupils':'I teach history to young pupils' : DO[1];
    d.s(`${DO[0]}، وَعَمَلِي ${op.ar}.`, `${doEn}, and my work is ${op.en}.`, [['عَمَلِي','my work'],['مُتْعِبٌ','tiring'],['مُمِلٌّ','boring'],['المَرْضَى','patients'],['مَبَانٍ','buildings']].filter(v=>(DO[0]+op.ar).includes(v[0].replace(/[ًٌٍ]$/,''))));
    d.fact(`What does ${N} think of ${his} job?`, op, OP, v=>`${N} thinks ${his} job is ${v}.`);
  }
  const WITH = [O('مَعَ أَصْدِقَائِي','with my friends',{e3:`with ${his} friends`}),O('مَعَ زُمَلَائِي','with my colleagues',{e3:`with ${his} colleagues`}),O('وَحْدِي','on my own',{e3:'on '+his+' own'})];
  const LUNCH = [O('الأَرُزَّ وَالدَّجَاجَ','rice and chicken'),O('السَّمَكَ','fish'),O('السَّلَطَةَ','salad'),O('الشَّوْرَبَةَ','soup'),O('المَعْكَرُونَةَ','pasta')];
  const wi = R(WITH), lu = R(LUNCH);
  if(L==='h' || Math.random()<.5){
    d.s(`فِي الظُّهْرِ آكُلُ الغَدَاءَ ${wi.ar}، وَعَادَةً آكُلُ ${lu.ar}.`, `At midday I have lunch ${wi.en}, and I usually eat ${lu.en}.`, [['الظُّهْرُ','midday'],['الغَدَاءُ','lunch'],['عَادَةً','usually']]);
    d.fact(`Who does ${N} have lunch with?`, O(wi.ar,wi.e3), WITH.map(w=>O(w.ar,w.e3)), v=>`${N} has lunch ${v}.`);
    d.fact(`What does ${N} usually eat for lunch?`, lu, LUNCH, v=>`${N} usually eats ${v} for lunch.`);
  }

  // evening
  const RET = [O('الثَّالِثَةِ','3 o’clock'),O('الرَّابِعَةِ','4 o’clock'),O('الخَامِسَةِ','5 o’clock'),O('السَّادِسَةِ','6 o’clock')];
  const EVE = [O('أَقْرَأُ القُرْآنَ','reads the Qur’an',{e1:'I read the Qur’an'}),O('أَذْهَبُ إِلَى المَسْجِدِ لِحُضُورِ الدَّرْسِ','goes to the mosque for a lesson',{e1:'I go to the mosque for the lesson'}),
               O('أَلْعَبُ كُرَةَ القَدَمِ مَعَ جِيرَانِي','plays football with '+his+' neighbours',{e1:'I play football with my neighbours'}),O('أُسَاعِدُ أُمِّي فِي المَطْبَخِ','helps '+his+' mother in the kitchen',{e1:'I help my mother in the kitchen'}),
               O('أُرَاجِعُ دُرُوسِي','revises '+his+' lessons',{e1:'I revise my lessons'}),O('أَمْشِي فِي الحَدِيقَةِ','goes for a walk in the park',{e1:'I walk in the park'})];
  const ret = R(RET), eve = R(EVE);
  d.para();
  d.s(`أَرْجِعُ إِلَى البَيْتِ فِي السَّاعَةِ ${ret.ar}، ثُمَّ ${eve.ar}.`, `I come back home at ${ret.en}, then ${eve.e1.replace(/^I/, 'I')}.`, [['أَرْجِعُ','I come back'],['جِيرَانٌ','neighbours'],['أُرَاجِعُ','I revise']].filter(v=>(eve.ar+' أَرْجِعُ').includes(v[0].slice(0,4))));
  d.fact(`What time does ${N} get home?`, ret, RET, v=>`${N} gets home at ${v}.`);
  d.fact(`What does ${N} do after getting home?`, eve, EVE, v=>`After getting home, ${N} ${v}.`);
  const DIN = [O('السَّابِعَةِ','7 o’clock'),O('الثَّامِنَةِ','8 o’clock'),O('التَّاسِعَةِ','9 o’clock')];
  const SLP = [O('العَاشِرَةِ','10 o’clock'),O('الحَادِيَةَ عَشْرَةَ','11 o’clock')];
  const din = R(DIN), slp = R(SLP);
  d.s(`نَأْكُلُ العَشَاءَ مَعًا فِي السَّاعَةِ ${din.ar}، وَأَنَامُ فِي السَّاعَةِ ${slp.ar}.`, `We eat dinner together at ${din.en}, and I go to sleep at ${slp.en}.`, [['العَشَاءُ','dinner'],['مَعًا','together'],['أَنَامُ','I sleep']]);
  d.fact(`What time does ${N} go to sleep?`, slp, [...SLP,O('','9 o’clock'),O('','midnight')], v=>`${N} goes to sleep at ${v}.`);
  d.fact(`What time is dinner?`, din, DIN, v=>`Dinner is at ${v}.`);
  if(L==='h' || Math.random()<.4){
    const DAY = [O('الجُمُعَةِ','Friday'),O('السَّبْتِ','Saturday'),O('الأَحَدِ','Sunday')];
    const ACT = [O('لِأَنِّي أَزُورُ جَدِّي وَجَدَّتِي','because '+he+' visits '+his+' grandparents',{e1:'because I visit my grandparents'}),O('لِأَنِّي أَخْرُجُ مَعَ أَصْدِقَائِي','because '+he+' goes out with friends',{e1:'because I go out with my friends'}),
                 O('لِأَنِّي أَذْهَبُ إِلَى المَسْجِدِ مُبَكِّرًا','because '+he+' goes to the mosque early',{e1:'because I go to the mosque early'}),O('لِأَنِّي أَرْتَاحُ فِي البَيْتِ','because '+he+' rests at home',{e1:'because I rest at home'})];
    const day = R(DAY), act = R(ACT);
    d.s(`أَفْضَلُ يَوْمٍ عِنْدِي هُوَ يَوْمُ ${day.ar} ${act.ar}.`, `My favourite day is ${day.en} ${act.e1}.`, [['أَفْضَلُ','best'],['أَرْتَاحُ','I rest']]);
    d.fact(`What is ${N}'s favourite day?`, day, [...DAY,O('','Monday')], v=>`${N}'s favourite day is ${v}.`);
    d.fact(`Why is ${day.en} ${N}'s favourite day?`, act, ACT, null, {why:1});
  }
  const END = [[`يَوْمِي مُزْدَحِمٌ، لَكِنِّي ${g('سَعِيدٌ','سَعِيدَةٌ')} بِهِ.`,`My day is busy, but I am happy with it.`,'busy but happy with it',[['مُزْدَحِمٌ','busy, crowded']]],
    [`أَحْيَانًا أَشْعُرُ بِالتَّعَبِ فِي آخِرِ اليَوْمِ، وَلَكِنِّي أَحْمَدُ اللّٰهَ عَلَى كُلِّ شَيْءٍ.`,`Sometimes I feel tired at the end of the day, but I thank Allah for everything.`,'sometimes tired, but thankful',[['أَحْيَانًا','sometimes'],['التَّعَبُ','tiredness'],['أَحْمَدُ','I praise, I thank']]],
    [`يَوْمِي هَادِئٌ وَمُنَظَّمٌ، وَهَذَا يُعْجِبُنِي كَثِيرًا.`,`My day is calm and organised, and I like that a lot.`,'calm and organised, which '+he+' likes',[['هَادِئٌ','calm'],['مُنَظَّمٌ','organised'],['يُعْجِبُنِي','I like it']]],
    [`أَتَمَنَّى أَنْ يَكُونَ عِنْدِي وَقْتٌ أَكْثَرُ لِلرَّاحَةِ، فَيَوْمِي طَوِيلٌ جِدًّا.`,`I wish I had more time to rest, because my day is very long.`,'too long, with not enough rest',[['أَتَمَنَّى','I wish'],['الرَّاحَةُ','rest']]]];
  const en_ = R(END);
  d.s(en_[0], en_[1], en_[3]);
  d.fact(`How does ${N} feel about ${his} day?`, O('',en_[2]), END.map(e=>O('',e[2])), null);
  d.nm = [`${N}'s mother is a teacher.`,`${N}'s favourite food is pizza.`,`${N} has a part-time job.`,`${N} wants to travel abroad next year.`,`${N}'s best friend is called Sami.`,`${N} is learning to swim.`];
  return d;
}

// ---------------------------------------------------------------- My family and home
function myFamily(P, L){
  const d = Doc(P), N = P.name.en, he = P.he, his = P.his;
  d.title = O('أُسْرَتِي وَبَيْتِي', `${N}'s family and home`);
  const AGE = [O('ثَلَاثَ عَشْرَةَ','13'),O('أَرْبَعَ عَشْرَةَ','14'),O('خَمْسَ عَشْرَةَ','15'),O('سِتَّ عَشْرَةَ','16'),O('سَبْعَ عَشْرَةَ','17'),O('ثَمَانِيَ عَشْرَةَ','18'),O('تِسْعَ عَشْرَةَ','19')];
  const age = R(AGE), city = R(CITY);
  d.s(`اسْمِي ${P.name.ar}، وَعُمْرِي ${age.ar} سَنَةً، وَأَسْكُنُ فِي ${city.ar}.`, `My name is ${N}, I am ${age.en} years old, and I live in ${city.en}.`, [['عُمْرِي','my age'],['سَنَةٌ','year']]);
  d.fact(`How old is ${N}?`, age, AGE, v=>`${N} is ${v} years old.`);
  d.fact(`Where does ${N} live?`, city, CITY, v=>`${N} lives in ${v}.`);

  // siblings
  const total = R([1,2,2,3]);
  let sibs = [];
  for(let i=0;i<total;i++) sibs.push({m:Math.random()<.5});
  if(sibs.filter(s=>s.m).length>2) sibs[0].m=false;
  if(sibs.filter(s=>!s.m).length>2) sibs[0].m=true;
  // older / younger; two of the same sex must differ
  sibs.forEach(s=>s.old=Math.random()<.5);
  ['m','f'].forEach(x=>{ const same=sibs.filter(s=>(x==='m')===s.m); if(same.length===2){ same[0].old=true; same[1].old=false; } });
  const used = new Set([P.name.en]);
  sibs.forEach(s=>{ let n; do n=R(NAMES[s.m?'m':'f']); while(used.has(n.en)); used.add(n.en); s.name=n; });
  const nb = sibs.filter(s=>s.m).length, ns = sibs.length-nb;
  const arB = ['','أَخِي','أَخَوَايَ'][nb], arS = ['','أُخْتِي','أُخْتَايَ'][ns];
  const enB = ['','my brother','my two brothers'][nb], enS = ['','my sister','my two sisters'][ns];
  const COUNT = [O('ثَلَاثَةُ','three'),O('أَرْبَعَةُ','four'),O('خَمْسَةُ','five'),O('سِتَّةُ','six')];
  const count = COUNT[sibs.length];
  const list = ['أَبِي','أُمِّي',arB,arS,'أَنَا'].filter(Boolean).join(' وَ');
  const listEn = ['my father','my mother',enB,enS].filter(Boolean).join(', ')+' and me';
  d.para();
  d.s(`فِي أُسْرَتِي ${count.ar} أَشْخَاصٍ: ${list}.`, `There are ${count.en} people in my family: ${listEn}.`, [['أَشْخَاصٌ','people'],['أَخَوَايَ','my two brothers'],['أُخْتَايَ','my two sisters']].filter(v=>v[0]==='أَشْخَاصٌ'||list.includes(v[0])));
  d.fact(`How many people are in ${N}'s family?`, count, COUNT, v=>`There are ${v} people in ${N}'s family.`);
  const NUM = [O('','none'),O('','one'),O('','two'),O('','three')];
  d.fact(`How many sisters does ${N} have?`, NUM[ns], NUM, v=>`${N} has ${v==='none'?'no':v} sister${v==='one'?'':'s'}.`, {why:1});
  d.fact(`How many brothers does ${N} have?`, NUM[nb], NUM, v=>`${N} has ${v==='none'?'no':v} brother${v==='one'?'':'s'}.`, {why:1});

  const ADJ = [['لَطِيفٌ','لَطِيفَةٌ','kind'],['ذَكِيٌّ','ذَكِيَّةٌ','clever'],['مُجْتَهِدٌ','مُجْتَهِدَةٌ','hard-working'],['مُضْحِكٌ','مُضْحِكَةٌ','funny'],['هَادِئٌ','هَادِئَةٌ','quiet'],['كَرِيمٌ','كَرِيمَةٌ','generous'],['نَشِيطٌ','نَشِيطَةٌ','energetic']];
  const HOB = [O('كُرَةَ القَدَمِ','football'),O('القِرَاءَةَ','reading'),O('الرَّسْمَ','drawing'),O('الطَّبْخَ','cooking'),O('السِّبَاحَةَ','swimming'),O('الأَلْعَابَ الإِلِكْتْرُونِيَّةَ','video games')];
  const SUBJ = [O('الطِّبَّ','medicine'),O('الهَنْدَسَةَ','engineering'),O('القَانُونَ','law'),O('الشَّرِيعَةَ','Islamic law')];
  const JOB = [['مُهَنْدِسًا','مُهَنْدِسَةً','an engineer'],['مُدَرِّسًا','مُدَرِّسَةً','a teacher'],['مُحَاسِبًا','مُحَاسِبَةً','an accountant']];
  sibs.forEach(s=>{
    const M = s.m, ref = (M?'أَخِي ':'أُخْتِي ')+(s.old?(M?'الكَبِيرُ':'الكَبِيرَةُ'):(M?'الصَّغِيرُ':'الصَّغِيرَةُ'));
    s.refGen = ref.replace(/ُ$/,'ِ');
    const refEn = `${s.old?'older':'younger'} ${M?'brother':'sister'}`;
    s.refEn = refEn;
    const yaf = M?'يَ':'تَ', huwa = M?'هُوَ':'هِيَ';
    let occ, occEn;
    if(!s.old){ occ = `${M?'يَدْرُسُ':'تَدْرُسُ'} فِي المَدْرَسَةِ الابْتِدَائِيَّةِ`; occEn='is at primary school'; }
    else if(Math.random()<.5){ const sb=R(SUBJ); occ=`${M?'يَدْرُسُ':'تَدْرُسُ'} ${sb.ar} فِي الجَامِعَةِ`; occEn=`studies ${sb.en} at university`; }
    else { const j=R(JOB); occ=`${M?'يَعْمَلُ':'تَعْمَلُ'} ${M?j[0]:j[1]}`; occEn=`works as ${j[2]}`; }
    const [a1,a2] = pickN(ADJ,2), hob = R(HOB);
    const lazy = !['مُجْتَهِدٌ','نَشِيطٌ'].includes(a1[0]) && !['مُجْتَهِدٌ','نَشِيطٌ'].includes(a2[0]) && Math.random()<.35;
    const adjAr = `${M?a1[0]:a1[1]} وَ${M?a2[0]:a2[1]}`;
    d.s(`${ref} ${s.name.ar} ${occ}، وَ${huwa} ${adjAr}${lazy?(M?'، لَكِنَّهُ كَسْلَانُ أَحْيَانًا':'، لَكِنَّهَا كَسْلَى أَحْيَانًا'):''}، وَ${M?'يُحِبُّ':'تُحِبُّ'} ${hob.ar}.`,
        `My ${refEn} ${s.name.en} ${occEn}; ${M?'he':'she'} is ${a1[2]} and ${a2[2]}${lazy?', but sometimes lazy':''}, and ${M?'he':'she'} loves ${hob.en}.`,
        [['الابْتِدَائِيَّةُ','primary'],['كَسْلَانُ / كَسْلَى','lazy'],['أَحْيَانًا','sometimes']].filter(v=>(occ+(lazy?'كَسْلَ أَحْيَانًا':'')).includes(v[0].slice(0,5))));
    d.fact(`What does ${N}'s ${refEn} like doing?`, hob, HOB, v=>`${N}'s ${refEn} loves ${v}.`);
    d.fact(`What is ${N}'s ${refEn} called?`, s.name, NAMES[M?'m':'f'].filter(n=>n.en!==N), v=>`${N}'s ${refEn} is called ${v}.`, {noAr:1});
    const notAdj = ADJ.filter(a=>a!==a1&&a!==a2);
    d.fact(`Which word describes ${N}'s ${refEn}?`, O(a1[1],a1[2]), [O(a1[1],a1[2]),...notAdj.map(a=>O(a[1],a[2]))], v=>`${N}'s ${refEn} is ${v}.`);
  });

  // parents
  const FJ = [O('تَاجِرًا','a merchant'),O('طَبِيبًا','a doctor'),O('سَائِقَ تَاكْسِي','a taxi driver'),O('مُهَنْدِسًا','an engineer'),O('إِمَامًا فِي المَسْجِدِ','an imam at the mosque')];
  const MJ = [O('تَعْمَلُ مُدَرِّسَةً','is a teacher'),O('تَعْمَلُ مُمَرِّضَةً','is a nurse'),O('تَعْمَلُ طَبِيبَةً','is a doctor'),O('لَا تَعْمَلُ خَارِجَ البَيْتِ','does not work outside the home')];
  const fj = R(FJ), mj = R(MJ);
  d.para();
  d.s(`أَبِي يَعْمَلُ ${fj.ar}، وَأُمِّي ${mj.ar}${Math.random()<.5?'، وَهِيَ تَطْبُخُ أَطْيَبَ طَعَامٍ فِي العَالَمِ':''}.`,
      `My father works as ${fj.en}, and my mother ${mj.en}.`, [['تَاجِرٌ','merchant'],['خَارِجَ','outside'],['أَطْيَبُ طَعَامٍ','the tastiest food']].filter(v=>v[0]!=='تَاجِرٌ'||fj.ar.startsWith('تَاجِر')));
  d.paras[d.paras.length-1].slice(-1)[0].en = d.paras[d.paras.length-1].slice(-1)[0].ar.includes('أَطْيَبَ') ? `My father works as ${fj.en}, and my mother ${mj.en}, and she cooks the tastiest food in the world.` : `My father works as ${fj.en}, and my mother ${mj.en}.`;
  d.fact(`What is ${N}'s father's job?`, fj, FJ, v=>`${N}'s father is ${v}.`);
  d.fact(`What does ${N}'s mother do?`, mj, MJ, v=>`${N}'s mother ${v}.`);

  // home
  const house = Math.random()<.55;
  const HADJ = house ? [['كَبِيرٍ','big'],['قَدِيمٍ','old'],['جَمِيلٍ','beautiful']] : [['كَبِيرَةٍ','big'],['صَغِيرَةٍ','small'],['جَدِيدَةٍ','new']];
  const ha = R(HADJ);
  const ROOMS = [O('ثَلَاثُ','three'),O('أَرْبَعُ','four'),O('خَمْسُ','five')];
  const rooms = R(ROOMS);
  const extra = house ? O('وَحَدِيقَةٌ صَغِيرَةٌ','and a small garden') : O('وَشُرْفَةٌ وَاسِعَةٌ','and a wide balcony');
  d.s(`نَسْكُنُ فِي ${house?'بَيْتٍ':'شُقَّةٍ'} ${ha[0]}، فِي${house?'هِ':'هَا'} ${rooms.ar} غُرَفِ نَوْمٍ ${extra.ar}.`,
      `We live in ${an(ha[1])} ${house?'house':'flat'}; it has ${rooms.en} bedrooms ${extra.en}.`, [['غُرْفَةُ نَوْمٍ','bedroom'],['شُرْفَةٌ','balcony'],['وَاسِعٌ','wide, spacious']].filter(v=>house?v[0]==='غُرْفَةُ نَوْمٍ':true));
  d.fact(`How many bedrooms does ${N}'s home have?`, rooms, [...ROOMS,O('','two')], v=>`${N}'s home has ${v} bedrooms.`);
  d.fact(`What type of home does ${N}'s family live in?`, O('',an(`${ha[1]} ${house?'house':'flat'}`)), [O('',an(`${ha[1]} ${house?'house':'flat'}`)),O('',an(`${ha[1]} ${house?'flat':'house'}`)),O('',an(`${ha[1]==='big'?'small':'big'} ${house?'house':'flat'}`)),O('','a tent')], v=>`${N}'s family lives in ${v}.`);
  const same = sibs.find(s=>s.m===(P.sex==='m'));
  const shares = same && (sibs.length+3 > ({three:3,four:4,five:5})[rooms.en]+1 || Math.random()<.5);
  if(shares){
    d.s(`أَتَقَاسَمُ غُرْفَتِي مَعَ ${same.refGen}.`, `I share my room with my ${same.refEn}.`, [['أَتَقَاسَمُ','I share']]);
    d.fact(null,null,null,null,{tf:[`${N} shares a bedroom.`, `${N} has a bedroom of ${his} own.`]});
  } else {
    const OWN = R([[`عِنْدِي غُرْفَةٌ خَاصَّةٌ بِي.`,`I have my own room.`],[`لِي غُرْفَةٌ وَحْدِي، وَأُحِبُّ أَنْ أُرَتِّبَهَا بِنَفْسِي.`,`I have a room to myself, and I like to tidy it myself.`],[`غُرْفَتِي لِي وَحْدِي، وَفِيهَا مَكْتَبٌ صَغِيرٌ لِلدِّرَاسَةِ.`,`My room is just for me, and it has a small desk for studying.`]]);
    d.s(OWN[0], OWN[1], [['خَاصَّةٌ بِي','my own'],['وَحْدِي','on my own'],['أُرَتِّبُ','I tidy'],['مَكْتَبٌ','desk']].filter(v=>OWN[0].includes(v[0].replace(/ٌ$/,'').slice(0,4))));
    d.fact(null,null,null,null,{tf:[`${N} has a bedroom of ${his} own.`, `${N} shares a bedroom with ${his} brother.`]});
  }
  const FAV = [O('المَطْبَخَ','the kitchen',{w:O('لِأَنِّي أُحِبُّ الطَّبْخَ مَعَ أُمِّي',`because ${he} likes cooking with ${his} mother`,{e1:'because I love cooking with my mother'})}),
               O('الصَّالَةَ','the living room',{w:O('لِأَنَّ الأُسْرَةَ تَجْلِسُ فِيهَا مَعًا','because the family sits there together')}),
               house ? O('الحَدِيقَةَ','the garden',{w:O('لِأَنِّي أَجْلِسُ فِيهَا وَأَقْرَأُ',`because ${he} sits and reads there`,{e1:'because I sit and read in it'})})
                     : O('الشُّرْفَةَ','the balcony',{w:O('لِأَنَّ المَنْظَرَ مِنْهَا جَمِيلٌ','because the view from it is beautiful')})];
  const fav = R(FAV);
  if(L==='h' || Math.random()<.5){
    d.s(`أُحِبُّ ${fav.ar} كَثِيرًا ${fav.w.ar}.`, `I really like ${fav.en} ${fav.w.e1||fav.w.en}.`, [['المَنْظَرُ','the view']].filter(()=>fav.ar==='الشُّرْفَةَ'));
    d.fact(`Which part of the home does ${N} like most?`, fav, [...FAV,O('','the bathroom')], v=>`${N}'s favourite place at home is ${v}.`);
    d.fact(`Why does ${N} like ${fav.en}?`, fav.w, FAV.map(f=>f.w).concat([O('','because it is warm')]), null, {why:1});
  }
  // pet
  d.para();
  const PET = [O('قِطَّةٌ صَغِيرَةٌ','a small cat'),O('عُصْفُورَانِ جَمِيلَانِ','two beautiful birds'),O('سَمَكٌ مُلَوَّنٌ','some colourful fish')];
  if(Math.random()<.55){
    const pet = R(PET);
    d.s(`عِنْدَنَا ${pet.ar} فِي البَيْتِ.`, `We have ${pet.en} at home.`, [['عُصْفُورٌ','bird'],['مُلَوَّنٌ','colourful']].filter(v=>pet.ar.includes(v[0].slice(0,4))));
    d.fact(`What pet does the family have?`, pet, [...PET,O('','a dog')], v=>`The family has ${v}.`);
  } else {
    const who = R([['أَبِي لَا يُحِبُّ','my father does not like',`${his} father does not like`],['أُمِّي لَا تُحِبُّ','my mother does not like',`${his} mother does not like`]]);
    d.s(`لَيْسَ عِنْدَنَا حَيَوَانٌ أَلِيفٌ، لِأَنَّ ${who[0]} الحَيَوَانَاتِ فِي البَيْتِ.`, `We do not have a pet, because ${who[1]} animals in the house.`, [['حَيَوَانٌ أَلِيفٌ','pet'],['لَيْسَ عِنْدَنَا','we do not have']]);
    d.fact(`Why does the family not have a pet?`, O('',`because ${who[2]} animals in the house`), [O('',`because ${who[2]} animals in the house`),O('','because the flat is too small'),O('','because pets are expensive'),O('',`because ${N} is allergic`)], null, {why:1});
  }
  const WK = [O('نَزُورُ جَدِّي وَجَدَّتِي','visit our grandparents',{e3:`visits ${his} grandparents`}),O('نَذْهَبُ إِلَى الحَدِيقَةِ العَامَّةِ','go to the park',{e3:'goes to the park'}),O('نَأْكُلُ فِي مَطْعَمٍ','eat at a restaurant',{e3:'eats at a restaurant'}),O('نَذْهَبُ إِلَى المَسْجِدِ مَعًا','go to the mosque together',{e3:'goes to the mosque together'})];
  const wk = R(WK);
  d.s(`فِي نِهَايَةِ الأُسْبُوعِ ${wk.ar}، وَأَنَا أُحِبُّ أُسْرَتِي كَثِيرًا.`, `At the weekend we ${wk.en}, and I love my family very much.`, [['نِهَايَةُ الأُسْبُوعِ','the weekend'],['الحَدِيقَةُ العَامَّةُ','the park']].filter(v=>v[0]!=='الحَدِيقَةُ العَامَّةُ'||wk.ar.includes('العَامَّةِ')));
  d.fact(`What does the family do at the weekend?`, O(wk.ar,'the family '+wk.e3), WK.map(w=>O(w.ar,'the family '+w.e3)), null);
  d.nm = [`${N}'s father works in London.`,`The family has a car.`,`${N} wants to be a doctor in the future.`,`${N}'s grandmother lives with them.`,`${N} plays the piano.`,`${N}'s mother speaks three languages.`];
  return d;
}

// ---------------------------------------------------------------- A trip (past tense)
function myTrip(P, L){
  const d = Doc(P), N = P.name.en, he = P.he, his = P.his, g = P.g;
  d.title = O('رِحْلَتِي', `${N}'s trip`);
  const WHEN = [O('فِي الصَّيْفِ المَاضِي','last summer'),O('فِي الشِّتَاءِ المَاضِي','last winter'),O('فِي العُطْلَةِ المَاضِيَةِ','in the last holidays')];
  const COMP = [O('أُسْرَتِي','my family',{e3:`${his} family`}),O('أَصْدِقَائِي','my friends',{e3:`${his} friends`}),O('أَبِي','my father',{e3:`${his} father`}),O('عَمِّي وَأَوْلَادِهِ','my uncle and his children',{e3:`${his} uncle and cousins`})];
  const DEST = [O('مِصْرَ','Egypt'),O('تُرْكِيَا','Turkey'),O('المَغْرِبِ','Morocco'),O('الأُرْدُنِّ','Jordan'),O('مَالِيزِيَا','Malaysia'),O('إِسْبَانِيَا','Spain')];
  const HOW = [O('بِالطَّائِرَةِ','by plane'),O('بِالطَّائِرَةِ','by plane'),O('بِالسَّيَّارَةِ','by car'),O('بِالقِطَارِ','by train')];
  const DUR = [O('سَاعَتَيْنِ','two hours'),O('ثَلَاثَ سَاعَاتٍ','three hours'),O('خَمْسَ سَاعَاتٍ','five hours'),O('سَبْعَ سَاعَاتٍ','seven hours')];
  const when = R(WHEN), comp = R(COMP), [dest,dest2] = pickN(DEST,2), how = R(HOW), dur = R(DUR);
  d.s(`${when.ar} سَافَرْتُ مَعَ ${comp.ar} إِلَى ${dest.ar} ${how.ar}، وَاسْتَغْرَقَتِ الرِّحْلَةُ ${dur.ar}.`,
      `${cap(when.en)} I travelled with ${comp.en} to ${dest.en} ${how.en}, and the journey took ${dur.en}.`, [['سَافَرْتُ','I travelled'],['المَاضِي','last, past'],['العُطْلَةُ','holiday'],['اسْتَغْرَقَتْ','it took (time)']]);
  d.fact(`Where did ${N} go?`, dest, DEST.filter(x=>x!==dest2), v=>`${N} went to ${v}.`);
  d.fact(`Who did ${N} travel with?`, O(comp.ar,comp.e3), COMP.map(c=>O(c.ar,c.e3)), v=>`${N} travelled with ${v}.`);
  d.fact(`How did they travel?`, how, [O('بِالطَّائِرَةِ','by plane'),O('بِالسَّيَّارَةِ','by car'),O('بِالقِطَارِ','by train'),O('بِالسَّفِينَةِ','by ship')], v=>`They travelled ${v}.`);
  d.fact(`How long did the journey take?`, dur, DUR, v=>`The journey took ${v}.`);
  d.fact(`When did ${N} go on this trip?`, when, WHEN, null);

  const LEN = [O('أُسْبُوعًا','a week'),O('أُسْبُوعَيْنِ','two weeks'),O('عَشَرَةَ أَيَّامٍ','ten days'),O('شَهْرًا كَامِلًا','a whole month')];
  const ACC = [O('فُنْدُقٍ كَبِيرٍ قَرِيبٍ مِنَ البَحْرِ','a big hotel near the sea',{hotel:1}),O('بَيْتِ خَالِي','my uncle’s house',{e3:`${his} uncle’s house`}),O('شُقَّةٍ صَغِيرَةٍ فِي وَسَطِ المَدِينَةِ','a small flat in the city centre'),O('فُنْدُقٍ قَدِيمٍ فِي المَدِينَةِ القَدِيمَةِ','an old hotel in the old city',{hotel:1})];
  const len = R(LEN), acc = R(ACC);
  d.s(`بَقِينَا هُنَاكَ ${len.ar}، وَسَكَنَّا فِي ${acc.ar}.`, `We stayed there ${len.en}, and we lived in ${acc.en}.`, [['بَقِينَا','we stayed'],['هُنَاكَ','there'],['فُنْدُقٌ','hotel'],['وَسَطُ المَدِينَةِ','the city centre']].filter(v=>!['فُنْدُقٌ','وَسَطُ المَدِينَةِ'].includes(v[0])||acc.ar.includes(v[0].slice(0,4))));
  d.fact(`How long did they stay?`, len, LEN, v=>`They stayed for ${v}.`);
  d.fact(`Where did they stay?`, O(acc.ar,acc.e3||acc.en), ACC.map(a=>O(a.ar,a.e3||a.en)), v=>`They stayed in ${v}.`);

  const W = [O('حَارًّا جِدًّا','very hot'),O('جَمِيلًا وَمُشْمِسًا','nice and sunny'),O('بَارِدًا','cold'),O('مُعْتَدِلًا','mild')];
  const w = when.en==='last winter' ? R(W.slice(1)) : R(W), rain = Math.random()<.4;
  const ACTOK = a => !(when.en==='last winter' && a.en==='swam in the sea');
  d.s(`كَانَ الجَوُّ ${w.ar}${rain?'، لَكِنَّ المَطَرَ نَزَلَ فِي يَوْمٍ وَاحِدٍ':''}.`, `The weather was ${w.en}${rain?', but it rained on one day':''}.`, [['الجَوُّ','the weather'],['مُشْمِسٌ','sunny'],['مُعْتَدِلٌ','mild'],['نَزَلَ المَطَرُ','it rained']].filter(v=>v[0]==='الجَوُّ'||(w.ar+(rain?'نَزَلَ':'')).includes(v[0].slice(0,4))));
  d.fact(`What was the weather like?`, w, W, v=>`The weather was ${v}.`);
  if(rain) d.fact(null,null,null,null,{tf:[`It rained on one day of the trip.`, `It rained every day of the trip.`]});
  else d.nm.push(`It rained during the trip.`);

  const ACT = [O('زُرْنَا المَسْجِدَ الكَبِيرَ فِي المَدِينَةِ','visited the big mosque in the city'),O('سَبَحْنَا فِي البَحْرِ','swam in the sea'),O('صَعِدْنَا جَبَلًا عَالِيًا','climbed a high mountain'),
               O('ذَهَبْنَا إِلَى السُّوقِ وَاشْتَرَيْنَا هَدَايَا','went to the market and bought presents'),O('رَكِبْنَا الجِمَالَ فِي الصَّحْرَاءِ','rode camels in the desert'),O('زُرْنَا المَتْحَفَ','visited the museum'),O('أَكَلْنَا فِي مَطْعَمٍ مَشْهُورٍ','ate in a famous restaurant')];
  const acts = pickN(ACT.filter(a=>ACTOK(a)),3);
  const ORD = [O('الأَوَّلِ','first',{nom:'الأَوَّلُ'}),O('الثَّانِي','second',{nom:'الثَّانِي'}),O('الأَخِيرِ','last',{nom:'الأَخِيرُ'})];
  d.para();
  d.s(`فِي اليَوْمِ الأَوَّلِ ${acts[0].ar}، وَفِي اليَوْمِ الثَّانِي ${acts[1].ar}، وَفِي اليَوْمِ الأَخِيرِ ${acts[2].ar}.`,
      `On the first day we ${acts[0].en}, on the second day we ${acts[1].en}, and on the last day we ${acts[2].en}.`,
      [['زُرْنَا','we visited'],['سَبَحْنَا','we swam'],['صَعِدْنَا','we climbed'],['اشْتَرَيْنَا','we bought'],['هَدَايَا','presents'],['رَكِبْنَا','we rode'],['المَتْحَفُ','the museum'],['مَشْهُورٌ','famous'],['الأَخِيرُ','the last']].filter(v=>acts.map(a=>a.ar).join(' ').includes(v[0].replace(/ُ$/,'').replace(/ٌ$/,''))||v[0]==='الأَخِيرُ'));
  const k = Math.floor(Math.random()*3);
  d.fact(`What did they do on the ${ORD[k].en} day?`, acts[k], ACT, v=>`On the ${ORD[k].en} day they ${v}.`);
  const best = Math.floor(Math.random()*3);
  d.s(`كَانَ اليَوْمُ ${ORD[best].nom} أَجْمَلَ يَوْمٍ فِي الرِّحْلَةِ.`, `The ${ORD[best].en} day was the best day of the trip.`, [['أَجْمَلُ','the most beautiful, the best']]);
  d.fact(`What did ${N} enjoy most on the trip?`, acts[best], acts.concat(ACT.filter(a=>!acts.includes(a)).slice(0,1)), v=>`What ${N} enjoyed most was when they ${v}.`, {why:1});

  const DISH = {Egypt:O('الكُشَرِيِّ','koshari'),Turkey:O('الكَبَابِ','kebab'),Morocco:O('الكُسْكُسِ','couscous'),Jordan:O('المَنْسَفِ','mansaf'),Malaysia:O('الأَرُزِّ بِجَوْزِ الهِنْدِ','coconut rice'),Spain:O('البَايِيَّا','paella')}[dest.en];
  const PEOPLE = [O('لُطَفَاءَ جِدًّا','very kind'),O('كُرَمَاءَ','generous'),O('مَشْغُولِينَ دَائِمًا','always busy')];
  const ppl = R(PEOPLE);
  d.s(`أَكَلْنَا هُنَاكَ طَعَامًا لَذِيذًا مِثْلَ ${DISH.ar}، وَكَانَ النَّاسُ ${ppl.ar}.`, `We ate delicious food there such as ${DISH.en}, and the people were ${ppl.en}.`, [['لَذِيذٌ','delicious'],['مِثْلَ','such as, like'],['النَّاسُ','the people'],['لُطَفَاءُ','kind (plural)'],['كُرَمَاءُ','generous (plural)'],['مَشْغُولٌ','busy']].filter(v=>!['لُطَفَاءُ','كُرَمَاءُ','مَشْغُولٌ'].includes(v[0])||ppl.ar.includes(v[0].slice(0,4))));
  d.fact(`What were the local people like?`, ppl, PEOPLE.concat([O('','rude')]), v=>`The people there were ${v}.`);
  d.fact(`Which dish does ${N} mention?`, DISH, [O('الكُشَرِيِّ','koshari'),O('الكَبَابِ','kebab'),O('الكُسْكُسِ','couscous'),O('المَنْسَفِ','mansaf'),O('البَايِيَّا','paella')].filter(x=>x.en!==DISH.en).slice(0,3).concat([DISH]), v=>`${N} mentions ${v}.`, {noAr:1});
  const GIFT = [O('سَاعَةً','a watch'),O('وِشَاحًا جَمِيلًا','a beautiful scarf'),O('كِتَابًا قَدِيمًا','an old book'),O('سَجَّادَةَ صَلَاةٍ','a prayer mat')];
  const FOR = [O('لِأُمِّي',`for ${his} mother`,{e1:'for my mother'}),O('لِجَدَّتِي',`for ${his} grandmother`,{e1:'for my grandmother'}),O('لِأَخِي',`for ${his} brother`,{e1:'for my brother'})];
  const gift = R(GIFT), forW = R(FOR);
  if(L==='h' || Math.random()<.5){
    d.s(`وَقَبْلَ أَنْ نَرْجِعَ اشْتَرَيْتُ ${gift.ar} ${forW.ar}.`, `And before we came back, I bought ${gift.en} ${forW.e1}.`, [['قَبْلَ أَنْ','before'],['اشْتَرَيْتُ','I bought'],['وِشَاحٌ','scarf'],['سَجَّادَةُ صَلَاةٍ','prayer mat']].filter(v=>!['وِشَاحٌ','سَجَّادَةُ صَلَاةٍ'].includes(v[0])||gift.ar.includes(v[0].slice(0,4))));
    d.fact(`What did ${N} buy ${forW.en}?`, gift, GIFT, v=>`${N} bought ${v} ${forW.en}.`);
  }

  // a problem
  const PROB = [O('تَأَخَّرَتِ الطَّائِرَةُ ثَلَاثَ سَاعَاتٍ','the plane was three hours late',{need:'plane',nm:'The plane was late.'}),O('ضَاعَتْ حَقِيبَتِي فِي المَطَارِ',`${his} bag got lost at the airport`,{need:'plane',e1:'my bag got lost at the airport',nm:`${N}'s bag got lost.`}),
                O('مَرِضْتُ يَوْمَيْنِ',`${he} was ill for two days`,{e1:'I was ill for two days',nm:`${N} was ill during the trip.`}),O('كَانَ الفُنْدُقُ وَسِخًا','the hotel was dirty',{need:'hotel',nm:'The hotel was dirty.'}),
                O('تَعَطَّلَتِ السَّيَّارَةُ فِي الطَّرِيقِ','the car broke down on the way',{need:'car',nm:'The car broke down.'})];
  const ok = p => !p.need || (p.need==='plane'&&how.en==='by plane') || (p.need==='car'&&how.en==='by car') || (p.need==='hotel'&&acc.hotel);
  const possible = PROB.filter(ok);
  if(L==='h' && Math.random()<.65){
    const p = R(possible);
    d.s(`لَكِنْ حَدَثَتْ مُشْكِلَةٌ: ${p.ar}.`, `But there was a problem: ${p.e1||p.en}.`, [['حَدَثَتْ مُشْكِلَةٌ','there was a problem'],['تَأَخَّرَتْ','it was late'],['ضَاعَتْ','it got lost'],['مَرِضْتُ','I was ill'],['وَسِخٌ','dirty'],['تَعَطَّلَتْ','it broke down']].filter(v=>v[0]==='حَدَثَتْ مُشْكِلَةٌ'||p.ar.includes(v[0].slice(0,4))));
    d.fact(`What problem was there on the trip?`, p, PROB, v=>`On the trip, ${v}.`);
    possible.filter(x=>x!==p&&x.nm).forEach(x=>d.nm.push(x.nm));
  } else possible.forEach(x=>d.nm.push(x.nm));

  const OP = [O(g('رَائِعَةً','رَائِعَةً'),'amazing'),O('مُمْتِعَةً','fun'),O('مُتْعِبَةً قَلِيلًا لَكِنَّهَا مُمْتِعَةٌ','a bit tiring but fun')];
  const op = R(OP);
  d.para();
  d.s(`كَانَتِ الرِّحْلَةُ ${op.ar}، وَفِي السَّنَةِ القَادِمَةِ أُرِيدُ أَنْ أُسَافِرَ إِلَى ${dest2.ar}.`, `The trip was ${op.en}, and next year I want to travel to ${dest2.en}.`, [['القَادِمَةُ','next, coming'],['أُرِيدُ أَنْ','I want to'],['رَائِعٌ','amazing']]);
  d.fact(`How does ${N} describe the trip?`, op, OP.concat([O('','boring')]), v=>`${N} says the trip was ${v}.`);
  d.fact(`Where does ${N} want to go next year?`, dest2, DEST.filter(x=>x!==dest), v=>`Next year ${N} wants to go to ${v}.`);
  d.nm.push(`They took lots of photos.`, `The tickets were very expensive.`, `${N} learnt some of the local language.`, `${N}'s mother cooked every day.`);
  return d;
}


// ---------------------------------------------------------------- My school (present)
function mySchool(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = O('مَدْرَسَتِي', `${N}'s school`);
  const SCH = [O('مَدْرَسَةٍ إِسْلَامِيَّةٍ','an Islamic school'),O('مَدْرَسَةٍ ثَانَوِيَّةٍ','a secondary school'),O('مَدْرَسَةٍ كَبِيرَةٍ','a big school')];
  const sch = R(SCH), near = Math.random()<.5;
  d.s(`اسْمِي ${P.name.ar}، وَأَنَا ${g('طَالِبٌ','طَالِبَةٌ')} فِي ${sch.ar}. مَدْرَسَتِي ${near?'قَرِيبَةٌ مِنْ بَيْتِي، لِذَلِكَ أَذْهَبُ إِلَيْهَا مَشْيًا':'بَعِيدَةٌ عَنْ بَيْتِي، لِذَلِكَ أَذْهَبُ إِلَيْهَا بِالحَافِلَةِ'}.`,
      `My name is ${N}, and I am a pupil at ${sch.en}. My school is ${near?'near my house, so I walk there':'far from my house, so I go there by bus'}.`, [['ثَانَوِيَّةٌ','secondary'],['قَرِيبَةٌ مِنْ','near to'],['بَعِيدَةٌ عَنْ','far from'],['لِذَلِكَ','so, therefore']]);
  d.fact(`What kind of school does ${N} go to?`, sch, SCH, v=>`${N} goes to ${v}.`);
  d.fact(`How does ${N} get to school?`, near?O('مَشْيًا','on foot'):O('بِالحَافِلَةِ','by bus'), [O('مَشْيًا','on foot'),O('بِالحَافِلَةِ','by bus'),O('بِالسَّيَّارَةِ','by car'),O('بِالدَّرَّاجَةِ','by bike')], v=>`${N} gets to school ${v}.`);
  d.fact(`Why does ${N} go to school ${near?'on foot':'by bus'}?`, O('',near?'because it is near home':'because it is far from home'), [O('','because it is near home'),O('','because it is far from home'),O('','because the bus is free'),O('','because '+he+' likes exercise')], null, {why:1});
  const FAC = [O('مَلْعَبٌ كَبِيرٌ','a big sports field'),O('مَكْتَبَةٌ جَمِيلَةٌ','a beautiful library',{lib:1}),O('مُخْتَبَرٌ حَدِيثٌ','a modern science lab'),O('مُصَلًّى','a prayer room',{pr:1}),O('مَقْصَفٌ','a canteen'),O('مَسْبَحٌ','a swimming pool')];
  const [f1,f2,f3] = pickN(FAC,3);
  d.para();
  d.s(`فِي مَدْرَسَتِي ${f1.ar} وَ${f2.ar}، لَكِنْ لَيْسَ فِيهَا ${f3.ar}.`, `In my school there is ${f1.en} and ${f2.en}, but there is no ${f3.en.replace(/^an? /,'')}.`, [['مَلْعَبٌ','sports field, pitch'],['مَكْتَبَةٌ','library'],['مُخْتَبَرٌ','laboratory'],['حَدِيثٌ','modern'],['مُصَلًّى','prayer room'],['مَقْصَفٌ','canteen'],['مَسْبَحٌ','swimming pool']].filter(v=>[f1,f2,f3].some(f=>f.ar.startsWith(v[0].slice(0,4)))));
  d.fact(null,null,null,null,{tf:[`${N}'s school has ${f1.en}.`, `${N}'s school has ${f3.en}.`]});
  d.fact(`What does ${N}'s school NOT have?`, f3, FAC, null, {why:1, noAr:1});
  const ST = [O('الثَّامِنَةِ','8 o’clock'),O('التَّاسِعَةِ','9 o’clock')], EN = [O('الثَّالِثَةِ','3 o’clock'),O('الرَّابِعَةِ','4 o’clock')];
  const st = R(ST), en = R(EN);
  const NL = [O('خَمْسَةُ دُرُوسٍ','five lessons'),O('سِتَّةُ دُرُوسٍ','six lessons'),O('سَبْعَةُ دُرُوسٍ','seven lessons')], nl = R(NL);
  d.s(`يَبْدَأُ اليَوْمُ الدِّرَاسِيُّ فِي السَّاعَةِ ${st.ar}، وَيَنْتَهِي فِي السَّاعَةِ ${en.ar}، وَعِنْدَنَا ${nl.ar} كُلَّ يَوْمٍ.`,
      `The school day starts at ${st.en} and finishes at ${en.en}, and we have ${nl.en} every day.`, [['يَبْدَأُ','it starts'],['يَنْتَهِي','it finishes'],['الدِّرَاسِيُّ','school (adj.)']]);
  d.fact(`What time does the school day start?`, st, [...ST,O('','7 o’clock'),O('','10 o’clock')], v=>`School starts at ${v}.`);
  d.fact(`What time does school finish?`, en, [...EN,O('','2 o’clock'),O('','5 o’clock')], v=>`School finishes at ${v}.`);
  d.fact(`How many lessons does ${N} have each day?`, nl, NL.concat([O('','four lessons')]), v=>`${N} has ${v} every day.`);
  const tm = Math.random()<.5;
  const SUB = [O('الرِّيَاضِيَّاتِ','maths'),O('العُلُومَ','science'),O('التَّارِيخَ','history'),O('اللُّغَةَ العَرَبِيَّةَ','Arabic'),O('الجُغْرَافِيَا','geography')];
  const TA = tm ? [O('صَبُورٌ','patient'),O('لَطِيفٌ','kind'),O('مُضْحِكٌ','funny')] : [O('صَبُورَةٌ','patient'),O('لَطِيفَةٌ','kind'),O('مُضْحِكَةٌ','funny')];
  const sub = R(SUB), ta = R(TA);
  let tn; do tn = R(NAMES[tm?'m':'f']); while(tn.en===N);
  d.para();
  d.s(tm ? `مُدَرِّسِي المُفَضَّلُ هُوَ الأُسْتَاذُ ${tn.ar}، يُدَرِّسُنَا ${sub.ar}، وَهُوَ ${ta.ar} جِدًّا.` : `مُدَرِّسَتِي المُفَضَّلَةُ هِيَ الأُسْتَاذَةُ ${tn.ar}، تُدَرِّسُنَا ${sub.ar}، وَهِيَ ${ta.ar} جِدًّا.`,
      `My favourite teacher is ${tm?'Mr':'Ms'} ${tn.en}; ${tm?'he':'she'} teaches us ${sub.en}, and ${tm?'he':'she'} is very ${ta.en}.`, [['المُفَضَّلُ','favourite'],['الأُسْتَاذُ','teacher, Mr'],['يُدَرِّسُنَا','he teaches us'],['صَبُورٌ','patient']].filter(v=>v[0]!=='صَبُورٌ'||ta.en==='patient'));
  d.fact(`What does ${N}'s favourite teacher teach?`, sub, SUB, v=>`${N}'s favourite teacher teaches ${v}.`);
  d.fact(`What is ${N}'s favourite teacher like?`, ta, TA.concat([O('','strict')]), v=>`${N}'s favourite teacher is ${v}.`);
  const RULE = [O('بِاسْتِخْدَامِ الهَاتِفِ فِي الفَصْلِ','use their phones in class',{e1:'use our phones in class'}),O('بِالأَكْلِ فِي الفَصْلِ','eat in class'),O('بِالرَّكْضِ فِي المَمَرَّاتِ','run in the corridors')];
  const rule = R(RULE), fair = Math.random()<.5;
  if(L==='h' || Math.random()<.5){
    d.s(`فِي مَدْرَسَتِنَا قَوَانِينُ كَثِيرَةٌ: يَجِبُ عَلَيْنَا أَنْ نَلْبَسَ الزِّيَّ المَدْرَسِيَّ، وَلَا يُسْمَحُ لَنَا ${rule.ar}. ${fair?'أَرَى أَنَّ هَذِهِ القَوَانِينَ عَادِلَةٌ.':'أَرَى أَنَّ بَعْضَ هَذِهِ القَوَانِينِ غَيْرُ عَادِلَةٍ.'}`,
        `Our school has many rules: we must wear school uniform, and we are not allowed to ${rule.e1||rule.en}. ${fair?'I think these rules are fair.':'I think some of these rules are unfair.'}`, [['قَوَانِينُ','rules'],['يَجِبُ عَلَيْنَا','we must'],['الزِّيُّ المَدْرَسِيُّ','school uniform'],['لَا يُسْمَحُ لَنَا','we are not allowed'],['عَادِلَةٌ','fair'],['غَيْرُ','not, un-']]);
    d.fact(`What are pupils not allowed to do?`, rule, RULE.concat([O('','speak Arabic')]), v=>`Pupils are not allowed to ${v}.`);
    d.fact(`What does ${N} think of the school rules?`, O('',fair?'they are fair':'some of them are unfair'), [O('','they are fair'),O('','some of them are unfair'),O('','they are too easy'),O('','there are not enough rules')], null, {why:1});
    d.fact(null,null,null,null,{tf:[`Pupils have to wear a uniform.`, `Pupils can wear whatever they like.`]});
  }
  const BRK = [O('أَلْعَبُ كُرَةَ القَدَمِ مَعَ أَصْدِقَائِي',`plays football with ${his} friends`,{e1:'I play football with my friends'}),O('آكُلُ شَطِيرَةً وَأَتَحَدَّثُ مَعَ أَصْدِقَائِي',`eats a sandwich and chats with ${his} friends`,{e1:'I eat a sandwich and chat with my friends'})];
  if([f1,f2].some(f=>f.lib)) BRK.push(O('أَجْلِسُ فِي المَكْتَبَةِ وَأَقْرَأُ',`sits in the library and reads`,{e1:'I sit in the library and read'}));
  if([f1,f2].some(f=>f.pr)) BRK.push(O('أُصَلِّي الظُّهْرَ فِي المُصَلَّى',`prays Ẓuhr in the prayer room`,{e1:'I pray Ẓuhr in the prayer room'}));
  const brk = R(BRK);
  d.s(`فِي الاسْتِرَاحَةِ ${brk.ar}.`, `At break time ${brk.e1}.`, [['الاسْتِرَاحَةُ','break time'],['شَطِيرَةٌ','sandwich'],['أَتَحَدَّثُ','I talk, I chat']].filter(v=>v[0]==='الاسْتِرَاحَةُ'||brk.ar.includes(v[0].slice(0,4))));
  d.fact(`What does ${N} do at break time?`, brk, BRK.concat([O('','does homework'),O('','phones home')]), v=>`At break time ${N} ${v}.`);
  const FUT = [[O('الطِّبَّ','medicine'),g('طَبِيبًا','طَبِيبَةً'),'a doctor'],[O('طِبَّ الأَسْنَانِ','dentistry'),g('طَبِيبَ أَسْنَانٍ','طَبِيبَةَ أَسْنَانٍ'),'a dentist'],[O('الهَنْدَسَةَ','engineering'),g('مُهَنْدِسًا','مُهَنْدِسَةً'),'an engineer'],[O('الشَّرِيعَةَ','Islamic studies'),g('عَالِمًا','عَالِمَةً'),'a scholar'],[O('القَانُونَ','law'),g('مُحَامِيًا','مُحَامِيَةً'),'a lawyer']];
  const fu = R(FUT);
  d.para();
  d.s(`بَعْدَ المَدْرَسَةِ أُرِيدُ أَنْ أَدْرُسَ ${fu[0].ar} فِي الجَامِعَةِ، لِأَنِّي أُرِيدُ أَنْ أُصْبِحَ ${fu[1]}.`, `After school I want to study ${fu[0].en} at university, because I want to become ${fu[2]}.`, [['أُصْبِحَ','(that) I become'],['عَالِمٌ','scholar'],['مُحَامٍ','lawyer']].filter(v=>v[0]==='أُصْبِحَ'||fu[1].startsWith(v[0].slice(0,4))));
  d.fact(`What does ${N} want to study at university?`, fu[0], FUT.map(f=>f[0]), v=>`${N} wants to study ${v}.`);
  d.fact(`What job does ${N} want in the future?`, O('',fu[2]), FUT.map(f=>O('',f[2])), v=>`${N} wants to become ${v}.`);
  d.nm = [`${N} is in Year 10.`,`${N}'s best friend is called Ali.`,`${N} gets a lot of homework.`,`${N}'s school has a football team.`,`${N} is the best pupil in the class.`];
  return d;
}

// ---------------------------------------------------------------- At the market (past)
function myMarket(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = O('يَوْمٌ فِي السُّوقِ', `${N}'s day at the market`);
  const DAY = [O('السَّبْتِ','Saturday'),O('الأَحَدِ','Sunday'),O('الخَمِيسِ','Thursday')];
  const PL = [O('السُّوقِ','the market'),O('المَرْكَزِ التِّجَارِيِّ','the shopping centre')];
  const COMP = [O('أُمِّي','my mother',{e3:`${his} mother`}),O('أَبِي','my father',{e3:`${his} father`}),O('أُخْتِي الكَبِيرَةِ','my older sister',{e3:`${his} older sister`}),O(g('صَدِيقِي','صَدِيقَتِي'),'my friend',{e3:`${his} friend`})];
  const WHY = [O('لِأَنَّ العِيدَ قَرِيبٌ','because Eid is coming'),O('لِأَنَّنَا نَحْتَاجُ طَعَامًا لِلْأُسْبُوعِ','because they needed food for the week',{e1:'because we needed food for the week'}),O('لِأَنَّ عِنْدَ ابْنِ عَمِّي حَفْلَةَ زَوَاجٍ',`because ${his} cousin is getting married`,{e1:'because my cousin is having a wedding'})];
  const day = R(DAY), pl = R(PL), comp = R(COMP), why = R(WHY);
  d.s(`يَوْمَ ${day.ar} المَاضِي ذَهَبْتُ مَعَ ${comp.ar} إِلَى ${pl.ar} ${why.ar}.`, `Last ${day.en} I went with ${comp.en} to ${pl.en} ${why.e1||why.en}.`, [['المَاضِي','last'],['المَرْكَزُ التِّجَارِيُّ','shopping centre'],['نَحْتَاجُ','we need'],['حَفْلَةُ زَوَاجٍ','wedding party'],['ابْنُ عَمِّي','my cousin']].filter(v=>v[0]==='المَاضِي'||(pl.ar+why.ar).includes(v[0].slice(0,5))));
  d.fact(`When did ${N} go shopping?`, O('','last '+day.en), DAY.map(x=>O('','last '+x.en)).concat([O('','last Friday')]), v=>`${N} went shopping ${v}.`);
  d.fact(`Who did ${N} go with?`, O(comp.ar,comp.e3), COMP.map(c=>O(c.ar,c.e3)), v=>`${N} went with ${v}.`);
  d.fact(`Why did they go shopping?`, why, WHY.concat([O('','because it was raining')]), null, {why:1});
  const ITEMS = P.sex==='m' ? [['قَمِيصًا','shirt','m'],['ثَوْبًا','thobe','m'],['حِذَاءً','pair of shoes','m'],['حَقِيبَةً','bag','f']] : [['حَقِيبَةً','bag','f'],['عَبَاءَةً','abaya','f'],['حِذَاءً','pair of shoes','m'],['وِشَاحًا','scarf','m']];
  const COL = [['أَبْيَضَ','بَيْضَاءَ','white'],['أَسْوَدَ','سَوْدَاءَ','black'],['أَزْرَقَ','زَرْقَاءَ','blue'],['أَحْمَرَ','حَمْرَاءَ','red']];
  const it = R(ITEMS), co = R(COL);
  const PRICE = [O('بِعِشْرِينَ جُنَيْهًا','for twenty pounds'),O('بِثَلَاثِينَ جُنَيْهًا','for thirty pounds'),O('بِأَرْبَعِينَ جُنَيْهًا','for forty pounds'),O('بِخَمْسِينَ جُنَيْهًا','for fifty pounds')];
  const pr = R(PRICE), expensive = pr.en.includes('forty')||pr.en.includes('fifty');
  const itemO = O(`${it[0]} ${it[2]==='m'?co[0]:co[1]}`, `a ${co[2]} ${it[1]}`);
  d.para();
  d.s(`اشْتَرَيْتُ ${itemO.ar} ${pr.ar}. كَانَ ${expensive?'غَالِيًا قَلِيلًا':'رَخِيصًا'}، لَكِنِّي ${g('سَعِيدٌ','سَعِيدَةٌ')} بِهِ.`,
      `I bought ${itemO.en} ${pr.en}. It was ${expensive?'a little expensive':'cheap'}, but I am happy with it.`, [['اشْتَرَيْتُ','I bought'],['جُنَيْهًا','pound(s)'],['غَالٍ','expensive'],['رَخِيصٌ','cheap']].filter(v=>v[0]!=='غَالٍ'||expensive).filter(v=>v[0]!=='رَخِيصٌ'||!expensive));
  d.fact(`What did ${N} buy for ${him(P)}self?`, itemO, ITEMS.flatMap(i=>[O(`${i[0]} ${i[2]==='m'?co[0]:co[1]}`,`a ${co[2]} ${i[1]}`)]).concat(COL.filter(c=>c!==co).slice(0,1).map(c=>O(`${it[0]} ${it[2]==='m'?c[0]:c[1]}`,`a ${c[2]} ${it[1]}`))), v=>`${N} bought ${v}.`);
  d.fact(`How much did it cost?`, pr, PRICE, v=>`It cost ${v.replace('for ','')}.`);
  d.fact(`What did ${N} think of the price?`, O('',expensive?'a little expensive':'cheap'), [O('','a little expensive'),O('','cheap'),O('','far too expensive'),O('','free')], null, {why:1});
  const FR = [O('التُّفَّاحَ','apples'),O('المَوْزَ','bananas'),O('العِنَبَ','grapes'),O('البِطِّيخَ','watermelon'),O('البُرْتُقَالَ','oranges')];
  const VG = [O('الطَّمَاطِمَ','tomatoes'),O('البَطَاطِسَ','potatoes'),O('الجَزَرَ','carrots'),O('البَصَلَ','onions')];
  const fr = R(FR), vg = R(VG);
  d.s(`ثُمَّ اشْتَرَيْنَا ${fr.ar} مِنْ بَائِعِ الفَوَاكِهِ، وَ${vg.ar} مِنْ بَائِعِ الخُضَارِ.`, `Then we bought ${fr.en} from the fruit seller, and ${vg.en} from the vegetable seller.`, [['بَائِعٌ','seller'],['الفَوَاكِهُ','fruit'],['الخُضَارُ','vegetables']]);
  d.fact(`What fruit did they buy?`, fr, FR, v=>`They bought ${v}.`);
  d.fact(`What vegetables did they buy?`, vg, VG, v=>`They bought ${v}.`);
  const GF = [O('عِطْرًا','some perfume'),O('كِتَابًا','a book'),O('سَاعَةً','a watch')], FW = [O('لِأُمِّي',`for ${his} mother`,{e1:'for my mother'}),O('لِأَبِي',`for ${his} father`,{e1:'for my father'}),O('لِجَدَّتِي',`for ${his} grandmother`,{e1:'for my grandmother'})];
  const gf = R(GF), fw = R(FW.filter(f=>!comp.ar.includes(f.ar.slice(2))));
  d.s(`وَاشْتَرَيْتُ أَيْضًا ${gf.ar} ${fw.ar} هَدِيَّةً.`, `I also bought ${gf.en} ${fw.e1} as a present.`, [['أَيْضًا','also'],['هَدِيَّةٌ','present, gift'],['عِطْرٌ','perfume']].filter(v=>v[0]!=='عِطْرٌ'||gf.ar.startsWith('عِطْر')));
  d.fact(`What present did ${N} buy ${fw.en}?`, gf, GF.concat([O('','some sweets')]), v=>`${N} bought ${v} ${fw.en}.`);
  const ok = Math.random()<.5;
  if(L==='h' || Math.random()<.5){
    d.s(`حَاوَلْتُ أَنْ أُخَفِّضَ السِّعْرَ، ${ok?'وَوَافَقَ البَائِعُ!':'لَكِنَّ البَائِعَ رَفَضَ.'}`, `I tried to bring the price down, ${ok?'and the seller agreed!':'but the seller refused.'}`, [['حَاوَلْتُ','I tried'],['أُخَفِّضَ','(that) I lower'],['السِّعْرُ','the price'],['وَافَقَ','he agreed'],['رَفَضَ','he refused']].filter(v=>!['وَافَقَ','رَفَضَ'].includes(v[0])||(ok?v[0]==='وَافَقَ':v[0]==='رَفَضَ')));
    d.fact(null,null,null,null,{tf:[ok?`The seller agreed to lower the price.`:`The seller refused to lower the price.`, ok?`The seller refused to lower the price.`:`The seller agreed to lower the price.`]});
  }
  const LU = [O('الشَّاوَرْمَا','shawarma'),O('الفَلَافِلَ','falafel'),O('البِيتْزَا','pizza'),O('السَّمَكَ','fish')];
  const BACK = [O('بِالحَافِلَةِ','by bus'),O('بِالسَّيَّارَةِ','by car'),O('مَشْيًا','on foot')];
  const FEEL = [O(g('مُتْعَبًا','مُتْعَبَةً'),'tired'),O(g('سَعِيدًا','سَعِيدَةً'),'happy'),O(g('جَائِعًا','جَائِعَةً'),'hungry')];
  const lu = R(LU), bk = R(BACK), fe = R(FEEL.slice(0,2));
  d.para();
  d.s(`بَعْدَ ذَلِكَ أَكَلْنَا ${lu.ar} فِي مَطْعَمٍ صَغِيرٍ، ثُمَّ رَجَعْنَا إِلَى البَيْتِ ${bk.ar}، وَكُنْتُ ${fe.ar} جِدًّا.`, `After that we ate ${lu.en} in a small restaurant, then we went back home ${bk.en}, and I was very ${fe.en}.`, [['رَجَعْنَا','we went back'],['مُتْعَبٌ','tired']].filter(v=>v[0]==='رَجَعْنَا'||fe.en==='tired'));
  d.fact(`What did they eat?`, lu, LU, v=>`They ate ${v}.`);
  d.fact(`How did they get home?`, bk, BACK.concat([O('','by train')]), v=>`They went home ${v}.`);
  d.fact(`How did ${N} feel at the end of the day?`, fe, FEEL.concat([O('','bored')]), v=>`At the end of the day ${N} felt ${v}.`);
  d.nm = [`${N} paid by card.`,`The market was very crowded.`,`${N} met a friend at the market.`,`It was raining.`,`${N} lost ${his} wallet.`];
  return d;
}
const him = P => P.he==='he'?'him':'her';

// ---------------------------------------------------------------- Ramadan and Eid (present)
function myRamadan(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = O('رَمَضَانُ وَالعِيدُ', `Ramadan and Eid for ${N}`);
  const WHY = [O('لِأَنَّ الأُسْرَةَ تَجْتَمِعُ عَلَى الإِفْطَارِ كُلَّ يَوْمٍ','because the family gets together for iftar every day'),O('لِأَنَّ المَسَاجِدَ تَكُونُ مُمْتَلِئَةً بِالنَّاسِ','because the mosques are full of people'),O('لِأَنِّي أَقْرَأُ القُرْآنَ أَكْثَرَ',`because ${he} reads more Qur’an`,{e1:'because I read more Qur’an'})];
  const why = R(WHY);
  d.s(`اسْمِي ${P.name.ar}، وَأُحِبُّ شَهْرَ رَمَضَانَ كَثِيرًا ${why.ar}.`, `My name is ${N}, and I love the month of Ramadan ${why.e1||why.en}.`, [['شَهْرٌ','month'],['تَجْتَمِعُ','it gathers'],['الإِفْطَارُ','iftar, breaking the fast'],['مُمْتَلِئَةٌ','full'],['أَكْثَرَ','more']].filter(v=>v[0]==='شَهْرٌ'||why.ar.includes(v[0].slice(0,4))));
  d.fact(`Why does ${N} love Ramadan?`, why, WHY.concat([O('','because there is no school')]), null, {why:1});
  const SF = [O('التَّمْرَ','dates'),O('الشُّوفَانَ','porridge'),O('البَيْضَ','eggs'),O('الخُبْزَ وَالجُبْنَ','bread and cheese')];
  const sf = R(SF);
  const FEEL = [O('بِالعَطَشِ','thirsty'),O('بِالتَّعَبِ','tired'),O('بِالجُوعِ','hungry')], fe = R(FEEL);
  d.para();
  d.s(`أَسْتَيْقِظُ قَبْلَ الفَجْرِ لِلسُّحُورِ، وَعَادَةً آكُلُ ${sf.ar} وَأَشْرَبُ مَاءً كَثِيرًا. فِي النَّهَارِ أَذْهَبُ إِلَى المَدْرَسَةِ كَالعَادَةِ، لَكِنِّي أَشْعُرُ ${fe.ar} أَحْيَانًا.`,
      `I wake up before Fajr for suhoor, and I usually eat ${sf.en} and drink lots of water. In the daytime I go to school as usual, but I sometimes feel ${fe.en}.`, [['السُّحُورُ','suhoor (pre-dawn meal)'],['النَّهَارُ','daytime'],['كَالعَادَةِ','as usual'],['أَشْعُرُ بِـ','I feel'],['العَطَشُ','thirst'],['التَّعَبُ','tiredness'],['الجُوعُ','hunger']].filter(v=>!['العَطَشُ','التَّعَبُ','الجُوعُ'].includes(v[0])||fe.ar.includes(v[0].slice(2,5))));
  d.fact(`What does ${N} usually eat for suhoor?`, sf, SF, v=>`${N} usually eats ${v} for suhoor.`);
  d.fact(`How does ${N} sometimes feel during the day?`, fe, FEEL.concat([O('','bored')]), v=>`${N} sometimes feels ${v} during the day.`);
  const DISH = [O('الشَّوْرَبَةَ وَالسَّمْبُوسَةَ','soup and samosas'),O('الأَرُزَّ وَاللَّحْمَ','rice and meat'),O('الدَّجَاجَ مَعَ الخُضَارِ','chicken with vegetables')];
  const COOK = [O('أُمِّي تَطْبُخُ','my mother cooks',{e3:`${his} mother`}),O('جَدَّتِي تَطْبُخُ','my grandmother cooks',{e3:`${his} grandmother`}),O('أَبِي يَطْبُخُ','my father cooks',{e3:`${his} father`})];
  const di = R(DISH), ck = R(COOK);
  d.s(`عِنْدَ المَغْرِبِ نُفْطِرُ عَلَى التَّمْرِ وَالمَاءِ، ثُمَّ نُصَلِّي، وَبَعْدَ ذَلِكَ نَأْكُلُ ${di.ar}. ${ck.ar} الطَّعَامَ كُلَّ يَوْمٍ.`,
      `At Maghrib we break our fast with dates and water, then we pray, and after that we eat ${di.en}. ${cap(ck.en)} the food every day.`, [['نُفْطِرُ','we break our fast'],['المَغْرِبُ','sunset, Maghrib'],['السَّمْبُوسَةُ','samosas'],['اللَّحْمُ','meat']].filter(v=>!['السَّمْبُوسَةُ','اللَّحْمُ'].includes(v[0])||di.ar.includes(v[0].slice(2,6))));
  d.fact(`What does the family break their fast with?`, O('التَّمْرِ وَالمَاءِ','dates and water'), [O('التَّمْرِ وَالمَاءِ','dates and water'),O('','soup'),O('','milk and bread'),O('','fruit juice')], v=>`They break their fast with ${v}.`);
  d.fact(`Who cooks the food in Ramadan?`, O(ck.ar,ck.e3), COOK.map(c=>O(c.ar,c.e3)), v=>`In Ramadan, ${v} cooks the food.`);
  d.fact(`What do they eat after praying Maghrib?`, di, DISH, null);
  const TW = [O('مَعَ أَبِي','with my father',{e3:`with ${his} father`}),O('مَعَ أَصْدِقَائِي','with my friends',{e3:`with ${his} friends`}),O('مَعَ أُسْرَتِي','with my family',{e3:`with ${his} family`})];
  const GOOD = [O('أَتَصَدَّقَ كُلَّ يَوْمٍ','give charity every day'),O('أَخْتِمَ القُرْآنَ','finish reading the whole Qur’an'),O('أُكْثِرَ مِنَ الدُّعَاءِ','make a lot of duʿāʾ')];
  const tw = R(TW), gd = R(GOOD);
  d.para();
  d.s(`فِي اللَّيْلِ أَذْهَبُ إِلَى المَسْجِدِ ${tw.ar} لِصَلَاةِ التَّرَاوِيحِ، وَفِي العَشْرِ الأَوَاخِرِ أُحَاوِلُ أَنْ ${gd.ar}.`,
      `At night I go to the mosque ${tw.en} for Tarāwīḥ prayer, and in the last ten nights I try to ${gd.en}.`, [['التَّرَاوِيحُ','Tarāwīḥ (night prayer in Ramadan)'],['العَشْرُ الأَوَاخِرُ','the last ten (nights)'],['أُحَاوِلُ','I try'],['أَتَصَدَّقَ','(that) I give charity'],['أَخْتِمَ','(that) I finish'],['الدُّعَاءُ','supplication, duʿāʾ']].filter(v=>!['أَتَصَدَّقَ','أَخْتِمَ','الدُّعَاءُ'].includes(v[0])||gd.ar.includes(v[0].slice(0,4))));
  d.fact(`Who does ${N} go to Tarāwīḥ with?`, O(tw.ar,tw.e3), TW.map(t=>O(t.ar,t.e3)).concat([O('','on '+his+' own')]), v=>`${N} goes to Tarāwīḥ ${v}.`);
  d.fact(`What does ${N} try to do in the last ten nights?`, gd, GOOD.concat([O('','sleep early')]), v=>`In the last ten nights ${N} tries to ${v}.`);
  const EP = [O('فِي المَسْجِدِ','at the mosque'),O('فِي الحَدِيقَةِ العَامَّةِ','in the park')];
  const EA = [O('نَزُورُ الأَقَارِبَ','visit relatives'),O('نَأْكُلُ الحَلْوَى','eat sweets'),O('يُعْطِينَا الكِبَارُ العِيدِيَّةَ','the adults give us Eid money')];
  const ep = R(EP), ea = R(EA);
  d.s(`وَفِي يَوْمِ العِيدِ نَلْبَسُ مَلَابِسَ جَدِيدَةً، وَنُصَلِّي صَلَاةَ العِيدِ ${ep.ar}، ثُمَّ ${ea.ar}. العِيدُ أَجْمَلُ يَوْمٍ فِي السَّنَةِ عِنْدِي.`,
      `On the day of Eid we wear new clothes and pray the Eid prayer ${ep.en}, then ${ea.en.startsWith('the')?ea.en:'we '+ea.en}. Eid is the best day of the year for me.`, [['العِيدُ','Eid'],['نَلْبَسُ','we wear'],['مَلَابِسُ','clothes'],['الأَقَارِبُ','relatives'],['الحَلْوَى','sweets'],['الكِبَارُ','the adults'],['العِيدِيَّةُ','Eid money']].filter(v=>!['الأَقَارِبُ','الحَلْوَى','الكِبَارُ','العِيدِيَّةُ'].includes(v[0])||ea.ar.includes(v[0].slice(2,6))));
  d.fact(`Where do they pray the Eid prayer?`, ep, EP.concat([O('','at home'),O('','at school')]), v=>`They pray the Eid prayer ${v}.`);
  d.fact(null,null,null,null,{tf:[`The family wears new clothes on Eid.`, `The family wears old clothes on Eid.`]});
  d.nm = [`${N} fasts the six days of Shawwāl.`,`${N} goes for ʿUmrah in Ramadan.`,`The family invites the neighbours to iftar.`,`${N} finds fasting easy.`,`${N} gets new shoes for Eid.`];
  return d;
}

// ---------------------------------------------------------------- A visit to the doctor (past)
function myDoctor(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = O('عِنْدَ الطَّبِيبِ', `${N} at the doctor’s`);
  const DAY = [O('الاثْنَيْنِ','Monday'),O('الثُّلَاثَاءِ','Tuesday'),O('الأَرْبِعَاءِ','Wednesday')];
  const SYM = [O('صُدَاعٌ','a headache'),O('أَلَمٌ فِي بَطْنِي','a stomach ache',{e3:'a stomach ache'}),O('حُمَّى','a fever'),O('سُعَالٌ','a cough'),O('أَلَمٌ فِي حَلْقِي','a sore throat')];
  const day = R(DAY), [s1,s2,s3] = pickN(SYM,3);
  d.s(`يَوْمَ ${day.ar} المَاضِي اسْتَيْقَظْتُ وَأَنَا ${g('مَرِيضٌ','مَرِيضَةٌ')}؛ كَانَ عِنْدِي ${s1.ar} وَ${s2.ar}.`, `Last ${day.en} I woke up ill; I had ${s1.en} and ${s2.en}.`, [['اسْتَيْقَظْتُ','I woke up'],['مَرِيضٌ','ill'],['كَانَ عِنْدِي','I had'],['صُدَاعٌ','headache'],['أَلَمٌ','pain'],['بَطْنٌ','stomach'],['حُمَّى','fever'],['سُعَالٌ','cough'],['حَلْقٌ','throat']].filter(v=>['اسْتَيْقَظْتُ','مَرِيضٌ','كَانَ عِنْدِي'].includes(v[0])||(s1.ar+s2.ar).includes(v[0].slice(0,3))));
  d.fact(`When did ${N} become ill?`, O('','last '+day.en), DAY.map(x=>O('','last '+x.en)).concat([O('','last Friday')]), null);
  d.fact(null,null,null,null,{tf:[`${N} had ${s1.en}.`, `${N} had a broken arm.`]});
  d.nm.push(`${N} had ${s3.en}.`);
  const WHO = [O('أُمِّي','my mother',{e3:`${his} mother`}),O('أَبِي','my father',{e3:`${his} father`}),O('أَخِي الكَبِيرِ','my older brother',{e3:`${his} older brother`})];
  const WAIT = [O('عِشْرِينَ دَقِيقَةً','twenty minutes'),O('نِصْفَ سَاعَةٍ','half an hour'),O('سَاعَةً كَامِلَةً','a whole hour')];
  const who = R(WHO), wt = R(WAIT), place = R([O('المَدْرَسَةِ','school'),O('العَمَلِ','work')]);
  d.s(`لَمْ أَذْهَبْ إِلَى ${place.ar}، بَلْ ذَهَبْتُ مَعَ ${who.ar} إِلَى العِيَادَةِ، وَانْتَظَرْنَا ${wt.ar} فِي غُرْفَةِ الانْتِظَارِ.`, `I did not go to ${place.en}; instead I went with ${who.en} to the clinic, and we waited ${wt.en} in the waiting room.`, [['بَلْ','rather, instead'],['العِيَادَةُ','the clinic'],['انْتَظَرْنَا','we waited'],['غُرْفَةُ الانْتِظَارِ','waiting room']]);
  d.fact(`Who took ${N} to the clinic?`, O(who.ar,who.e3), WHO.map(w=>O(w.ar,w.e3)), v=>`${N} went to the clinic with ${v}.`);
  d.fact(`How long did they wait?`, wt, WAIT.concat([O('','ten minutes')]), v=>`They waited ${v}.`);
  const DX = [O('زُكَامًا','a cold'),O('إِنْفِلْوَنْزَا','flu'),O('الْتِهَابًا فِي الحَلْقِ','a throat infection')];
  const ADV = [O('أَشْرَبَ مَاءً كَثِيرًا','drink lots of water'),O('أَرْتَاحَ فِي البَيْتِ ثَلَاثَةَ أَيَّامٍ','rest at home for three days'),O('آخُذَ الدَّوَاءَ مَرَّتَيْنِ فِي اليَوْمِ','take the medicine twice a day'),O('آكُلَ الحَلْوَى','not eat sweets',{neg:1})];
  const dx = R(DX), [a1,a2] = pickN(ADV,2);
  d.para();
  const an_ = a => (a.neg?'أَلَّا ':'أَنْ ')+a.ar;
  d.s(`فَحَصَنِي الطَّبِيبُ وَقَالَ إِنَّ عِنْدِي ${dx.ar}، وَنَصَحَنِي ${an_(a1)}، وَ${an_(a2)}.`, `The doctor examined me and said that I had ${dx.en}, and he advised me to ${a1.en} and ${a2.neg?'':'to '}${a2.en}.`, [['فَحَصَنِي','he examined me'],['قَالَ إِنَّ','he said that'],['زُكَامٌ','a cold'],['الْتِهَابٌ','infection, inflammation'],['نَصَحَنِي','he advised me'],['الدَّوَاءُ','medicine'],['مَرَّتَيْنِ','twice']].filter(v=>!['زُكَامٌ','الْتِهَابٌ','الدَّوَاءُ','مَرَّتَيْنِ'].includes(v[0])||(dx.ar+a1.ar+a2.ar).includes(v[0].replace(/^ال/,'').slice(0,3))));
  d.fact(`What did the doctor say ${N} had?`, dx, DX.concat([O('','an allergy')]), v=>`The doctor said ${N} had ${v}.`);
  d.fact(`What advice did the doctor give?`, a1, ADV.filter(a=>a!==a2).concat([O('','do lots of sport')]), v=>`The doctor told ${N} to ${v}.`, {why:1});
  const TASTE = [O('مُرًّا','bitter'),O('حُلْوًا','sweet')], ta = R(TASTE);
  const AFTER = [O('ثَلَاثَةِ أَيَّامٍ','three days'),O('أَرْبَعَةِ أَيَّامٍ','four days'),O('أُسْبُوعٍ','a week')], af = R(AFTER);
  const PH = R([[`بَعْدَ ذَلِكَ ذَهَبْنَا إِلَى الصَّيْدَلِيَّةِ وَاشْتَرَيْنَا الدَّوَاءَ، وَكَانَ طَعْمُهُ ${ta.ar}.`,`After that we went to the pharmacy and bought the medicine; it tasted ${ta.en}.`],
    [`ثُمَّ اشْتَرَى لِي أَبِي الدَّوَاءَ مِنَ الصَّيْدَلِيَّةِ، وَكَانَ طَعْمُهُ ${ta.ar}.`,`Then my father bought me the medicine from the pharmacy; it tasted ${ta.en}.`],
    [`أَعْطَانِي الصَّيْدَلِيُّ الدَّوَاءَ وَشَرَحَ لِي كَيْفَ آخُذُهُ، وَكَانَ طَعْمُهُ ${ta.ar}.`,`The pharmacist gave me the medicine and explained how to take it; it tasted ${ta.en}.`]]);
  d.s(PH[0], PH[1], [['الصَّيْدَلِيَّةُ','the pharmacy'],['طَعْمُهُ','its taste'],['مُرٌّ','bitter'],['حُلْوٌ','sweet']].filter(v=>!['مُرٌّ','حُلْوٌ'].includes(v[0])||ta.ar.startsWith(v[0].slice(0,2))));
  d.para();
  const HOME = [O('بَقِيتُ فِي السَّرِيرِ وَشَرِبْتُ الشَّايَ بِالعَسَلِ',`stayed in bed and drank tea with honey`,{e1:'I stayed in bed and drank tea with honey'}),O('قَرَأْتُ كِتَابًا وَنِمْتُ كَثِيرًا',`read a book and slept a lot`,{e1:'I read a book and slept a lot'}),O('شَاهَدْتُ دُرُوسًا عَلَى الإِنْتَرْنِت',`watched lessons online`,{e1:'I watched lessons online'})];
  const hm = R(HOME), called = Math.random()<.5;
  if(L==='h' || Math.random()<.5){
    d.s(`فِي البَيْتِ ${hm.ar}${called?'، وَاتَّصَلَ بِي صَدِيقِي لِيَسْأَلَ عَنِّي':''}.`, `At home ${hm.e1}${called?', and my friend phoned to ask how I was':''}.`, [['بَقِيتُ','I stayed'],['السَّرِيرُ','bed'],['نِمْتُ','I slept'],['شَاهَدْتُ','I watched'],['اتَّصَلَ بِي','he phoned me'],['لِيَسْأَلَ عَنِّي','to ask about me']].filter(v=>(hm.ar+(called?'اتَّصَلَ لِيَسْأَلَ':'')).includes(v[0].replace(/^ال/,'').slice(0,4))));
    d.fact(`What did ${N} do at home?`, hm, HOME.concat([O('','played football')]), v=>`At home ${N} ${v}.`);
    if(called) d.fact(null,null,null,null,{tf:[`A friend phoned ${N}.`,`Nobody phoned ${N}.`]}); else d.nm.push(`A friend phoned ${N}.`);
  }
  d.s(`وَبَعْدَ ${af.ar} أَصْبَحْتُ أَحْسَنَ، وَرَجَعْتُ إِلَى ${place.ar}.`, `After ${af.en} I was better, and I went back to ${place.en}.`, [['أَصْبَحْتُ أَحْسَنَ','I got better']]);
  d.fact(`What did the medicine taste like?`, ta, TASTE.concat([O('','salty'),O('','it had no taste')]), v=>`The medicine tasted ${v}.`);
  d.fact(`How long was it before ${N} was better?`, af, AFTER.concat([O('','two weeks')]), v=>`${N} was better after ${v}.`);
  d.nm.push(`${N} had to go to hospital.`,`The medicine was free.`,`${N} caught the illness from a friend.`,`${N} missed an exam.`);
  return d;
}

// ---------------------------------------------------------------- Jumuʿah at the masjid (present)
function myJumuah(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = O('يَوْمُ الجُمُعَةِ', `${N}'s Friday`);
  const WHO = [O('أَبِي','my father',{e3:`${his} father`}),O('أَخِي','my brother',{e3:`${his} brother`}),O('جَدِّي','my grandfather',{e3:`${his} grandfather`}),O('أُسْرَتِي','my family',{e3:`${his} family`})];
  const MOS = [O('مَسْجِدِ الحَيِّ','the local mosque'),O('المَسْجِدِ الكَبِيرِ فِي وَسَطِ المَدِينَةِ','the big mosque in the city centre')];
  const who = R(WHO), mos = R(MOS);
  d.s(`كُلَّ يَوْمِ جُمُعَةٍ أَذْهَبُ مَعَ ${who.ar} إِلَى ${mos.ar}.`, `Every Friday I go with ${who.en} to ${mos.en}.`, [['الحَيُّ','neighbourhood'],['وَسَطُ المَدِينَةِ','the city centre']].filter(v=>mos.ar.includes(v[0].slice(2,5))));
  d.fact(`Who does ${N} go to the mosque with?`, O(who.ar,who.e3), WHO.map(w=>O(w.ar,w.e3)), v=>`${N} goes to the mosque with ${v}.`);
  d.fact(`Which mosque do they go to?`, mos, MOS.concat([O('','the mosque at school')]), v=>`They go to ${v}.`);
  const CL = [O(g('ثَوْبًا أَبْيَضَ','عَبَاءَةً سَوْدَاءَ'), g('a white thobe','a black abaya')),O('مَلَابِسَ نَظِيفَةً','clean clothes')], cl = R(CL);
  const ARR = [O('مُبَكِّرًا','early'),O('قَبْلَ الأَذَانِ بِنِصْفِ سَاعَةٍ','half an hour before the adhān'),O('مُتَأَخِّرِينَ قَلِيلًا أَحْيَانًا','a little late sometimes')], ar = R(ARR);
  d.s(`قَبْلَ الصَّلَاةِ أَغْتَسِلُ وَأَلْبَسُ ${cl.ar} وَأَضَعُ العِطْرَ، وَنَصِلُ إِلَى المَسْجِدِ ${ar.ar}.`, `Before the prayer I have a bath (ghusl), put on ${cl.en} and wear perfume, and we arrive at the mosque ${ar.en}.`, [['أَغْتَسِلُ','I do ghusl, I bathe'],['أَلْبَسُ','I wear'],['أَضَعُ العِطْرَ','I put on perfume'],['نَصِلُ','we arrive'],['الأَذَانُ','the call to prayer'],['مُتَأَخِّرِينَ','late (plural)']].filter(v=>!['الأَذَانُ','مُتَأَخِّرِينَ'].includes(v[0])||ar.ar.includes(v[0].slice(2,6))));
  d.fact(`What does ${N} wear to the mosque?`, cl, CL.concat([O('','sports clothes'),O('','school uniform')]), v=>`${N} wears ${v} to the mosque.`);
  d.fact(`When do they arrive at the mosque?`, ar, ARR.concat([O('','after the khuṭbah')]), v=>`They arrive ${v}.`);
  if(Math.random()<(L==='h'?.6:.4)) { const KX = R([[`وَأَقْرَأُ سُورَةَ الكَهْفِ قَبْلَ الخُطْبَةِ.`,`And I read Sūrat al-Kahf before the khuṭbah.`,`${N} reads Sūrat al-Kahf before the khuṭbah.`,`${N} reads Sūrat al-Baqarah before the khuṭbah.`],
      [`وَأُكْثِرُ مِنَ الصَّلَاةِ عَلَى النَّبِيِّ ﷺ فِي هَذَا اليَوْمِ.`,`And I send lots of blessings on the Prophet ﷺ on this day.`,`${N} sends lots of blessings on the Prophet ﷺ on Fridays.`,`${N} reads the whole Qur’an every Friday.`],
      [`وَأَدْعُو كَثِيرًا فِي آخِرِ سَاعَةٍ بَعْدَ العَصْرِ.`,`And I make lots of duʿāʾ in the last hour after ʿAṣr.`,`${N} makes duʿāʾ in the last hour after ʿAṣr.`,`${N} makes duʿāʾ only before Fajr on Fridays.`]]);
    d.s(KX[0], KX[1], [['سُورَةُ الكَهْفِ','Sūrat al-Kahf'],['الخُطْبَةُ','the sermon, khuṭbah'],['أُكْثِرُ مِنْ','I do a lot of'],['أَدْعُو','I supplicate']].filter(v=>KX[0].includes(v[0].split(' ')[0].slice(0,4)))); d.fact(null,null,null,null,{tf:[KX[2],KX[3]]}); }
  const LANG = [O('بِالعَرَبِيَّةِ وَالإِنْجِلِيزِيَّةِ','in Arabic and English'),O('بِالعَرَبِيَّةِ فَقَطْ','in Arabic only')], la = R(LANG);
  const TOP = [O('بِرِّ الوَالِدَيْنِ','being good to parents'),O('الصِّدْقِ','honesty'),O('الصَّبْرِ','patience'),O('أَهَمِّيَّةِ الصَّلَاةِ','the importance of prayer')], tp = R(TOP);
  d.para();
  d.s(`يَخْطُبُ الإِمَامُ ${la.ar}، وَكَانَتِ الخُطْبَةُ الأُسْبُوعَ المَاضِيَ عَنْ ${tp.ar}.`, `The imam gives the khuṭbah ${la.en}, and last week the khuṭbah was about ${tp.en}.`, [['يَخْطُبُ','he gives a sermon'],['الخُطْبَةُ','the khuṭbah'],['فَقَطْ','only'],['بِرُّ الوَالِدَيْنِ','being good to parents'],['الصِّدْقُ','honesty'],['الصَّبْرُ','patience'],['أَهَمِّيَّةٌ','importance']].filter(v=>['يَخْطُبُ','الخُطْبَةُ'].includes(v[0])||(la.ar+tp.ar).includes(v[0].replace(/^ال/,'').slice(0,3))));
  d.fact(`What language is the khuṭbah in?`, la, LANG.concat([O('','in English only'),O('','in Urdu')]), v=>`The khuṭbah is ${v}.`);
  d.fact(`What was last week's khuṭbah about?`, tp, TOP, v=>`Last week's khuṭbah was about ${v}.`);
  const AF = [O('نُسَلِّمُ عَلَى أَصْدِقَائِنَا','say salām to our friends',{e3:'greet their friends'}),O('نَشْتَرِي الحَلْوَى مِنَ المَحَلِّ بِجَانِبِ المَسْجِدِ','buy sweets from the shop next to the mosque',{e3:'buy sweets from the shop next to the mosque'}),O('نَأْكُلُ الغَدَاءَ عِنْدَ جَدَّتِي','eat lunch at my grandmother’s house',{e3:`eat lunch at ${his} grandmother’s house`})];
  const af = R(AF);
  d.s(`بَعْدَ الصَّلَاةِ ${af.ar}.`, `After the prayer we ${af.en}.`, [['نُسَلِّمُ عَلَى','we greet'],['المَحَلُّ','the shop'],['بِجَانِبِ','next to']].filter(v=>af.ar.includes(v[0].slice(0,4))));
  d.fact(`What do they do after the prayer?`, O(af.ar,af.e3), AF.map(a=>O(a.ar,a.e3)).concat([O('','go to the park')]), v=>`After the prayer they ${v}.`, {noAr:1});
  const WHYJ = [O('لِأَنَّهُ عِيدُ المُسْلِمِينَ فِي كُلِّ أُسْبُوعٍ','because it is the Muslims’ weekly Eid'),O('لِأَنَّهُ يَوْمٌ مُبَارَكٌ','because it is a blessed day'),O('لِأَنِّي أَلْتَقِي فِيهِ بِأَصْدِقَائِي',`because ${he} meets ${his} friends then`,{e1:'because I meet my friends on it'})];
  const wj = R(WHYJ), crowd = L==='h' || Math.random()<.5;
  d.s(`${crowd?'يَكُونُ المَسْجِدُ مُزْدَحِمًا جِدًّا، لِذَلِكَ يُصَلِّي بَعْضُ النَّاسِ فِي الخَارِجِ. ':''}أُحِبُّ يَوْمَ الجُمُعَةِ كَثِيرًا ${wj.ar}.`, `${crowd?'The mosque is very crowded, so some people pray outside. ':''}I love Friday ${wj.e1||wj.en}.`, [['مُبَارَكٌ','blessed'],['أَلْتَقِي بِـ','I meet'],['بَعْضُ','some'],['الخَارِجُ','outside']].filter(v=>(wj.ar+(crowd?' بَعْضُ الخَارِجِ':'')).includes(v[0].replace(/^ال/,'').slice(0,3))));
  d.fact(`Why does ${N} love Friday?`, wj, WHYJ.concat([O('','because there is no school')]), null, {why:1});
  if(crowd) d.fact(null,null,null,null,{tf:[`Some people pray outside the mosque.`,`The mosque is always half empty.`]}); else d.nm.push(`Some people have to pray outside.`);
  d.nm.push(`The imam is from Egypt.`,`${N} gives charity every Friday.`,`There is a school at the mosque.`,`${N} gives the adhān.`);
  return d;
}

// ---------------------------------------------------------------- Seeking knowledge (present)
function myIlm(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('رِحْلَتِي فِي طَلَبِ العِلْمِ', `${N}'s journey of seeking knowledge`), O('دُرُوسِي', `${N}'s lessons`), O('أَنَا وَطَلَبُ العِلْمِ', `${N} and seeking knowledge`)]);
  const SUBJ = [
    O('اللُّغَةَ العَرَبِيَّةَ','Arabic',{k:'ar'}), O('التَّجْوِيدَ','tajwīd',{k:'tj'}), O('الفِقْهَ','fiqh',{k:'fq'}),
    O('الحَدِيثَ','ḥadīth',{k:'hd'}), O('العَقِيدَةَ','ʿaqīdah',{k:'aq'})];
  const BOOKS = {
    ar:[O('الآجُرُّومِيَّةِ','al-Ājurrūmiyyah'),O('قِصَصِ النَّبِيِّينَ','Qiṣaṣ an-Nabiyyīn'),O('القِرَاءَةِ الرَّشِيدَةِ','al-Qirāʾah al-Rashīdah')],
    tj:[O('تُحْفَةِ الأَطْفَالِ','Tuḥfat al-Aṭfāl')],
    fq:[O('مَتْنِ أَبِي شُجَاعٍ','Matn Abī Shujāʿ'),O('مُخْتَصَرِ القُدُورِيِّ','Mukhtaṣar al-Qudūrī'),O('عُمْدَةِ الفِقْهِ','ʿUmdat al-Fiqh')],
    hd:[O('الأَرْبَعِينَ النَّوَوِيَّةِ','al-Arbaʿīn al-Nawawiyyah'),O('رِيَاضِ الصَّالِحِينَ','Riyāḍ al-Ṣāliḥīn'),O('عُمْدَةِ الأَحْكَامِ','ʿUmdat al-Aḥkām')],
    aq:[O('الأُصُولِ الثَّلَاثَةِ','al-Uṣūl al-Thalāthah'),O('العَقِيدَةِ الطَّحَاوِيَّةِ','al-ʿAqīdah al-Ṭaḥāwiyyah')]};
  const ALLB = Object.values(BOOKS).flat();
  const WHERE = [O('فِي المَسْجِدِ','at the mosque',{k:'m'}),O('فِي مَعْهَدٍ إِسْلَامِيٍّ','at an Islamic institute',{k:'i'}),O('عَلَى الإِنْتَرْنِت','online',{k:'o'})];
  const SINCE = [O('ثَلَاثَةِ أَشْهُرٍ','three months'),O('سِتَّةِ أَشْهُرٍ','six months'),O('سَنَةٍ','a year'),O('سَنَتَيْنِ','two years')];
  const sb = R(SUBJ), wh = R(WHERE), since = R(SINCE);
  d.s(`اسْمِي ${P.name.ar}، وَأَنَا ${g('طَالِبُ','طَالِبَةُ')} عِلْمٍ. أَدْرُسُ ${sb.ar} ${wh.ar}، وَبَدَأْتُ قَبْلَ ${since.ar}.`,
      `My name is ${N}, and I am a student of knowledge. I study ${sb.en} ${wh.en}, and I started ${since.en} ago.`,
      [['طَالِبُ عِلْمٍ','student of knowledge'],['أَدْرُسُ','I study'],['بَدَأْتُ','I started'],['قَبْلَ','before, ago'],['التَّجْوِيدُ','rules of Qur’an recitation'],['الفِقْهُ','Islamic law'],['العَقِيدَةُ','creed'],['مَعْهَدٌ','institute'],['أَشْهُرٌ','months']].filter(v=>['طَالِبُ عِلْمٍ','أَدْرُسُ','بَدَأْتُ','قَبْلَ'].includes(v[0])||(sb.ar+wh.ar+since.ar).includes(v[0].replace(/^ال/,'').slice(0,3))));
  d.fact(`What does ${N} study?`, sb, SUBJ, v=>`${N} studies ${v}.`);
  d.fact(`Where does ${N} study?`, wh, WHERE.concat([O('','at university'),O('','at a friend’s house')]), v=>`${N} studies ${v}.`);
  d.fact(`When did ${N} start?`, O(since.ar, since.en+' ago'), SINCE.map(s=>O(s.ar,s.en+' ago')), v=>`${N} started studying ${v}.`);

  const WHEN = [O('كُلَّ يَوْمِ سَبْتٍ','every Saturday'),O('مَرَّتَيْنِ فِي الأُسْبُوعِ','twice a week'),O('كُلَّ يَوْمٍ بَعْدَ المَغْرِبِ','every day after Maghrib'),O('يَوْمَ الأَحَدِ صَبَاحًا','on Sunday mornings')];
  const LEN = [O('سَاعَةً وَاحِدَةً','one hour'),O('سَاعَتَيْنِ','two hours'),O('سَاعَةً وَنِصْفًا','an hour and a half')];
  const wn = R(WHEN), ln = R(LEN);
  d.s(`الدَّرْسُ ${wn.ar}، وَيَسْتَمِرُّ ${ln.ar}.`, `The lesson is ${wn.en}, and it lasts ${ln.en}.`, [['يَسْتَمِرُّ','it lasts'],['مَرَّتَيْنِ','twice'],['صَبَاحًا','in the morning']].filter(v=>v[0]==='يَسْتَمِرُّ'||wn.ar.includes(v[0])));
  d.fact(`When is the lesson?`, wn, WHEN, v=>`The lesson is ${v}.`);
  d.fact(`How long does the lesson last?`, ln, LEN.concat([O('','three hours'),O('','half an hour')]), v=>`The lesson lasts ${v}.`);

  const WHY = [O('لِأَنِّي أُرِيدُ أَنْ أَفْهَمَ القُرْآنَ','because '+he+' wants to understand the Qur’an',{e1:'because I want to understand the Qur’an'}),
    O('لِأَنِّي أُرِيدُ أَنْ أَقْرَأَ كُتُبَ العُلَمَاءِ','because '+he+' wants to read the books of the scholars',{e1:'because I want to read the books of the scholars'}),
    O('لِأَنِّي أُرِيدُ أَنْ أَعْرِفَ أَحْكَامَ دِينِي','because '+he+' wants to know the rulings of '+his+' religion',{e1:'because I want to know the rulings of my religion'}),
    O('لِأَنَّ أَبِي نَصَحَنِي بِذَلِكَ','because '+his+' father advised '+(g('him','her')),{e1:'because my father advised me to'})];
  const why = R(WHY);
  d.s(`أَطْلُبُ العِلْمَ ${why.ar}.`, `I seek knowledge ${why.e1}.`, [['أَطْلُبُ','I seek'],['أَفْهَمَ','(to) understand'],['العُلَمَاءُ','the scholars'],['أَحْكَامٌ','rulings'],['نَصَحَنِي','he advised me']].filter(v=>v[0]==='أَطْلُبُ'||why.ar.includes(v[0].replace(/^ال/,'').slice(0,4))));
  d.fact(`Why does ${N} seek knowledge?`, why, WHY.concat([O('','because '+his+' friends do')]), null, {why:1});

  // teacher
  const tm = Math.random()<.55;
  let tn; do tn = R(NAMES[tm?'m':'f']); while(tn.en===N);
  const FROM = [O('مِنْ مِصْرَ','Egypt'),O('مِنَ السُّودَانِ','Sudan'),O('مِنْ سُورِيَا','Syria'),O('مِنَ المَغْرِبِ','Morocco'),O('مِنَ اليَمَنِ','Yemen')];
  const TA = tm ? [O('صَبُورٌ','patient'),O('لَطِيفٌ','kind'),O('حَازِمٌ','strict'),O('هَادِئٌ','calm')] : [O('صَبُورَةٌ','patient'),O('لَطِيفَةٌ','kind'),O('حَازِمَةٌ','strict'),O('هَادِئَةٌ','calm')];
  const STARTS = [O('بِسُؤَالٍ عَنِ الدَّرْسِ المَاضِي','with a question about the last lesson'),O('بِقِصَّةٍ قَصِيرَةٍ','with a short story'),O('بِالدُّعَاءِ','with a duʿāʾ')];
  const fr = R(FROM), ta = R(TA), stt = R(STARTS);
  const T = tm?`الشَّيْخُ ${tn.ar}`:`الأُسْتَاذَةُ ${tn.ar}`, TE = tm?`Shaykh ${tn.en}`:`Ustādhah ${tn.en}`;
  d.para();
  d.s(tm ? `مُعَلِّمِي هُوَ ${T}، وَهُوَ ${fr.ar}. هُوَ ${ta.ar} جِدًّا، وَيَبْدَأُ كُلَّ دَرْسٍ ${stt.ar}.`
         : `مُعَلِّمَتِي هِيَ ${T}، وَهِيَ ${fr.ar}. هِيَ ${ta.ar} جِدًّا، وَتَبْدَأُ كُلَّ دَرْسٍ ${stt.ar}.`,
      `My teacher is ${TE}, and ${tm?'he':'she'} is from ${fr.en}. ${tm?'He':'She'} is very ${ta.en}, and ${tm?'he':'she'} starts every lesson ${stt.en}.`,
      [[tm?'مُعَلِّمِي':'مُعَلِّمَتِي','my teacher'],['حَازِمٌ','strict'],['هَادِئٌ','calm'],['صَبُورٌ','patient'],['المَاضِي','last, previous'],['قِصَّةٌ','story'],['الدُّعَاءُ','supplication']].filter(v=>v[0].startsWith('مُعَلِّمِ')||(ta.ar+stt.ar).includes(v[0].replace(/^ال/,'').slice(0,3))));
  d.fact(`Where is ${N}'s teacher from?`, fr, FROM, v=>`${N}'s teacher is from ${v}.`);
  d.fact(`What is ${N}'s teacher like?`, ta, TA, v=>`${N}'s teacher is ${v}.`);
  d.fact(`How does the teacher start every lesson?`, stt, STARTS.concat([O('','with a test')]), v=>`The teacher starts every lesson ${v}.`);
  const NUM = [O('خَمْسَةُ طُلَّابٍ','five students'),O('عَشَرَةُ طُلَّابٍ','ten students'),O('عِشْرُونَ طَالِبًا','twenty students')], nu = R(NUM);
  d.s(`فِي الفَصْلِ ${nu.ar}${L==='h'?`، وَكُلُّهُمْ ${nu.en==='five students'?'أَصْدِقَائِي':'مِنْ بُلْدَانٍ مُخْتَلِفَةٍ'}`:''}.`,
      `There are ${nu.en} in the class${L==='h'?(nu.en==='five students'?', and they are all my friends':', and they are all from different countries'):''}.`, [['الفَصْلُ','the class'],['بُلْدَانٌ','countries'],['مُخْتَلِفَةٌ','different']].filter(v=>v[0]==='الفَصْلُ'||(L==='h'&&nu.en!=='five students')));
  d.fact(`How many students are in the class?`, nu, NUM.concat([O('','fifty students')]), v=>`There are ${v} in the class.`);

  // the book
  const bk = R(BOOKS[sb.k]);
  const PROG = [O('رُبُعَهُ','a quarter of it'),O('نِصْفَهُ','half of it'),O('أَكْثَرَ مِنْ نِصْفِهِ','more than half of it')], pg = R(PROG);
  d.para();
  d.s(`نَقْرَأُ الآنَ كِتَابَ «${bk.ar.replace(/ِ$/,'ِ')}»، وَقَدْ قَرَأْنَا ${pg.ar}.`, `We are now reading the book “${bk.en}”, and we have read ${pg.en}.`, [['نَقْرَأُ','we read'],['رُبُعٌ','a quarter'],['نِصْفٌ','half']].filter(v=>v[0]==='نَقْرَأُ'||pg.ar.includes(v[0].slice(0,3))));
  d.fact(`Which book are they reading?`, bk, ALLB, v=>`They are reading ${v}.`, {noAr:1});
  d.fact(`How much of the book have they read?`, pg, PROG.concat([O('','all of it')]), v=>`They have read ${v}.`);

  const REV = [O('أُرَاجِعُ مَا كَتَبْتُ فِي دَفْتَرِي','reviews what '+he+' wrote in '+his+' notebook',{e1:'I review what I wrote in my notebook'}),
    O('أَحْفَظُ الكَلِمَاتِ الجَدِيدَةَ بِالبِطَاقَاتِ','memorises the new words with flashcards',{e1:'I memorise the new words with flashcards'}),
    O(`أُرَاجِعُ الدَّرْسَ مَعَ ${g('صَدِيقِي','صَدِيقَتِي')}`,'reviews the lesson with a friend',{e1:'I review the lesson with my friend'}),
    O('أَسْتَمِعُ إِلَى تَسْجِيلِ الدَّرْسِ','listens to the recording of the lesson',{e1:'I listen to the recording of the lesson'})];
  const HARD = [O('حِفْظُ المُتُونِ','memorising texts'),O('قَوَاعِدُ النَّحْوِ','the rules of grammar'),O('إِيجَادُ الوَقْتِ','finding the time'),O('فَهْمُ الكَلِمَاتِ القَدِيمَةِ','understanding old words')];
  const rv = R(REV), hd = R(HARD);
  d.s(`بَعْدَ الدَّرْسِ ${rv.ar}. وَأَصْعَبُ شَيْءٍ عِنْدِي ${hd.ar}${hd.en==='finding the time'?`، لِأَنِّي أَدْرُسُ فِي ${R(['المَدْرَسَةِ','الجَامِعَةِ'])} أَيْضًا`:''}.`,
      `After the lesson ${rv.e1}. The hardest thing for me is ${hd.en}${hd.en==='finding the time'?', because I study at school or university too':''}.`,
      [['أُرَاجِعُ','I review'],['دَفْتَرٌ','notebook'],['أَحْفَظُ','I memorise'],['البِطَاقَاتُ','flashcards'],['أَسْتَمِعُ إِلَى','I listen to'],['تَسْجِيلٌ','recording'],['أَصْعَبُ','hardest'],['المُتُونُ','texts (for memorising)'],['قَوَاعِدُ','rules'],['إِيجَادُ','finding'],['فَهْمٌ','understanding']].filter(v=>(rv.ar+' أَصْعَبُ '+hd.ar).includes(v[0].replace(/^ال/,'').slice(0,4))));
  if(hd.en==='finding the time'){ const p=d.paras[d.paras.length-1], s=p[p.length-1]; s.en=s.en.replace('at school or university', s.ar.includes('الجَامِعَةِ')?'at university':'at school'); }
  d.fact(`What does ${N} do after the lesson?`, rv, REV.concat([O('','goes straight to sleep')]), v=>`After the lesson ${N} ${v}.`, {noAr:1});
  d.fact(`What is the hardest thing for ${N}?`, hd, HARD, null, {why:1});

  if(L==='h' || Math.random()<.5){
    const SAY = [O('العِلْمُ بِلَا عَمَلٍ كَالشَّجَرَةِ بِلَا ثَمَرٍ','knowledge without action is like a tree without fruit'),
      O('قَلِيلٌ دَائِمٌ خَيْرٌ مِنْ كَثِيرٍ مُنْقَطِعٍ','a little that lasts is better than a lot that stops'),
      O('اسْأَلْ عَمَّا لَا تَعْرِفُ، فَالسُّؤَالُ نِصْفُ العِلْمِ','ask about what you don’t know, for asking is half of knowledge')];
    const sy = R(SAY);
    d.s(`${tm?'يَقُولُ':'تَقُولُ'} ${T} دَائِمًا: «${sy.ar}».`, `${TE} always says: “${cap(sy.en)}.”`, [['دَائِمًا','always'],...({'knowledge without action is like a tree without fruit':[['عَمَلٌ','action'],['ثَمَرٌ','fruit']],'a little that lasts is better than a lot that stops':[['دَائِمٌ','lasting'],['مُنْقَطِعٌ','stopping, cut off']]}[sy.en]||[['اسْأَلْ','ask!'],['السُّؤَالُ','asking, the question']])]);
    d.fact(`What does the teacher always say?`, sy, SAY.concat([O('','sleep early and wake early')]), null, {why:1, noAr:1});
  }
  const FUT = [O('أُسَافِرَ إِلَى المَدِينَةِ لِأَدْرُسَ هُنَاكَ','travel to Madinah to study there'),O('أُعَلِّمَ الأَطْفَالَ فِي المَسْجِدِ','teach children at the mosque'),
    O('أُكْمِلَ حِفْظَ القُرْآنِ','finish memorising the Qur’an'),O('أَقْرَأَ تَفْسِيرَ القُرْآنِ بِالعَرَبِيَّةِ','read tafsīr of the Qur’an in Arabic')];
  const fu = R(FUT);
  d.para();
  d.s(`فِي المُسْتَقْبَلِ أُرِيدُ أَنْ ${fu.ar}، إِنْ شَاءَ اللّٰهُ.`, `In the future I want to ${fu.en}, in shāʾ Allāh.`, [['المُسْتَقْبَلُ','the future'],['أُسَافِرَ','(to) travel'],['أُعَلِّمَ','(to) teach'],['أُكْمِلَ','(to) complete'],['تَفْسِيرٌ','tafsīr, explanation']].filter(v=>v[0]==='المُسْتَقْبَلُ'||fu.ar.includes(v[0].slice(0,4))));
  d.fact(`What does ${N} want to do in the future?`, fu, FUT.concat([O('','open a bookshop')]), v=>`In the future ${N} wants to ${v}.`, {noAr:1});
  d.nm = [`${N} pays for the lessons.`,`${N}'s brother goes to the same lessons.`,`${N} has an exam next month.`,`The teacher has written a book.`,`${N} is the youngest in the class.`];
  return d;
}

// helper: a fact whose wrong answers are English-only
const FX = (d,q,ar,en,wrongs,st,x) => d.fact(q, O(ar,en), [O(ar,en),...wrongs.map(w=>O('',w))], st||null, x||{});

// ---------------------------------------------------------------- The Qur'an (present)
function myQuran(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('أَنَا وَالقُرْآنُ', `${N} and the Qur’an`), O('رِحْلَتِي مَعَ الحِفْظِ', `${N}'s memorisation journey`)]);
  const WHERE = [O('فِي حَلْقَةٍ بِالمَسْجِدِ','in a circle at the mosque',{k:'m'}),O('مَعَ مُعَلِّمٍ عَلَى الإِنْتَرْنِت','with a teacher online',{k:'o'}),O('فِي البَيْتِ مَعَ أُمِّي',`at home with ${his} mother`,{k:'h',e1:'at home with my mother'})];
  const AMT = [O('جُزْءَ عَمَّ','Juzʾ ʿAmma'),O('ثَلَاثَةَ أَجْزَاءٍ','three juzʾ'),O('خَمْسَةَ أَجْزَاءٍ','five juzʾ'),O('عَشَرَةَ أَجْزَاءٍ','ten juzʾ')];
  const wh = R(WHERE), am = R(AMT);
  d.s(`اسْمِي ${P.name.ar}. أَحْفَظُ القُرْآنَ ${wh.ar}، وَقَدْ حَفِظْتُ ${am.ar} حَتَّى الآنَ، وَالحَمْدُ لِلّٰهِ.`,
      `My name is ${N}. I memorise the Qur’an ${wh.e1||wh.en}, and I have memorised ${am.en} so far, praise be to Allah.`,
      [['أَحْفَظُ','I memorise'],['حَلْقَةٌ','circle (study group)'],['حَفِظْتُ','I memorised'],['جُزْءٌ','a juzʾ (one thirtieth of the Qur’an)'],['أَجْزَاءٌ','parts, juzʾ (plural)'],['حَتَّى الآنَ','so far']].filter(v=>!v[0].startsWith('حَلْقَ')||wh.k==='m').filter(v=>!v[0].startsWith('أَجْزَ')||am.ar.includes('أَجْزَ')));
  d.fact(`Where does ${N} memorise the Qur’an?`, wh, WHERE.concat([O('','at school')]), v=>`${N} memorises the Qur’an ${v}.`, {noAr:1});
  d.fact(`How much has ${N} memorised so far?`, am, AMT.concat([O('','the whole Qur’an')]), v=>`${N} has memorised ${v}.`);
  const SUR = [O('سُورَةَ الكَهْفِ','Sūrat al-Kahf'),O('سُورَةَ يس','Sūrat Yā Sīn'),O('سُورَةَ المُلْكِ','Sūrat al-Mulk'),O('سُورَةَ البَقَرَةِ','Sūrat al-Baqarah'),O('سُورَةَ مَرْيَمَ','Sūrat Maryam')];
  const DAILY = [O('خَمْسَ آيَاتٍ','five āyāt'),O('صَفْحَةً وَاحِدَةً','one page'),O('نِصْفَ صَفْحَةٍ','half a page')];
  const TIME = [O('الفَجْرِ','Fajr'),O('العَصْرِ','ʿAṣr'),O('العِشَاءِ','ʿIshāʾ')];
  const su = R(SUR), dl = R(DAILY), tm = R(TIME);
  d.s(`أَحْفَظُ الآنَ ${su.ar}. كُلَّ يَوْمٍ أَحْفَظُ ${dl.ar} بَعْدَ صَلَاةِ ${tm.ar}.`, `I am now memorising ${su.en}. Every day I memorise ${dl.en} after ${tm.en} prayer.`, [['آيَاتٌ','verses, āyāt'],['صَفْحَةٌ','page'],['نِصْفٌ','half']].filter(v=>dl.ar.includes(v[0].slice(0,3))));
  d.fact(`Which sūrah is ${N} memorising now?`, su, SUR, v=>`${N} is now memorising ${v}.`);
  d.fact(`How much does ${N} memorise each day?`, dl, DAILY.concat([O('','two pages')]), v=>`${N} memorises ${v} every day.`);
  d.fact(`When does ${N} memorise each day?`, O(tm.ar,`after ${tm.en}`), TIME.map(t=>O(t.ar,`after ${t.en}`)).concat([O('','after Ẓuhr')]), v=>`${N} memorises ${v}.`, {noAr:1});
  const REV = [O('أُرَاجِعُ مَا حَفِظْتُ فِي صَلَاتِي','reviews what '+he+' has memorised in '+his+' prayers',{e1:'I review what I have memorised in my prayers'}),
    O('أُرَاجِعُ مَعَ أَبِي كُلَّ لَيْلَةٍ','reviews with '+his+' father every night',{e1:'I review with my father every night'}),
    O('أُرَاجِعُ بِالاسْتِمَاعِ إِلَى قَارِئٍ مَشْهُورٍ','reviews by listening to a famous reciter',{e1:'I review by listening to a famous reciter'})];
  const rv = R(REV);
  d.s(`وَحَتَّى لَا أَنْسَى، ${rv.ar}.`, `And so that I don’t forget, ${rv.e1}.`, [['حَتَّى لَا أَنْسَى','so that I don’t forget'],['أُرَاجِعُ','I review'],['الاسْتِمَاعُ','listening'],['قَارِئٌ','reciter']].filter(v=>!['الاسْتِمَاعُ','قَارِئٌ'].includes(v[0])||rv.ar.includes('قَارِئٍ')));
  d.fact(`How does ${N} review so as not to forget?`, rv, REV.concat([O('','writes it out by hand')]), v=>`${N} ${v}.`, {noAr:1});
  // teacher
  const T = wh.k==='h' ? {ar:'أُمِّي',en:`${N}'s mother`,f:true} : (g('m','f')==='m'||Math.random()<.4) ? {ar:'الشَّيْخُ',en:'the shaykh',f:false} : {ar:'المُعَلِّمَةُ',en:'the teacher',f:true};
  if(wh.k==='o' && T.f) { const s=d.paras[0][0]; s.ar=s.ar.replace('مَعَ مُعَلِّمٍ','مَعَ مُعَلِّمَةٍ'); }
  const strict = L==='h' || Math.random()<.5;
  d.para();
  d.s(`إِذَا أَخْطَأْتُ، ${T.f?'تُصَحِّحُ':'يُصَحِّحُ'} لِي ${T.ar} بِلُطْفٍ.${strict?` وَ${T.f?'لَا تَسْمَحُ':'لَا يَسْمَحُ'} لِي بِالانْتِقَالِ إِلَى صَفْحَةٍ جَدِيدَةٍ حَتَّى أَحْفَظَ القَدِيمَةَ جَيِّدًا.`:''}`,
      `If I make a mistake, ${T.en.replace(/^the/,'the')} corrects me gently.${strict?` And ${T.f?'she':'he'} doesn’t let me move on to a new page until I have memorised the old one well.`:''}`,
      [['أَخْطَأْتُ','I made a mistake'],['يُصَحِّحُ','he corrects'],['بِلُطْفٍ','gently'],['الانْتِقَالُ','moving on'],['جَيِّدًا','well']].filter(v=>strict||!['الانْتِقَالُ','جَيِّدًا'].includes(v[0])));
  d.fact(`How does ${N}'s teacher correct mistakes?`, O('بِلُطْفٍ','gently'), [O('بِلُطْفٍ','gently'),O('','angrily'),O('','by writing them down'),O('','at the end of the month')], null, {why:1});
  if(strict) d.fact(null,null,null,null,{tf:[`${N} must memorise the old page well before starting a new one.`,`${N} can start a new page whenever ${he} likes.`]});
  const FAV = [
    [O('يُوسُفَ','Yūsuf'),O('لِأَنَّ قِصَّتَهَا جَمِيلَةٌ','because its story is beautiful')],
    [O('الرَّحْمٰنِ','al-Raḥmān'),O('لِأَنِّي أُحِبُّ الآيَةَ الَّتِي تَتَكَرَّرُ فِيهَا','because '+he+' loves the āyah that repeats in it',{e1:'because I love the āyah that repeats in it'})],
    [O('الكَهْفِ','al-Kahf'),O('لِأَنَّنَا نَقْرَؤُهَا كُلَّ يَوْمِ جُمُعَةٍ','because they read it every Friday',{e1:'because we read it every Friday'})],
    [O('الإِخْلَاصِ','al-Ikhlāṣ'),O('لِأَنَّهَا تَعْدِلُ ثُلُثَ القُرْآنِ','because it equals a third of the Qur’an')]];
  const fv = R(FAV);
  d.s(`سُورَتِي المُفَضَّلَةُ هِيَ سُورَةُ ${fv[0].ar.replace(/َ$/,'ُ')}، ${fv[1].ar}.`, `My favourite sūrah is Sūrat ${fv[0].en}, ${fv[1].e1||fv[1].en}.`,
      [['المُفَضَّلَةُ','favourite'],['قِصَّةٌ','story'],['تَتَكَرَّرُ','it repeats'],['نَقْرَؤُهَا','we read it'],['تَعْدِلُ','it equals'],['ثُلُثٌ','a third']].filter(v=>v[0]==='المُفَضَّلَةُ'||fv[1].ar.includes(v[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(`What is ${N}'s favourite sūrah?`, O('',`Sūrat ${fv[0].en}`), FAV.map(f=>O('',`Sūrat ${f[0].en}`)), v=>`${N}'s favourite sūrah is ${v}.`);
  d.fact(`Why is it ${N}'s favourite?`, fv[1], FAV.map(f=>f[1]), null, {why:1, noAr:1});
  const HARD = [O('الآيَاتُ المُتَشَابِهَةُ','similar-sounding āyāt'),O('حِفْظُ السُّوَرِ الطَّوِيلَةِ','memorising long sūrahs'),O('المُرَاجَعَةُ كُلَّ يَوْمٍ','revising every day')];
  const GOAL = [O('أُكْمِلَ حِفْظَ القُرْآنِ كُلِّهِ','finish memorising the whole Qur’an'),O('أَفْهَمَ مَعَانِيَ مَا أَحْفَظُ','understand the meanings of what '+he+' memorises',{e1:'understand the meanings of what I memorise'}),O('أُعَلِّمَ القُرْآنَ لِلْأَطْفَالِ','teach the Qur’an to children')];
  const hd = R(HARD), gl = R(GOAL);
  d.para();
  d.s(`أَصْعَبُ شَيْءٍ فِي الحِفْظِ عِنْدِي ${hd.ar}. وَلَكِنِّي أُرِيدُ أَنْ ${gl.ar}، إِنْ شَاءَ اللّٰهُ.`, `The hardest thing about memorising for me is ${hd.en}. But I want to ${gl.e1||gl.en}, in shāʾ Allāh.`,
      [['أَصْعَبُ','hardest'],['المُتَشَابِهَةُ','similar'],['الطَّوِيلَةُ','long'],['المُرَاجَعَةُ','revision'],['أُكْمِلَ','(to) complete'],['مَعَانِي','meanings'],['أُعَلِّمَ','(to) teach']].filter(v=>v[0]==='أَصْعَبُ'||(hd.ar+gl.ar).includes(v[0].replace(/^ال/,'').replace(/ُ$/,'').slice(0,4))));
  d.fact(`What does ${N} find hardest?`, hd, HARD.concat([O('','waking up for Fajr')]), null, {why:1});
  d.fact(`What is ${N}'s goal?`, gl, GOAL.concat([O('','win a recitation competition')]), v=>`${N} wants to ${v}.`, {noAr:1});
  if(Math.random()<(L==='h'?.7:.4)){
    const QH = [[`خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ`,`the best of you is the one who learns the Qur’an and teaches it`,[['خَيْرُكُمْ','the best of you']]],
      [`اقْرَءُوا القُرْآنَ، فَإِنَّهُ يَأْتِي يَوْمَ القِيَامَةِ شَفِيعًا لِأَصْحَابِهِ`,`read the Qur’an, for it will come on the Day of Resurrection as an intercessor for its companions`,[['اقْرَءُوا','read! (plural)'],['شَفِيعًا','intercessor'],['يَوْمُ القِيَامَةِ','the Day of Resurrection']]],
      [`مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللّٰهِ فَلَهُ بِهِ حَسَنَةٌ`,`whoever reads a letter of the Book of Allah gets a good deed for it`,[['حَرْفٌ','letter'],['حَسَنَةٌ','good deed']]]];
    const qh = R(QH);
    d.s(`وَأَتَذَكَّرُ دَائِمًا قَوْلَ النَّبِيِّ ﷺ: «${qh[0]}».`, `And I always remember the saying of the Prophet ﷺ: “${cap(qh[1])}.”`, [['أَتَذَكَّرُ','I remember'],...qh[2]]);
    d.fact(`What ḥadīth does ${N} remember?`, O('',qh[1]), QH.map(x=>O('',x[1])).concat([O('','deeds are by intentions')]), null, {why:1});
  }
  d.nm = [`${N} wants to become an imam.`,`${N} has won a competition.`,`${N}'s sister also memorises the Qur’an.`,`${N} uses a muṣḥaf with colours for tajwīd.`];
  return d;
}

// ---------------------------------------------------------------- Nature & animals (past trip)
function myNature(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('يَوْمٌ فِي الطَّبِيعَةِ', `${N}'s day in nature`), O('رِحْلَتُنَا', `${N}'s trip`)]);
  const PLACES = [
    {p:O('الرِّيفِ','the countryside'), an:[O('أَبْقَارًا','cows'),O('أَغْنَامًا','sheep'),O('خُيُولًا','horses'),O('دَجَاجًا','chickens')]},
    {p:O('شَاطِئِ البَحْرِ','the beach'), an:[O('نَوَارِسَ','seagulls'),O('أَسْمَاكًا صَغِيرَةً','small fish'),O('سَرَطَانَ بَحْرٍ','a crab'),O('صَدَفًا جَمِيلًا','beautiful shells')]},
    {p:O('غَابَةٍ قَرِيبَةٍ','a nearby forest'), an:[O('سَنَاجِبَ','squirrels'),O('أَرَانِبَ','rabbits'),O('أَيِّلًا','a deer'),O('بُومَةً','an owl')]},
    {p:O('حَدِيقَةِ الحَيَوَانِ','the zoo'), an:[O('أَسَدًا','a lion'),O('زَرَافَةً','a giraffe'),O('فِيلًا','an elephant'),O('قُرُودًا','monkeys')]}];
  const WHO = [O('أُسْرَتِي','my family',{e3:`${his} family`}),O('أَصْدِقَائِي','my friends',{e3:`${his} friends`}),O('أَبِي وَأَخِي','my father and my brother',{e3:`${his} father and brother`})];
  const WHEN = [O('فِي نِهَايَةِ الأُسْبُوعِ المَاضِي','last weekend'),O('فِي العُطْلَةِ','in the holidays'),O('يَوْمَ السَّبْتِ','on Saturday')];
  const HOW = [O('بِالسَّيَّارَةِ','by car'),O('بِالقِطَارِ','by train'),O('بِالحَافِلَةِ','by bus')];
  const pl = R(PLACES), who = R(WHO), wn = R(WHEN), how = R(HOW);
  const LEN = [O('سَاعَةً','an hour'),O('سَاعَتَيْنِ','two hours'),O('ثَلَاثَ سَاعَاتٍ','three hours')], ln = R(LEN);
  d.s(`${wn.ar} ذَهَبْتُ مَعَ ${who.ar} إِلَى ${pl.p.ar}. سَافَرْنَا ${how.ar}، وَاسْتَغْرَقَتِ الرِّحْلَةُ ${ln.ar}.`, `${cap(wn.en)} I went with ${who.en} to ${pl.p.en}. We travelled ${how.en}, and the journey took ${ln.en}.`,
      [['الرِّيفُ','the countryside'],['شَاطِئُ البَحْرِ','the beach'],['غَابَةٌ','forest'],['حَدِيقَةُ الحَيَوَانِ','the zoo'],['سَافَرْنَا','we travelled'],['اسْتَغْرَقَتْ','it took (time)'],['العُطْلَةُ','the holiday']].filter(v=>['سَافَرْنَا','اسْتَغْرَقَتْ'].includes(v[0])||(pl.p.ar+wn.ar).includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`Where did ${N} go?`, pl.p, PLACES.map(x=>x.p), v=>`${N} went to ${v}.`);
  d.fact(`Who did ${N} go with?`, O(who.ar,who.e3), WHO.map(w=>O(w.ar,w.e3)), v=>`${N} went with ${v}.`, {noAr:1});
  d.fact(`How did they travel?`, how, HOW.concat([O('','on foot')]), v=>`They travelled ${v}.`);
  d.fact(`How long did the journey take?`, ln, LEN.concat([O('','half an hour')]), v=>`The journey took ${v}.`);
  const WEA = [O('مُشْمِسًا وَدَافِئًا','sunny and warm'),O('بَارِدًا وَلَكِنْ جَمِيلًا','cold but beautiful'),O('غَائِمًا','cloudy')], we = R(WEA);
  const rain = L==='h' ? Math.random()<.6 : Math.random()<.3;
  d.para();
  d.s(`كَانَ الجَوُّ ${we.ar}.${rain?' وَبَعْدَ الظُّهْرِ نَزَلَ المَطَرُ فَجْأَةً، فَرَكَضْنَا وَاخْتَبَأْنَا تَحْتَ شَجَرَةٍ كَبِيرَةٍ.':''}`, `The weather was ${we.en}.${rain?' In the afternoon it suddenly rained, so we ran and hid under a big tree.':''}`,
      [['الجَوُّ','the weather'],['مُشْمِسٌ','sunny'],['دَافِئٌ','warm'],['غَائِمٌ','cloudy'],['فَجْأَةً','suddenly'],['اخْتَبَأْنَا','we hid'],['شَجَرَةٌ','tree']].filter(v=>v[0]==='الجَوُّ'||(we.ar+(rain?' فَجْأَةً اخْتَبَأْنَا شَجَرَةٍ':'')).includes(v[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(`What was the weather like?`, we, WEA.concat([O('','very hot'),O('','snowy')]), v=>`The weather was ${v}.`);
  if(rain) d.fact(`What did they do when it rained?`, O('اخْتَبَأْنَا تَحْتَ شَجَرَةٍ كَبِيرَةٍ','hid under a big tree'), [O('','hid under a big tree'),O('','went home'),O('','sat in the car'),O('','went into a café')], null, {why:1});
  else d.nm.push(`It rained in the afternoon.`);
  const [a1,a2,a3] = pickN(pl.an,3);
  d.s(`رَأَيْنَا هُنَاكَ ${a1.ar} وَ${a2.ar}، وَلَكِنَّنَا لَمْ نَرَ ${a3.ar}.`, `There we saw ${a1.en} and ${a2.en}, but we didn’t see ${a3.en}.`,
      [['رَأَيْنَا','we saw'],['لَمْ نَرَ','we did not see'],...pl.an.filter(a=>[a1,a2,a3].includes(a)).map(a=>[a.ar.replace(/ًا$/,'ٌ').replace(/ًا /,'ٌ ').replace(/ةً$/,'ةٌ').replace(/ةً /,'ةٌ '),a.en.replace(/^an? /,'')])]);
  d.fact(null,null,null,null,{tf:[`They saw ${a1.en}.`, `They saw ${a3.en}.`]});
  d.fact(`Which of these did they NOT see?`, a3, pl.an, null, {why:1, noAr:1});
  const ACT = [O('مَشَيْنَا مَسَافَةً طَوِيلَةً','walked a long way',{e1:'We walked a long way'}),O('أَكَلْنَا الغَدَاءَ عَلَى العُشْبِ','ate lunch on the grass',{e1:'We ate lunch on the grass'}),O('الْتَقَطْتُ صُوَرًا كَثِيرَةً',`${N} took lots of photos`,{e1:'I took lots of photos',x:1})];
  const ac = R(ACT);
  d.s(`${ac.ar.replace(/^(.)/,'$1')}.`, `${ac.e1}.`, [['مَسَافَةٌ','distance'],['العُشْبُ','the grass'],['الْتَقَطْتُ','I took (a photo)'],['صُوَرٌ','photos']].filter(v=>ac.ar.includes(v[0].replace(/^ال/,'').replace(/ٌ$/,'').slice(0,3))));
  d.fact(`What else did they do there?`, O(ac.ar, ac.x?`${N} took lots of photos`:`they ${ac.en}`), ACT.map(a=>O(a.ar, a.x?`${N} took lots of photos`:`they ${a.en}`)).concat([O('','they went swimming')]), null, {noAr:1});
  const LIKE = [O('الهُدُوءُ','the quiet'),O('الهَوَاءُ النَّقِيُّ','the fresh air'),O('صَوْتُ العَصَافِيرِ','the sound of the birds'),O('مَنْظَرُ الغُرُوبِ','the view of the sunset')], lk = R(LIKE);
  d.para();
  d.s(`أَكْثَرُ شَيْءٍ أَعْجَبَنِي ${lk.ar}. تَذَكَّرْتُ أَنَّ كُلَّ هَذَا مِنْ خَلْقِ اللّٰهِ، فَقُلْتُ: سُبْحَانَ اللّٰهِ!`, `What I liked most was ${lk.en}. I remembered that all of this is Allah’s creation, so I said: subḥān Allāh!`,
      [['أَعْجَبَنِي','I liked'],['الهُدُوءُ','quiet, calm'],['النَّقِيُّ','pure, fresh'],['العَصَافِيرُ','small birds'],['مَنْظَرٌ','view'],['الغُرُوبُ','sunset'],['خَلْقٌ','creation']].filter(v=>['أَعْجَبَنِي','خَلْقٌ'].includes(v[0])||lk.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`What did ${N} like most?`, lk, LIKE, v=>`What ${N} liked most was ${v}.`);
  if(Math.random()<(L==='h'?.75:.45)){
    const EVT = R([
      [`وَلَكِنْ أَحْزَنَنِي شَيْءٌ وَاحِدٌ: رَأَيْنَا نُفَايَاتٍ كَثِيرَةً عَلَى الأَرْضِ، فَجَمَعْنَاهَا وَوَضَعْنَاهَا فِي سَلَّةِ المُهْمَلَاتِ.`, `But one thing made me sad: we saw lots of litter on the ground, so we collected it and put it in the bin.`,
        [['أَحْزَنَنِي','it made me sad'],['نُفَايَاتٌ','litter, rubbish'],['جَمَعْنَاهَا','we collected it'],['سَلَّةُ المُهْمَلَاتِ','bin']], `What problem did they find?`, 'litter on the ground', [`They picked up the litter they found.`,`They left the litter where it was.`]],
      [`وَفِي الطَّرِيقِ وَجَدْنَا طَائِرًا صَغِيرًا سَقَطَ مِنْ عُشِّهِ، فَأَرْجَعَهُ أَبِي إِلَى العُشِّ بِلُطْفٍ.`, `On the way we found a little bird that had fallen from its nest, so my father gently put it back in the nest.`,
        [['طَائِرٌ','bird'],['سَقَطَ','it fell'],['عُشٌّ','nest'],['أَرْجَعَ','he returned'],['بِلُطْفٍ','gently']], `What did they find on the way?`, 'a little bird that had fallen from its nest', [`They put a baby bird back in its nest.`,`They took a baby bird home with them.`]],
      [`وَفِي آخِرِ اليَوْمِ أَضَعْنَا الطَّرِيقَ سَاعَةً كَامِلَةً، ثُمَّ سَاعَدَنَا رَجُلٌ مِنْ أَهْلِ المِنْطَقَةِ.`, `At the end of the day we got lost for a whole hour, then a local man helped us.`,
        [['أَضَعْنَا الطَّرِيقَ','we lost our way'],['سَاعَدَنَا','he helped us'],['أَهْلُ المِنْطَقَةِ','local people']], `What happened at the end of the day?`, 'they got lost for an hour', [`A local man helped them find their way.`,`A police officer helped them find their way.`]]]);
    d.s(EVT[0], EVT[1], EVT[2]);
    d.fact(EVT[3], O('',EVT[4]), [O('',EVT[4]),O('','a hurt animal'),O('','the car broke down'),O('',N+' lost '+his+' phone')].filter((x,i,a)=>a.findIndex(y=>y.en===x.en)===i), null, {why:1});
    d.fact(null,null,null,null,{tf:EVT[5]});
  }
  const SEA = [O('فِي الرَّبِيعِ','in the spring'),O('فِي الصَّيْفِ','in the summer'),O('فِي الخَرِيفِ','in the autumn')], se = R(SEA);
  d.s(`نُرِيدُ أَنْ نَرْجِعَ ${se.ar}، إِنْ شَاءَ اللّٰهُ.`, `We want to go back ${se.en}, in shāʾ Allāh.`, [['نَرْجِعَ','(to) return'],['الرَّبِيعُ','spring'],['الصَّيْفُ','summer'],['الخَرِيفُ','autumn']].filter(v=>v[0]==='نَرْجِعَ'||se.ar.includes(v[0].slice(2,6))));
  d.fact(`When do they want to go back?`, se, SEA.concat([O('','in the winter')]), v=>`They want to go back ${v}.`);
  d.nm.push(`${N} was scared of the animals.`,`They stayed the night there.`,`${N}'s grandmother came too.`,`They bought ice cream.`);
  return d;
}

// ---------------------------------------------------------------- Manners & character
function myManners(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('دَرْسٌ فِي الأَخْلَاقِ', `A lesson in manners`), O('الأَخْلَاقُ الحَسَنَةُ', `Good character`)]);
  const WHO = [O('أُمِّي','my mother',{f:1,e3:`${his} mother`}),O('أَبِي','my father',{e3:`${his} father`}),O('جَدَّتِي','my grandmother',{f:1,e3:`${his} grandmother`})];
  const who = R(WHO), F = who.f;
  const HADITH = [O('إِنَّ مِنْ أَحَبِّكُمْ إِلَيَّ أَحْسَنَكُمْ أَخْلَاقًا','among the most beloved of you to me are those with the best character'),
    O('الكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ','a good word is charity'),O('تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ','your smile in your brother’s face is charity')];
  const hd = R(HADITH);
  d.s(`${who.ar} ${F?'تُعَلِّمُنِي':'يُعَلِّمُنِي'} دَائِمًا أَنَّ الأَخْلَاقَ الحَسَنَةَ مِنَ الدِّينِ، وَ${F?'تُذَكِّرُنِي':'يُذَكِّرُنِي'} بِقَوْلِ النَّبِيِّ ﷺ: «${hd.ar}».`,
      `${cap(who.en)} always teaches me that good character is part of the religion, and reminds me of the saying of the Prophet ﷺ: “${cap(hd.en)}.”`,
      [['الأَخْلَاقُ','manners, character'],['الحَسَنَةُ','good'],['يُذَكِّرُنِي','he reminds me'],['أَحَبُّ','most beloved'],['الطَّيِّبَةُ','good, kind'],['صَدَقَةٌ','charity'],['تَبَسُّمٌ','smiling']].filter(v=>['الأَخْلَاقُ','الحَسَنَةُ','يُذَكِّرُنِي'].includes(v[0])||hd.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`Who teaches ${N} about good manners?`, O(who.ar,who.e3), WHO.map(w=>O(w.ar,w.e3)).concat([O('','the imam')]), v=>`${cap(v)} teaches ${N} about good manners.`, {noAr:1});
  d.fact(`Which ḥadīth is mentioned?`, hd, HADITH.concat([O('','the strong one controls himself when angry')]), null, {why:1, noAr:1});
  const HOME = [O('أَغْسِلُ الصُّحُونَ بَعْدَ العَشَاءِ','washes the dishes after dinner',{e1:'I wash the dishes after dinner'}),O('أُرَتِّبُ غُرْفَتِي','tidies '+his+' room',{e1:'I tidy my room'}),O('أُسَاعِدُ أُمِّي فِي الطَّبْخِ','helps '+his+' mother with the cooking',{e1:'I help my mother with the cooking'}),O('أَشْتَرِي الخُبْزَ لِجِيرَانِنَا الكِبَارِ','buys bread for '+his+' elderly neighbours',{e1:'I buy bread for our elderly neighbours'})];
  const hm = R(HOME);
  d.s(`لِذَلِكَ أُحَاوِلُ أَنْ أُسَاعِدَ ${F?'هَا':'هُ'} فِي البَيْتِ: كُلَّ يَوْمٍ ${hm.ar}.`, `So I try to help ${F?'her':'him'} at home: every day ${hm.e1}.`,
      [['أُحَاوِلُ','I try'],['أُسَاعِدُ','I help'],['الصُّحُونُ','the dishes'],['أُرَتِّبُ','I tidy'],['الطَّبْخُ','cooking'],['جِيرَانٌ','neighbours']].filter(v=>['أُحَاوِلُ','أُسَاعِدُ'].includes(v[0])||hm.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  const sp=d.paras[0][d.paras[0].length-1]; sp.ar=sp.ar.replace('أُسَاعِدَ هَا','أُسَاعِدَهَا').replace('أُسَاعِدَ هُ','أُسَاعِدَهُ');
  d.fact(`What does ${N} do every day to help?`, O(hm.ar,hm.en), HOME.map(h=>O(h.ar,h.en)), v=>`${N} ${v} every day.`, {noAr:1});
  // a story
  const kind = R(['seat','wallet','sorry']);
  d.para();
  if(kind==='seat'){
    const old = Math.random()<.5, W = R([O('أَمْسِ','Yesterday'),O('الأُسْبُوعَ المَاضِيَ','Last week')]);
    d.s(`${W.ar} كُنْتُ فِي الحَافِلَةِ، فَرَأَيْتُ ${old?'رَجُلًا كَبِيرًا فِي السِّنِّ وَاقِفًا':'امْرَأَةً كَبِيرَةً فِي السِّنِّ وَاقِفَةً'}، لِأَنَّ الحَافِلَةَ كَانَتْ مُزْدَحِمَةً. فَقُمْتُ وَأَعْطَيْتُ${old?'هُ':'هَا'} مَقْعَدِي.`,
        `${W.en} I was on the bus, and I saw an old ${old?'man':'woman'} standing, because the bus was crowded. So I stood up and gave ${old?'him':'her'} my seat.`,
        [['الحَافِلَةُ','the bus'],['كَبِيرٌ فِي السِّنِّ','old, elderly'],['وَاقِفٌ','standing'],['مُزْدَحِمَةٌ','crowded'],['قُمْتُ','I stood up'],['مَقْعَدٌ','seat']]);
    d.s(`ابْتَسَمَ${old?'':'تِ'} ${old?'الرَّجُلُ':'المَرْأَةُ'} وَ${old?'دَعَا':'دَعَتْ'} لِي، فَشَعَرْتُ بِسَعَادَةٍ كَبِيرَةٍ.`, `The ${old?'man':'woman'} smiled and made duʿāʾ for me, and I felt very happy.`, [['ابْتَسَمَ','he smiled'],['دَعَا لِي','he made duʿāʾ for me'],['شَعَرْتُ','I felt'],['سَعَادَةٌ','happiness']]);
    d.fact(`Where was ${N}?`, O('فِي الحَافِلَةِ','on the bus'), [O('فِي الحَافِلَةِ','on the bus'),O('','on the train'),O('','in the mosque'),O('','in a shop')], v=>`${N} was ${v}.`);
    d.fact(`Why was the ${old?'man':'woman'} standing?`, O('','because the bus was crowded'), [O('','because the bus was crowded'),O('',`because ${old?'he':'she'} wanted to`),O('','because the seats were broken'),O('',`because ${old?'he':'she'} was getting off soon`)], null, {why:1});
    d.fact(`What did the ${old?'man':'woman'} do?`, O('','smiled and made duʿāʾ for '+N), [O('','smiled and made duʿāʾ for '+N),O('','refused the seat'),O('','gave '+N+' some money'),O('','said nothing')], null, {why:1});
  } else if(kind==='wallet'){
    const PL = [O('فِي الشَّارِعِ','in the street'),O('فِي المَسْجِدِ','in the mosque'),O('فِي الحَدِيقَةِ','in the park')], pl = R(PL);
    const AMT = [O('عِشْرُونَ جُنَيْهًا','twenty pounds'),O('خَمْسُونَ جُنَيْهًا','fifty pounds'),O('مِائَةُ جُنَيْهٍ','a hundred pounds')], am = R(AMT);
    d.s(`أَمْسِ وَجَدْتُ مِحْفَظَةً ${pl.ar}، وَكَانَ فِيهَا ${am.ar}. لَمْ آخُذْ مِنْهَا شَيْئًا، لِأَنَّهَا لَيْسَتْ لِي.`, `Yesterday I found a wallet ${pl.en}, and there was ${am.en} in it. I didn’t take anything from it, because it isn’t mine.`,
        [['وَجَدْتُ','I found'],['مِحْفَظَةٌ','wallet'],['جُنَيْهٌ','pound'],['لَمْ آخُذْ','I did not take']]);
    d.s(`كَانَتْ فِي المِحْفَظَةِ بِطَاقَةٌ فِيهَا رَقْمُ هَاتِفِ صَاحِبِهَا، فَاتَّصَلْتُ بِهِ وَأَعَدْتُهَا إِلَيْهِ. أَرَادَ أَنْ يُعْطِيَنِي مَالًا، وَلَكِنِّي رَفَضْتُ.`, `In the wallet there was a card with the owner’s phone number, so I called him and gave it back to him. He wanted to give me money, but I refused.`,
        [['بِطَاقَةٌ','card'],['رَقْمُ هَاتِفٍ','phone number'],['صَاحِبُهَا','its owner'],['اتَّصَلْتُ بِـ','I called'],['أَعَدْتُ','I returned'],['رَفَضْتُ','I refused']]);
    d.fact(`Where did ${N} find the wallet?`, pl, PL.concat([O('','on the bus')]), v=>`${N} found the wallet ${v}.`);
    d.fact(`How much money was in the wallet?`, am, AMT.concat([O('','ten pounds')]), v=>`There was ${v} in the wallet.`);
    d.fact(`How did ${N} find the owner?`, O('','there was a card with his phone number'), [O('','there was a card with his phone number'),O('',''+he+' asked the imam'),O('',''+he+' put a sign up'),O('',''+he+' went to the police')], null, {why:1});
    d.fact(null,null,null,null,{tf:[`${N} refused to take money from the owner.`,`${N} kept some of the money as a reward.`]});
  } else {
    const SIB = [O('أَخِي','my brother',{e3:`${his} brother`}),O('أُخْتِي','my sister',{e3:`${his} sister`,f:1})], sb = R(SIB);
    const ABT = [O('جِهَازِ التَّحَكُّمِ','the TV remote'),O('آخِرِ قِطْعَةٍ مِنَ الكَعْكِ','the last piece of cake'),O('الحَاسُوبِ','the computer')], ab = R(ABT);
    d.s(`الأُسْبُوعَ المَاضِيَ تَشَاجَرْتُ مَعَ ${sb.ar} عَلَى ${ab.ar}، وَرَفَعْتُ صَوْتِي عَلَيْ${sb.f?'هَا':'هِ'}.`, `Last week I argued with ${sb.en} over ${ab.en}, and I raised my voice at ${sb.f?'her':'him'}.`,
        [['تَشَاجَرْتُ','I argued, quarrelled'],['رَفَعْتُ صَوْتِي','I raised my voice'],['جِهَازُ التَّحَكُّمِ','remote control'],['قِطْعَةٌ','piece'],['الكَعْكُ','cake']].filter(v=>!['جِهَازُ التَّحَكُّمِ','قِطْعَةٌ','الكَعْكُ'].includes(v[0])||ab.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
    d.s(`بَعْدَ ذَلِكَ شَعَرْتُ بِالنَّدَمِ، فَذَهَبْتُ إِلَيْ${sb.f?'هَا':'هِ'} وَاعْتَذَرْتُ، وَأَعْطَيْتُ${sb.f?'هَا':'هُ'} هَدِيَّةً صَغِيرَةً. ${who.ar} ${F?'كَانَتْ':'كَانَ'} ${F?'سَعِيدَةً':'سَعِيدًا'} جِدًّا.`,
        `After that I felt regret, so I went to ${sb.f?'her':'him'} and apologised, and gave ${sb.f?'her':'him'} a small present. ${cap(who.en)} was very happy.`,
        [['النَّدَمُ','regret'],['اعْتَذَرْتُ','I apologised'],['هَدِيَّةٌ','present']]);
    d.fact(`Who did ${N} argue with?`, O(sb.ar,sb.e3), SIB.map(s=>O(s.ar,s.e3)).concat([O('',`${his} cousin`),O('',`${his} friend`)]), v=>`${N} argued with ${v}.`, {noAr:1});
    d.fact(`What did they argue about?`, ab, ABT.concat([O('','a football')]), v=>`They argued about ${v}.`);
    d.fact(`What did ${N} do after feeling regret?`, O('','apologised and gave a small present'), [O('','apologised and gave a small present'),O('','told '+his+' parents'),O('','went to '+his+' room'),O('','argued again')], null, {why:1});
  }
  const LESSON = [O('الأَخْلَاقَ الحَسَنَةَ تَجْعَلُ النَّاسَ يُحِبُّونَكَ','good manners make people love you'),O('الصِّدْقَ وَالأَمَانَةَ أَهَمُّ مِنَ المَالِ','honesty and trustworthiness are more important than money'),O('الاعْتِذَارَ لَيْسَ ضَعْفًا','apologising is not weakness')];
  const ls = kind==='wallet'?LESSON[1]:kind==='sorry'?LESSON[2]:LESSON[0];
  d.para();
  d.s(`تَعَلَّمْتُ مِنْ هَذَا أَنَّ ${ls.ar}.`, `I learned from this that ${ls.en}.`, [['تَعَلَّمْتُ','I learned'],['الصِّدْقُ','honesty'],['الأَمَانَةُ','trustworthiness'],['الاعْتِذَارُ','apologising'],['ضَعْفٌ','weakness']].filter(v=>v[0]==='تَعَلَّمْتُ'||ls.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`What lesson did ${N} learn?`, ls, LESSON.concat([O('','it is best to stay quiet')]), null, {why:1, noAr:1});
  if(L==='h' || Math.random()<.5){
    const BAD = [O('الغِيبَةُ','backbiting'),O('الكَذِبُ','lying'),O('الغَضَبُ','anger')], bd = R(BAD);
    d.s(`وَأَصْعَبُ خُلُقٍ أُجَاهِدُ نَفْسِي عَلَيْهِ هُوَ تَرْكُ ${bd.ar.replace(/ُ$/,'ِ')}، وَلَكِنِّي أَدْعُو اللّٰهَ أَنْ يُعِينَنِي.`, `The hardest trait I struggle with is giving up ${bd.en}, but I ask Allah to help me.`,
        [['خُلُقٌ','trait, character'],['أُجَاهِدُ نَفْسِي','I struggle with myself'],['تَرْكٌ','leaving, giving up'],['الغِيبَةُ','backbiting'],['الكَذِبُ','lying'],['الغَضَبُ','anger'],['يُعِينَنِي','(that) He helps me']].filter(v=>!['الغِيبَةُ','الكَذِبُ','الغَضَبُ'].includes(v[0])||v[0]===bd.ar));
    d.fact(`What does ${N} find hardest to give up?`, bd, BAD.concat([O('','laziness')]), v=>`${N} finds it hardest to give up ${v}.`);
  }
  d.nm = [`${N} wants to become a teacher.`,`${N}'s family has a cat.`,`${N} is the oldest child.`,`${N} gives charity every week.`];
  return d;
}

// ---------------------------------------------------------------- Technology (present)
function myTech(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('أَنَا وَالتِّكْنُولُوجِيَا', `${N} and technology`), O('هَاتِفِي وَوَقْتِي', `${N}'s screen time`)]);
  const DEV = [O('هَاتِفٌ ذَكِيٌّ','a smartphone'),O('حَاسُوبٌ مَحْمُولٌ','a laptop'),O('جِهَازٌ لَوْحِيٌّ','a tablet')];
  const GOT = [O('اشْتَرَاهُ لِي أَبِي',`${his} father bought it for ${g('him','her')}`,{e1:'my father bought it for me'}),O('اشْتَرَيْتُهُ بِمَالِي',`${he} bought it with ${his} own money`,{e1:'I bought it with my own money'}),O('كَانَ هَدِيَّةَ العِيدِ','it was an Eid present')];
  const dv = R(DEV), gt = R(GOT);
  d.s(`اسْمِي ${P.name.ar}، وَعِنْدِي ${dv.ar}، ${gt.ar}.`, `My name is ${N}, and I have ${dv.en}; ${gt.e1||gt.en}.`, [['ذَكِيٌّ','smart'],['حَاسُوبٌ','computer'],['مَحْمُولٌ','portable'],['جِهَازٌ لَوْحِيٌّ','tablet'],['اشْتَرَى','he bought'],['هَدِيَّةٌ','present']].filter(v=>(dv.ar+gt.ar).includes(v[0].split(' ')[0].replace(/ٌّ?$/,'').slice(0,4))));
  d.fact(`What device does ${N} have?`, dv, DEV.concat([O('','a games console')]), v=>`${N} has ${v}.`);
  d.fact(`How did ${N} get it?`, gt, GOT.concat([O('','it was a prize')]), null, {why:1, noAr:1});
  const USE = [O('لِلدِّرَاسَةِ','for studying'),O('لِلتَّوَاصُلِ مَعَ أَصْدِقَائِي',`for keeping in touch with friends`),O('لِمُشَاهَدَةِ الدُّرُوسِ','for watching lessons'),O('لِقِرَاءَةِ القُرْآنِ','for reading the Qur’an'),O('لِلْأَلْعَابِ','for games')];
  const [u1,u2,u3] = pickN(USE,3);
  const HRS = [O('سَاعَتَيْنِ','two hours'),O('ثَلَاثَ سَاعَاتٍ','three hours'),O('خَمْسَ سَاعَاتٍ','five hours')], hr = R(HRS);
  d.s(`أَسْتَخْدِمُهُ ${u1.ar} وَ${u2.ar}، وَأَقْضِي عَلَيْهِ حَوَالَيْ ${hr.ar} كُلَّ يَوْمٍ.`, `I use it ${u1.en} and ${u2.en}, and I spend about ${hr.en} on it every day.`,
      [['أَسْتَخْدِمُ','I use'],['التَّوَاصُلُ','keeping in touch'],['مُشَاهَدَةٌ','watching'],['الأَلْعَابُ','games'],['أَقْضِي','I spend'],['حَوَالَيْ','about']].filter(v=>['أَسْتَخْدِمُ','أَقْضِي','حَوَالَيْ'].includes(v[0])||(u1.ar+u2.ar).includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(null,null,null,null,{tf:[`${N} uses it ${u1.en}.`, `${N} uses it ${u3.en}.`]});
  d.fact(`How long does ${N} spend on it each day?`, hr, HRS.concat([O('','one hour'),O('','eight hours')]), v=>`${N} spends about ${v} on it each day.`);
  const GOOD = [O('تُسَهِّلُ التَّعَلُّمَ','it makes learning easier'),O('تُقَرِّبُ البَعِيدَ','it brings faraway people close'),O('تُوَفِّرُ الوَقْتَ','it saves time')];
  const BAD = [O('تُضَيِّعُ الوَقْتَ','it wastes time'),O('تُسَبِّبُ قِلَّةَ النَّوْمِ','it causes lack of sleep'),O('تُضْعِفُ التَّرْكِيزَ','it weakens concentration')];
  const gd = R(GOOD), bd = R(BAD);
  d.para();
  d.s(`أَرَى أَنَّ التِّكْنُولُوجِيَا مُفِيدَةٌ لِأَنَّهَا ${gd.ar}، وَلَكِنَّ مُشْكِلَتَهَا أَنَّهَا ${bd.ar}.`, `I think technology is useful because ${gd.en}, but its problem is that ${bd.en}.`,
      [['أَرَى','I think'],['مُفِيدَةٌ','useful'],['مُشْكِلَةٌ','problem'],['تُسَهِّلُ','it makes easy'],['تُقَرِّبُ','it brings close'],['تُوَفِّرُ','it saves'],['تُضَيِّعُ','it wastes'],['تُسَبِّبُ','it causes'],['قِلَّةٌ','lack'],['تُضْعِفُ','it weakens'],['التَّرْكِيزُ','concentration']].filter(v=>['أَرَى','مُفِيدَةٌ','مُشْكِلَةٌ'].includes(v[0])||(gd.ar+bd.ar).includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`According to ${N}, why is technology useful?`, gd, GOOD.concat([O('','it is cheap')]), null, {why:1});
  d.fact(`What problem does ${N} mention?`, bd, BAD.concat([O('','it is too expensive')]), null, {why:1});
  const RULE = [O('لَا هَوَاتِفَ عَلَى مَائِدَةِ الطَّعَامِ','no phones at the dinner table'),O('نَضَعُ الأَجْهِزَةَ خَارِجَ غُرَفِ النَّوْمِ فِي اللَّيْلِ','devices stay outside the bedrooms at night'),O('لَا شَاشَاتِ بَعْدَ صَلَاةِ العِشَاءِ','no screens after ʿIshāʾ prayer')];
  const ru = R(RULE), agree = Math.random()<.6;
  d.s(`وَفِي بَيْتِنَا قَاعِدَةٌ: ${ru.ar}. ${agree?'فِي البِدَايَةِ لَمْ تُعْجِبْنِي، وَلَكِنِّي الآنَ أَرَاهَا مُفِيدَةً.':'بِصَرَاحَةٍ، لَا تُعْجِبُنِي هَذِهِ القَاعِدَةُ.'}`, `And in our house there is a rule: ${ru.en}. ${agree?'At first I didn’t like it, but now I find it useful.':'Honestly, I don’t like this rule.'}`,
      [['قَاعِدَةٌ','rule'],['مَائِدَةُ الطَّعَامِ','dinner table'],['الأَجْهِزَةُ','devices'],['غُرَفُ النَّوْمِ','bedrooms'],['شَاشَاتٌ','screens'],['بِصَرَاحَةٍ','honestly'],['لَمْ تُعْجِبْنِي','I didn’t like it']].filter(v=>v[0]==='قَاعِدَةٌ'||(ru.ar+(agree?'لَمْ تُعْجِبْنِي':'بِصَرَاحَةٍ')).includes(v[0].split(' ')[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`What is the rule in ${N}'s house?`, ru, RULE.concat([O('','phones only at weekends')]), v=>`The rule in ${N}'s house is: ${v}.`);
  d.fact(`What does ${N} think of the rule now?`, O('',agree?`${he} finds it useful`:`${he} doesn’t like it`), [O('',`${he} finds it useful`),O('',`${he} doesn’t like it`),O('',`${he} thinks it is too easy`),O('',`${he} has never followed it`)], null, {why:1});
  if(L==='h' || Math.random()<.5){
    const SOL = [O('حَذَفْتُ بَعْضَ التَّطْبِيقَاتِ','deleted some apps'),O('أُطْفِئُ الإِشْعَارَاتِ وَقْتَ الدِّرَاسَةِ','turns off notifications while studying',{e1:'I turn off notifications while studying'}),O('أَسْتَخْدِمُ تَطْبِيقًا يُحَدِّدُ وَقْتِي','uses an app that limits '+his+' time',{e1:'I use an app that limits my time'})], so = R(SOL);
    d.s(`وَحَتَّى أَسْتَفِيدَ مِنْ وَقْتِي أَكْثَرَ، ${so.ar}.`, `And to make better use of my time, ${so.e1||('I '+so.en)}.`, [['أَسْتَفِيدَ','(that) I benefit'],['حَذَفْتُ','I deleted'],['التَّطْبِيقَاتُ','apps'],['أُطْفِئُ','I turn off'],['الإِشْعَارَاتُ','notifications'],['يُحَدِّدُ','it limits']].filter(v=>v[0]==='أَسْتَفِيدَ'||so.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
    d.fact(`What has ${N} done to use ${his} time better?`, O(so.ar, so.en), SOL.map(s=>O(s.ar,s.en)).concat([O('','sold '+his+' phone')]), null, {why:1, noAr:1});
  }
  const FUT = [O('أَتَعَلَّمَ البَرْمَجَةَ','learn programming'),O('أَصْنَعَ مَوْقِعًا لِتَعْلِيمِ العَرَبِيَّةِ','make a website for teaching Arabic'),O('أَعْمَلَ فِي شَرِكَةِ تِكْنُولُوجِيَا','work in a technology company')], fu = R(FUT);
  d.para();
  d.s(`فِي المُسْتَقْبَلِ أُرِيدُ أَنْ ${fu.ar}.`, `In the future I want to ${fu.en}.`, [['المُسْتَقْبَلُ','the future'],['البَرْمَجَةُ','programming'],['مَوْقِعٌ','website'],['شَرِكَةٌ','company']].filter(v=>v[0]==='المُسْتَقْبَلُ'||fu.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`What does ${N} want to do in the future?`, fu, FUT.concat([O('','repair phones')]), v=>`In the future ${N} wants to ${v}.`);
  d.nm = [`${N}'s phone is broken.`,`${N} plays games every night.`,`${N}'s little brother has a tablet.`,`${N} bought a new phone last month.`];
  return d;
}

// ---------------------------------------------------------------- Seerah & Companions (a lesson about a Companion)
const COMPANIONS = [
 {k:'abubakr', n:O('أَبِي بَكْرٍ الصِّدِّيقِ','Abū Bakr al-Ṣiddīq'), f:0, facts:[
   ['كَانَ أَوَّلَ مَنْ أَسْلَمَ مِنَ الرِّجَالِ الأَحْرَارِ.','He was the first free man to accept Islam.','Who was Abū Bakr among the men?','the first free man to accept Islam',['the youngest Companion','the first to give the adhān','the last to accept Islam']],
   ['وَسُمِّيَ «الصِّدِّيقَ» لِأَنَّهُ صَدَّقَ النَّبِيَّ ﷺ فِي قِصَّةِ الإِسْرَاءِ حِينَ كَذَّبَهُ النَّاسُ.','He was called “al-Ṣiddīq” because he believed the Prophet ﷺ about the Night Journey when people denied him.','Why was he called al-Ṣiddīq?','he believed the Prophet ﷺ about the Night Journey',['he was very rich','he never told a lie in his life','he was the oldest Companion']],
   ['وَرَافَقَ النَّبِيَّ ﷺ فِي الهِجْرَةِ، وَاخْتَبَأَ مَعَهُ فِي غَارِ ثَوْرٍ ثَلَاثَ لَيَالٍ.','He accompanied the Prophet ﷺ on the Hijrah, and hid with him in the cave of Thawr for three nights.','Where did he hide with the Prophet ﷺ?','the cave of Thawr',['the cave of Ḥirāʾ','a house in Makkah','a tent in the desert']],
   ['وَأَعْتَقَ عَبِيدًا كَثِيرِينَ كَانُوا يُعَذَّبُونَ بِسَبَبِ إِسْلَامِهِمْ، مِنْهُمْ بِلَالٌ.','He freed many slaves who were being tortured because of their Islam, among them Bilāl.','Who was among the slaves he freed?','Bilāl',['Zayd','Salmān','Khālid']],
   ['وَبَعْدَ وَفَاةِ النَّبِيِّ ﷺ أَصْبَحَ أَوَّلَ خَلِيفَةٍ لِلْمُسْلِمِينَ.','After the death of the Prophet ﷺ he became the first caliph of the Muslims.','What did he become after the Prophet ﷺ died?','the first caliph',['the second caliph','a judge in Yemen','the governor of Egypt']]],
  lessons:[O('الصِّدْقَ وَالثِّقَةَ بِالنَّبِيِّ ﷺ','truthfulness and trust in the Prophet ﷺ'),O('أَنْ أُنْفِقَ مَالِي فِي الخَيْرِ','to spend my wealth on good')]},
 {k:'umar', n:O('عُمَرَ بْنِ الخَطَّابِ','ʿUmar ibn al-Khaṭṭāb'), f:0, facts:[
   ['كَانَ فِي البِدَايَةِ شَدِيدًا عَلَى المُسْلِمِينَ، ثُمَّ أَسْلَمَ، فَفَرِحَ المُسْلِمُونَ بِإِسْلَامِهِ فَرَحًا كَبِيرًا.','At first he was harsh against the Muslims, then he accepted Islam, and the Muslims were overjoyed at his Islam.','How was ʿUmar towards the Muslims at first?','harsh',['kind','did not know them','he was one of them from the start']],
   ['وَلُقِّبَ بِـ«الفَارُوقِ»، لِأَنَّ اللّٰهَ فَرَّقَ بِهِ بَيْنَ الحَقِّ وَالبَاطِلِ.','He was given the title “al-Fārūq”, because through him Allah distinguished between truth and falsehood.','What title was ʿUmar given?','al-Fārūq',['al-Ṣiddīq','Dhū al-Nūrayn','Sayf Allāh']],
   ['وَأَصْبَحَ ثَانِيَ خَلِيفَةٍ بَعْدَ أَبِي بَكْرٍ، وَكَانَ مَشْهُورًا بِالعَدْلِ.','He became the second caliph after Abū Bakr, and he was famous for justice.','What was ʿUmar famous for as caliph?','justice',['his wealth','his poetry','his long speeches']],
   ['وَيُرْوَى أَنَّهُ كَانَ يَمْشِي فِي اللَّيْلِ فِي شَوَارِعِ المَدِينَةِ لِيَعْرِفَ أَحْوَالَ النَّاسِ وَيُسَاعِدَ المُحْتَاجِينَ.','It is reported that he used to walk the streets of Madinah at night to learn how people were doing and help those in need.','Why did ʿUmar walk the streets at night?','to check on people and help those in need',['to guard the city walls','because he could not sleep','to look for thieves']],
   ['وَفِي عَهْدِهِ فُتِحَتْ بِلَادٌ كَثِيرَةٌ، مِنْهَا الشَّامُ وَمِصْرُ وَالعِرَاقُ.','In his time many lands were opened, among them al-Shām, Egypt and Iraq.','Which lands were opened in his time?','al-Shām, Egypt and Iraq',['Spain and Morocco','India and China','Yemen only']]],
  lessons:[O('العَدْلَ مَعَ كُلِّ النَّاسِ','justice with all people'),O('أَنَّ الإِنْسَانَ يُمْكِنُ أَنْ يَتَغَيَّرَ','that a person can change')]},
 {k:'uthman', n:O('عُثْمَانَ بْنِ عَفَّانَ','ʿUthmān ibn ʿAffān'), f:0, facts:[
   ['كَانَ تَاجِرًا غَنِيًّا، وَكَانَ مَشْهُورًا بِالحَيَاءِ وَالكَرَمِ.','He was a rich merchant, and he was famous for modesty and generosity.','What was ʿUthmān’s work?','a merchant',['a farmer','a blacksmith','a shepherd']],
   ['وَلُقِّبَ بِـ«ذِي النُّورَيْنِ»، لِأَنَّهُ تَزَوَّجَ بِنْتَيْنِ مِنْ بَنَاتِ النَّبِيِّ ﷺ.','He was given the title “Dhū al-Nūrayn” (the one with two lights), because he married two of the Prophet’s ﷺ daughters.','Why was he called Dhū al-Nūrayn?','he married two of the Prophet’s daughters',['he prayed two nights without sleeping','he had two famous sons','he built two mosques']],
   ['وَاشْتَرَى بِئْرَ رُومَةَ فِي المَدِينَةِ، وَجَعَلَ مَاءَهَا لِلْمُسْلِمِينَ مَجَّانًا.','He bought the well of Rūmah in Madinah, and made its water free for the Muslims.','What did he do with the well of Rūmah?','made its water free for the Muslims',['sold its water','closed it','gave it to his family']],
   ['وَأَصْبَحَ الخَلِيفَةَ الثَّالِثَ، وَجَمَعَ النَّاسَ عَلَى مُصْحَفٍ وَاحِدٍ.','He became the third caliph, and he united the people on one muṣḥaf.','What did he do with the Qur’an as caliph?','united the people on one muṣḥaf',['translated it','wrote a tafsīr of it','memorised it in a month']]],
  lessons:[O('الكَرَمَ وَالحَيَاءَ','generosity and modesty'),O('أَنْ أَسْتَخْدِمَ مَالِي لِنَفْعِ النَّاسِ','to use my wealth to benefit people')]},
 {k:'ali', n:O('عَلِيِّ بْنِ أَبِي طَالِبٍ','ʿAlī ibn Abī Ṭālib'), f:0, facts:[
   ['كَانَ ابْنَ عَمِّ النَّبِيِّ ﷺ، وَعَاشَ فِي بَيْتِهِ وَهُوَ صَغِيرٌ.','He was the cousin of the Prophet ﷺ, and lived in his house when he was young.','How was ʿAlī related to the Prophet ﷺ?','he was his cousin',['he was his uncle','he was his brother','he was his grandson']],
   ['وَكَانَ مِنْ أَوَّلِ مَنْ أَسْلَمَ، وَهُوَ غُلَامٌ صَغِيرٌ.','He was one of the first to accept Islam, while he was a young boy.','When did ʿAlī accept Islam?','when he was a young boy',['after the Hijrah','when he was old','after the conquest of Makkah']],
   ['وَلَيْلَةَ الهِجْرَةِ نَامَ فِي فِرَاشِ النَّبِيِّ ﷺ، مَعَ أَنَّ المُشْرِكِينَ كَانُوا يَنْتَظِرُونَ عِنْدَ البَابِ.','On the night of the Hijrah he slept in the Prophet’s ﷺ bed, even though the idolaters were waiting at the door.','What did ʿAlī do on the night of the Hijrah?','slept in the Prophet’s bed',['travelled with the Prophet','hid in a cave','fought the idolaters']],
   ['وَكَانَ مَشْهُورًا بِالعِلْمِ وَالشَّجَاعَةِ، وَأَصْبَحَ الخَلِيفَةَ الرَّابِعَ.','He was famous for knowledge and bravery, and became the fourth caliph.','Which caliph did ʿAlī become?','the fourth',['the first','the second','the third']]],
  lessons:[O('الشَّجَاعَةَ فِي نُصْرَةِ الحَقِّ','courage in supporting the truth'),O('أَنَّ العُمُرَ لَيْسَ شَرْطًا لِلْإِيمَانِ القَوِيِّ','that age is no barrier to strong faith')]},
 {k:'bilal', n:O('بِلَالِ بْنِ رَبَاحٍ','Bilāl ibn Rabāḥ'), f:0, facts:[
   ['كَانَ عَبْدًا أَصْلُهُ مِنَ الحَبَشَةِ، يَعْمَلُ عِنْدَ أُمَيَّةَ بْنِ خَلَفٍ فِي مَكَّةَ.','He was a slave whose origin was from Abyssinia, working for Umayyah ibn Khalaf in Makkah.','Where was Bilāl originally from?','Abyssinia',['Persia','Yemen','Rome']],
   ['فَلَمَّا أَسْلَمَ عَذَّبَهُ سَيِّدُهُ، فَكَانَ يَضَعُ صَخْرَةً كَبِيرَةً عَلَى صَدْرِهِ فِي الشَّمْسِ، وَبِلَالٌ يَقُولُ: «أَحَدٌ، أَحَدٌ».','When he accepted Islam his master tortured him, putting a big rock on his chest in the sun, while Bilāl kept saying: “One, One.”','What did Bilāl keep saying while he was tortured?','“One, One”',['“Allāhu akbar”','“Help me”','nothing']],
   ['ثُمَّ اشْتَرَاهُ أَبُو بَكْرٍ وَأَعْتَقَهُ.','Then Abū Bakr bought him and set him free.','Who freed Bilāl?','Abū Bakr',['ʿUmar','ʿUthmān','the Prophet’s uncle']],
   ['وَاخْتَارَهُ النَّبِيُّ ﷺ مُؤَذِّنًا لِأَنَّ صَوْتَهُ كَانَ جَمِيلًا قَوِيًّا، فَكَانَ أَوَّلَ مُؤَذِّنٍ فِي الإِسْلَامِ.','The Prophet ﷺ chose him as muʾadhdhin because his voice was beautiful and strong, so he was the first muʾadhdhin in Islam.','Why was Bilāl chosen to give the adhān?','his voice was beautiful and strong',['he was the oldest','he asked for it','he lived next to the mosque']]],
  lessons:[O('الثَّبَاتَ عَلَى الحَقِّ','standing firm on the truth'),O('أَنَّ الإِسْلَامَ لَا يُفَرِّقُ بَيْنَ النَّاسِ بِاللَّوْنِ','that Islam does not divide people by colour')]},
 {k:'khadijah', n:O('خَدِيجَةَ بِنْتِ خُوَيْلِدٍ','Khadījah bint Khuwaylid'), f:1, facts:[
   ['كَانَتْ تَاجِرَةً غَنِيَّةً فِي مَكَّةَ، وَكَانَ النَّبِيُّ ﷺ يَعْمَلُ فِي تِجَارَتِهَا قَبْلَ أَنْ يَتَزَوَّجَهَا.','She was a rich businesswoman in Makkah, and the Prophet ﷺ worked in her trade before he married her.','What was Khadījah’s work?','a businesswoman',['a teacher','a poet','a nurse']],
   ['وَهِيَ أَوَّلُ مَنْ آمَنَ بِالنَّبِيِّ ﷺ مِنَ النَّاسِ كُلِّهِمْ.','She was the very first person to believe in the Prophet ﷺ.','What is Khadījah known as among the believers?','the first person to believe',['the youngest believer','the last of the Prophet’s wives','the first to migrate']],
   ['وَلَمَّا رَجَعَ مِنْ غَارِ حِرَاءٍ خَائِفًا بَعْدَ نُزُولِ الوَحْيِ، طَمْأَنَتْهُ وَقَالَتْ: «كَلَّا وَاللّٰهِ، مَا يُخْزِيكَ اللّٰهُ أَبَدًا».','When he came back from the cave of Ḥirāʾ afraid after the first revelation, she comforted him and said: “No, by Allah, Allah will never disgrace you.”','What did she do when he returned from the cave of Ḥirāʾ?','comforted him',['told him to stay home','called the doctor','went to the cave herself']],
   ['وَأَنْفَقَتْ مَالَهَا فِي سَبِيلِ اللّٰهِ، وَتُوُفِّيَتْ قَبْلَ الهِجْرَةِ، فَحَزِنَ النَّبِيُّ ﷺ عَلَيْهَا حُزْنًا شَدِيدًا.','She spent her wealth in the path of Allah, and died before the Hijrah, and the Prophet ﷺ grieved for her deeply.','When did Khadījah die?','before the Hijrah',['after the Hijrah','after the Prophet ﷺ','at the Battle of Badr']]],
  lessons:[O('أَنْ أَقِفَ مَعَ مَنْ أُحِبُّ فِي الأَوْقَاتِ الصَّعْبَةِ','to stand by those I love in hard times'),O('أَنَّ المَالَ نِعْمَةٌ إِذَا أُنْفِقَ فِي الخَيْرِ','that wealth is a blessing when spent on good')]},
 {k:'musab', n:O('مُصْعَبِ بْنِ عُمَيْرٍ','Muṣʿab ibn ʿUmayr'), f:0, facts:[
   ['كَانَ شَابًّا غَنِيًّا فِي مَكَّةَ، يَلْبَسُ أَجْمَلَ الثِّيَابِ، وَكَانَتْ أُمُّهُ تُدَلِّلُهُ كَثِيرًا.','He was a rich young man in Makkah who wore the finest clothes, and his mother spoiled him a lot.','What was Muṣʿab like before Islam?','a rich young man who wore fine clothes',['a poor shepherd','an old merchant','a famous poet']],
   ['فَلَمَّا أَسْلَمَ تَرَكَ كُلَّ ذَلِكَ، وَصَبَرَ عَلَى الفَقْرِ وَالأَذَى.','When he accepted Islam he left all of that, and was patient with poverty and harm.','What did he do after accepting Islam?','left his wealth and was patient',['became richer','left Makkah for Yemen','stopped speaking to people']],
   ['وَأَرْسَلَهُ النَّبِيُّ ﷺ إِلَى المَدِينَةِ قَبْلَ الهِجْرَةِ لِيُعَلِّمَ أَهْلَهَا القُرْآنَ، فَكَانَ أَوَّلَ سَفِيرٍ فِي الإِسْلَامِ.','The Prophet ﷺ sent him to Madinah before the Hijrah to teach its people the Qur’an, so he was the first envoy in Islam.','Why did the Prophet ﷺ send him to Madinah?','to teach its people the Qur’an',['to trade','to build a mosque','to bring back water']],
   ['وَاسْتُشْهِدَ فِي غَزْوَةِ أُحُدٍ وَهُوَ يَحْمِلُ الرَّايَةَ، وَلَمْ يَجِدُوا ثَوْبًا يَكْفِي لِتَكْفِينِهِ.','He was martyred at the Battle of Uḥud while carrying the banner, and they could not find a cloth big enough to shroud him.','Where was Muṣʿab martyred?','the Battle of Uḥud',['the Battle of Badr','the Battle of the Trench','in Makkah']]],
  lessons:[O('أَنَّ الآخِرَةَ أَهَمُّ مِنَ الدُّنْيَا','that the Hereafter is more important than this world'),O('أَنَّ نَشْرَ العِلْمِ مِنْ أَعْظَمِ الأَعْمَالِ','that spreading knowledge is one of the greatest deeds')]},
];
function mySeerah(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  const c = R(COMPANIONS), F = c.f, nm = c.n;
  d.title = O(`مِنْ حَيَاةِ ${nm.ar}`, `From the life of ${nm.en}`);
  const WHEN = [O('أَمْسِ','yesterday'),O('يَوْمَ السَّبْتِ','on Saturday'),O('الأُسْبُوعَ المَاضِيَ','last week')];
  const WHERE = [O('فِي المَسْجِدِ','at the mosque'),O('فِي المَدْرَسَةِ','at school'),O('عَلَى الإِنْتَرْنِت','online')];
  const wn = R(WHEN), wh = R(WHERE);
  const TEA = Math.random()<.6 ? {ar:'الشَّيْخُ',en:'the shaykh',f:0} : {ar:'المُعَلِّمَةُ',en:'the teacher',f:1};
  d.s(`حَضَرْتُ ${wn.ar} دَرْسًا ${wh.ar} عَنِ ${F?'الصَّحَابِيَّةِ':'الصَّحَابِيِّ'} ${nm.ar} رَضِيَ اللّٰهُ ${F?'عَنْهَا':'عَنْهُ'}. ${TEA.f?'حَكَتْ':'حَكَى'} لَنَا ${TEA.ar} قِصَّتَ${F?'هَا':'هُ'}، وَكَتَبْتُ أَهَمَّ مَا قَالَ${TEA.f?'تْ':''}.`,
      `${cap(wn.en)} I attended a lesson ${wh.en} about the Companion ${nm.en} (may Allah be pleased with ${F?'her':'him'}). ${cap(TEA.en)} told us ${F?'her':'his'} story, and I wrote down the most important things ${TEA.f?'she':'he'} said.`,
      [['حَضَرْتُ','I attended'],['الصَّحَابِيُّ','Companion (of the Prophet)'],['حَكَى','he told (a story)'],['أَهَمُّ','most important']]);
  d.fact(`Who was the lesson about?`, O('',nm.en), COMPANIONS.map(x=>O('',x.n.en)), v=>`The lesson was about ${v}.`);
  d.fact(`Where was the lesson?`, wh, WHERE.concat([O('','at university')]), v=>`The lesson was ${v}.`);
  d.para();
  const n = Math.min(c.facts.length, L==='h'?4:3);
  const chosen = c.facts.slice(0); // keep story order
  while(chosen.length>n) chosen.splice(Math.floor(Math.random()*chosen.length),1);
  chosen.forEach(([ar,en,q,ans,wr],i)=>{
    d.s(ar, en);
    FX(d, q, '', ans, wr, null, i%2?{why:1}:{});
  });
  const ls = R(c.lessons);
  const BOOK = [O('الرَّحِيقِ المَخْتُومِ','al-Raḥīq al-Makhtūm'),O('صُوَرٍ مِنْ حَيَاةِ الصَّحَابَةِ','Ṣuwar min Ḥayāt al-Ṣaḥābah'),O('سِيرَةِ ابْنِ هِشَامٍ','Sīrat Ibn Hishām')], bk = R(BOOK);
  let nx; do nx = R(COMPANIONS); while(nx===c);
  d.para();
  d.s(`تَعَلَّمْتُ مِنْ قِصَّتِ${F?'هَا':'هِ'} ${ls.ar}.`, `I learned from ${F?'her':'his'} story ${ls.en}.`, [['تَعَلَّمْتُ','I learned']]);
  d.fact(`What did ${N} learn from the story?`, ls, COMPANIONS.flatMap(x=>x.lessons).filter((x,i,a)=>a.indexOf(x)===i), null, {why:1, noAr:1});
  d.s(`وَفِي آخِرِ الدَّرْسِ ${TEA.f?'نَصَحَتْنَا':'نَصَحَنَا'} ${TEA.ar} بِقِرَاءَةِ كِتَابِ «${bk.ar}»، وَقَالَ${TEA.f?'تْ':''} إِنَّ الدَّرْسَ القَادِمَ سَيَكُونُ عَنْ ${nx.n.ar}.`,
      `At the end of the lesson ${TEA.en} advised us to read the book “${bk.en}”, and said that the next lesson will be about ${nx.n.en}.`,
      [['نَصَحَنَا','he advised us'],['القَادِمُ','next, coming']]);
  d.fact(`Which book did the teacher recommend?`, O('',bk.en), BOOK.map(b=>O('',b.en)).concat([O('','Riyāḍ al-Ṣāliḥīn')]), v=>`The teacher recommended ${v}.`);
  d.fact(`Who will the next lesson be about?`, O('',nx.n.en), COMPANIONS.filter(x=>x!==c).map(x=>O('',x.n.en)), v=>`The next lesson will be about ${v}.`);
  d.nm = [`The lesson lasted two hours.`,`${N} went to the lesson with ${his} cousin.`,`${N} asked the teacher a question.`,`There was a quiz at the end of the lesson.`];
  return d;
}

// ---------------------------------------------------------------- Free time (present + a past weekend)
function myFree(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('وَقْتُ الفَرَاغِ', `${N}'s free time`), O('هِوَايَاتِي', `${N}'s hobbies`)]);
  const HOB = [
    O('قِرَاءَةَ الكُتُبِ','reading books',{f:1,pl:O('فِي المَكْتَبَةِ','in the library'),n:'قِرَاءَةُ'}),
    O('لَعِبَ كُرَةِ القَدَمِ','playing football',{pl:O('فِي الحَدِيقَةِ','in the park'),n:'لَعِبُ'}),
    O('السِّبَاحَةَ','swimming',{f:1,pl:O('فِي المَسْبَحِ','at the swimming pool'),n:'السِّبَاحَةُ'}),
    O('الرَّسْمَ','drawing',{pl:O('فِي غُرْفَتِي','in '+his+' room',{e1:'in my room'}),n:'الرَّسْمُ'}),
    O('الطَّبْخَ','cooking',{pl:O('فِي المَطْبَخِ','in the kitchen'),n:'الطَّبْخُ'}),
    O('رُكُوبَ الدَّرَّاجَةِ','cycling',{pl:O('فِي الحَدِيقَةِ','in the park'),n:'رُكُوبُ'})];
  const [h1,h2,h3] = pickN(HOB,3);
  const WHO = [O('مَعَ أَصْدِقَائِي','with '+his+' friends',{e1:'with my friends'}),O('وَحْدِي','alone',{e1:'on my own'}),O(g('مَعَ أَخِي','مَعَ أُخْتِي'),'with '+his+' '+g('brother','sister'),{e1:'with my '+g('brother','sister')})];
  const FREQ = [O('مَرَّةً فِي الأُسْبُوعِ','once a week'),O('مَرَّتَيْنِ فِي الأُسْبُوعِ','twice a week'),O('كُلَّ يَوْمٍ تَقْرِيبًا','almost every day')];
  const wh = R(WHO), fr = R(FREQ);
  d.s(`فِي وَقْتِ الفَرَاغِ أُحِبُّ ${h1.ar} وَ${h2.ar}.`, `In my free time I like ${h1.en} and ${h2.en}.`, [['وَقْتُ الفَرَاغِ','free time'],['أُحِبُّ','I like, I love']]);
  d.s(`أُمَارِسُ ${h1.ar} ${h1.pl.ar} ${wh.ar}، ${fr.ar}.`, `I do ${h1.en} ${h1.pl.e1||h1.pl.en} ${wh.e1}, ${fr.en}.`, [['أُمَارِسُ','I practise, I do'],['وَحْدِي','on my own'],['مَرَّةً','once'],['تَقْرِيبًا','almost']].filter(v=>v[0]==='أُمَارِسُ'||(wh.ar+fr.ar).includes(v[0])));
  d.fact(`Which TWO hobbies does ${N} like?`, O('',`${h1.en} and ${h2.en}`), [O('',`${h1.en} and ${h2.en}`),O('',`${h1.en} and ${h3.en}`),O('',`${h3.en} and ${h2.en}`),O('',`${h3.en} and watching TV`)], null, {why:1});
  d.fact(`Where does ${N} do ${h1.en}?`, O(h1.pl.ar, h1.pl.en), HOB.map(h=>O(h.pl.ar,h.pl.en)).concat([O('','at school')]), v=>`${N} does ${h1.en} ${v}.`, {noAr:h1.pl.e1?1:0});
  d.fact(`Who does ${N} do it with?`, wh, WHO.concat([O('','with '+his+' father')]), v=>`${N} does it ${v}.`, {noAr:1});
  d.fact(`How often?`, fr, FREQ.concat([O('','once a month')]), v=>`${N} does it ${v}.`);
  const DIS = [O('مُمِلٌّ','boring',{f:'مُمِلَّةٌ'}),O('صَعْبٌ','difficult',{f:'صَعْبَةٌ'}),O('مُتْعِبٌ','tiring',{f:'مُتْعِبَةٌ'})], ds = R(DIS);
  d.s(`أَمَّا ${h3.n.startsWith('ال')?h3.n:h3.n+' '+h3.ar.split(' ').slice(1).join(' ')}، فَلَا أُحِبُّ${h3.f?'هَا':'هُ'} كَثِيرًا، لِأَنَّ${h3.f?'هَا':'هُ'} ${h3.f?ds.f:ds.ar} بِالنِّسْبَةِ لِي.`.replace('  ',' ').replace(/ ،/,'،'),
      `As for ${h3.en}, I don’t like it much, because it is ${ds.en} for me.`, [['أَمَّا','as for'],['مُمِلٌّ','boring'],['صَعْبٌ','difficult'],['مُتْعِبٌ','tiring'],['بِالنِّسْبَةِ لِي','for me']].filter(v=>['أَمَّا','بِالنِّسْبَةِ لِي'].includes(v[0])||v[0]===ds.ar));
  d.fact(`Which activity does ${N} NOT like much?`, O('',h3.en), HOB.map(h=>O('',h.en)), null, {why:1});
  d.fact(`Why doesn't ${N} like it?`, O('',`it is ${ds.en} for ${g('him','her')}`), DIS.map(x=>O('',`it is ${x.en} for ${g('him','her')}`)).concat([O('','it is too expensive')]), null, {why:1});
  const EV = [
    [O('ذَهَبْنَا إِلَى مُتْحَفِ التَّارِيخِ','we went to the history museum'),'They went to the history museum.',[['مُتْحَفٌ','museum'],['التَّارِيخُ','history']]],
    [O('زُرْنَا جَدِّي وَجَدَّتِي فِي مَدِينَةٍ أُخْرَى','we visited my grandparents in another town'),`They visited ${his} grandparents.`,[['زُرْنَا','we visited']]],
    [O('لَعِبْنَا مُبَارَاةً ضِدَّ فَرِيقِ الحَيِّ المُجَاوِرِ','we played a match against the team from the next neighbourhood'),'They played a match against another team.',[['مُبَارَاةٌ','match'],['ضِدَّ','against'],['فَرِيقٌ','team'],['المُجَاوِرُ','neighbouring']]],
    [O('خَيَّمْنَا لَيْلَةً وَاحِدَةً فِي الجِبَالِ','we camped for one night in the mountains'),'They camped in the mountains.',[['خَيَّمْنَا','we camped'],['الجِبَالُ','the mountains']]]];
  const [ev,ev2] = pickN(EV,2);
  const FEEL = [O('كَانَ يَوْمًا رَائِعًا','it was a wonderful day'),O('كَانَ مُمْتِعًا وَلَكِنَّهُ مُتْعِبٌ','it was fun but tiring'),O('لَمْ يَكُنْ مُمْتِعًا كَمَا تَوَقَّعْتُ','it wasn’t as fun as I expected')], fl = R(FEEL);
  d.para();
  d.s(`فِي نِهَايَةِ الأُسْبُوعِ المَاضِي ${ev[0].ar}، وَ${fl.ar}.`, `Last weekend ${ev[0].en}, and ${fl.en}.`, [...ev[2],['رَائِعٌ','wonderful'],['مُمْتِعٌ','enjoyable, fun'],['تَوَقَّعْتُ','I expected']].filter(v=>!['رَائِعٌ','مُمْتِعٌ','تَوَقَّعْتُ'].includes(v[0])||fl.ar.includes(v[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(null,null,null,null,{tf:[ev[1], ev2[1]]});
  d.fact(`How was last weekend for ${N}?`, fl, FEEL, null, {why:1, noAr:1});
  const NEW = [O('رُكُوبَ الخَيْلِ','horse riding'),O('الرِّمَايَةَ','archery'),O('الخَطَّ العَرَبِيَّ','Arabic calligraphy'),O('التَّصْوِيرَ','photography')], nw = R(NEW);
  if(L==='h' || Math.random()<.6){
    const TAIL = R([O('وَلَكِنِّي أَحْتَاجُ إِلَى مَالٍ لِذَلِكَ','but I need money for that'),O('وَسَأَبْدَأُ فِي الصَّيْفِ إِنْ شَاءَ اللّٰهُ','and I will start in the summer, in shāʾ Allāh')]);
    d.s(`وَفِي المُسْتَقْبَلِ أُرِيدُ أَنْ أَتَعَلَّمَ ${nw.ar}، ${TAIL.ar}.`, `And in the future I want to learn ${nw.en}, ${TAIL.en}.`, [['أَتَعَلَّمَ','(to) learn'],['رُكُوبُ الخَيْلِ','horse riding'],['الرِّمَايَةُ','archery'],['الخَطُّ','calligraphy'],['التَّصْوِيرُ','photography']].filter(v=>v[0]==='أَتَعَلَّمَ'||nw.ar.includes(v[0].split(' ')[0].replace(/ُ$/,'').slice(0,5))));
    d.fact(`What does ${N} want to learn in the future?`, nw, NEW.concat([O('','playing the piano')]), v=>`${N} wants to learn ${v}.`);
  }
  d.nm = [`${N} plays for a football club.`,`${N} spends a lot of time on ${his} phone.`,`${N}'s best friend is called Yusuf.`,`${N} has a pet.`];
  return d;
}

// ---------------------------------------------------------------- Food
function myFood(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('الطَّعَامُ عِنْدَنَا', `Food in ${N}'s house`), O('أَكْلَتِي المُفَضَّلَةُ', `${N}'s favourite food`)]);
  const DISH = [O('الكَبْسَةُ','kabsa'),O('المَقْلُوبَةُ','maqlūbah'),O('البِرْيَانِي','biryani'),O('المَعْكَرُونَةُ بِالدَّجَاجِ','chicken pasta'),O('السَّمَكُ مَعَ الأَرُزِّ','fish with rice',{fish:1})];
  const COOK = [O('تَطْبُخُهَا أُمِّي',`${his} mother cooks it`,{e1:'my mother cooks it'}),O('تَطْبُخُهَا جَدَّتِي',`${his} grandmother cooks it`,{e1:'my grandmother cooks it'}),O('يَطْبُخُهَا أَبِي',`${his} father cooks it`,{e1:'my father cooks it'})];
  const WHEN = [O('كُلَّ يَوْمِ جُمُعَةٍ','every Friday'),O('فِي المُنَاسَبَاتِ فَقَطْ','only on special occasions'),O('عِنْدَمَا يَزُورُنَا الضُّيُوفُ','when guests visit')];
  const ds = R(DISH), ck = R(COOK), wn = R(WHEN);
  d.s(`أَكْلَتِي المُفَضَّلَةُ هِيَ ${ds.ar}. ${ck.ar} ${wn.ar}، وَرَائِحَتُهَا تَمْلَأُ البَيْتَ.`, `My favourite dish is ${ds.en}. ${cap(ck.e1)} ${wn.en}, and its smell fills the house.`,
      [['أَكْلَةٌ','dish, meal'],['المُفَضَّلَةُ','favourite'],['تَطْبُخُ','she cooks'],['المُنَاسَبَاتُ','occasions'],['الضُّيُوفُ','guests'],['رَائِحَةٌ','smell'],['تَمْلَأُ','it fills']].filter(v=>!['المُنَاسَبَاتُ','الضُّيُوفُ'].includes(v[0])||wn.ar.includes(v[0].slice(2,6))));
  d.fact(`What is ${N}'s favourite dish?`, ds, DISH, v=>`${N}'s favourite dish is ${v}.`);
  d.fact(`Who cooks it?`, ck, COOK.concat([O('',N+' cooks it')]), null, {why:1, noAr:1});
  d.fact(`When do they have it?`, wn, WHEN.concat([O('','every day')]), v=>`They have it ${v}.`);
  const DIS = [O('البَصَلَ','onions'),O('البَاذِنْجَانَ','aubergine'),O('الطَّعَامَ الحَارَّ','spicy food')].concat(ds.fish?[]:[O('السَّمَكَ','fish')]), dl = R(DIS);
  d.s(`وَلَكِنِّي لَا أُحِبُّ ${dl.ar} أَبَدًا!`, `But I don’t like ${dl.en} at all!`, [['أَبَدًا','at all, never'],['البَصَلُ','onions'],['البَاذِنْجَانُ','aubergine'],['الحَارُّ','spicy']].filter(v=>v[0]==='أَبَدًا'||dl.ar.includes(v[0].replace(/ُ$/,'').slice(2,6))));
  d.fact(`What doesn't ${N} like?`, dl, DIS.concat([O('','chicken'),O('','dates')]), v=>`${N} doesn't like ${v}.`);
  const HE = [O('أَشْرَبُ كَثِيرًا مِنَ المَاءِ','drinks lots of water',{e1:'I drink lots of water'}),O('آكُلُ الفَوَاكِهَ كُلَّ يَوْمٍ','eats fruit every day',{e1:'I eat fruit every day'}),O('لَا أَشْرَبُ المَشْرُوبَاتِ الغَازِيَّةَ',`doesn’t drink fizzy drinks`,{e1:'I don’t drink fizzy drinks'})];
  const he1 = R(HE);
  d.para();
  d.s(`أُحَاوِلُ أَنْ آكُلَ طَعَامًا صِحِّيًّا، فَمَثَلًا ${he1.ar}.`, `I try to eat healthy food; for example, ${he1.e1}.`, [['أُحَاوِلُ','I try'],['صِحِّيٌّ','healthy'],['مَثَلًا','for example'],['الفَوَاكِهُ','fruit'],['المَشْرُوبَاتُ الغَازِيَّةُ','fizzy drinks']].filter(v=>!['الفَوَاكِهُ','المَشْرُوبَاتُ الغَازِيَّةُ'].includes(v[0])||he1.ar.includes(v[0].split(' ')[0].slice(2,6))));
  d.fact(`What does ${N} do to eat healthily?`, O(he1.ar,he1.en), HE.map(h=>O(h.ar,h.en)).concat([O('','skips breakfast')]), null, {noAr:1});
  if(Math.random()<(L==='h'?.7:.4)){
    const SU = R([
      [`وَقَبْلَ الأَكْلِ أَقُولُ «بِسْمِ اللّٰهِ»، وَآكُلُ بِيَدِي اليُمْنَى، كَمَا عَلَّمَنَا النَّبِيُّ ﷺ.`, `And before eating I say “Bismillāh” and eat with my right hand, as the Prophet ﷺ taught us.`, [['اليُمْنَى','right (hand)'],['عَلَّمَنَا','he taught us']], [`${N} eats with ${his} right hand.`,`${N} says “al-ḥamdu lillāh” before eating.`]],
      [`وَلَا أَعِيبُ طَعَامًا أَبَدًا، لِأَنَّ النَّبِيَّ ﷺ مَا عَابَ طَعَامًا قَطُّ: إِذَا أَعْجَبَهُ أَكَلَهُ، وَإِلَّا تَرَكَهُ.`, `And I never criticise food, because the Prophet ﷺ never criticised food: if he liked it he ate it, and if not he left it.`, [['أَعِيبُ','I criticise'],['قَطُّ','ever, never'],['أَعْجَبَهُ','he liked it'],['تَرَكَهُ','he left it']], [`${N} tries never to criticise food.`,`${N} complains when ${he} doesn't like the food.`]],
      [`وَأُحَاوِلُ أَلَّا أَمْلَأَ بَطْنِي، فَالنَّبِيُّ ﷺ قَالَ: «مَا مَلَأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ».`, `And I try not to fill my stomach, because the Prophet ﷺ said: “No human fills a vessel worse than his stomach.”`, [['أَمْلَأَ','(to) fill'],['بَطْنٌ','stomach'],['وِعَاءٌ','vessel, container'],['شَرٌّ','worse']], [`${N} tries not to overeat.`,`${N} always eats until ${he} is completely full.`]]]);
    d.s(SU[0], SU[1], SU[2]);
    d.fact(null,null,null,null,{tf:SU[3]});
  }
  const REST = [O('يَمَنِيٍّ','Yemeni'),O('تُرْكِيٍّ','Turkish'),O('هِنْدِيٍّ','Indian'),O('لُبْنَانِيٍّ','Lebanese')];
  const ORD = [O('دَجَاجًا مَشْوِيًّا','grilled chicken'),O('لَحْمًا مَعَ الأَرُزِّ','meat with rice'),O('شُورْبَةَ عَدَسٍ','lentil soup'),O('سَلَطَةً كَبِيرَةً','a big salad')];
  const OP = [O('كَانَ الطَّعَامُ لَذِيذًا جِدًّا','the food was delicious',{good:1}),O('كَانَ الطَّعَامُ بَارِدًا قَلِيلًا','the food was a bit cold'),O('كَانَ الطَّعَامُ لَذِيذًا، وَلَكِنَّ الأَسْعَارَ غَالِيَةٌ','the food was tasty but the prices were high',{good:1})];
  const rs = R(REST), od = R(ORD), op = R(OP);
  const OCC = [O('لِأَنَّهُ كَانَ عِيدَ مِيلَادِ أُمِّي',`because it was ${his} mother’s birthday`),O('لِأَنَّ أَخِي نَجَحَ فِي امْتِحَانَاتِهِ',`because ${his} brother passed his exams`),O('لِأَنَّ ابْنَ عَمِّي جَاءَ مِنَ السَّفَرِ',`because ${his} cousin came back from travelling`)], oc = R(OCC);
  d.para();
  d.s(`الأُسْبُوعَ المَاضِيَ ذَهَبْنَا إِلَى مَطْعَمٍ ${rs.ar} ${oc.ar}. طَلَبْتُ ${od.ar}، وَ${op.ar}.`, `Last week we went to a ${rs.en} restaurant ${oc.en.replace(his,'my')}. I ordered ${od.en}, and ${op.en}.`,
      [['مَطْعَمٌ','restaurant'],['طَلَبْتُ','I ordered'],['مَشْوِيٌّ','grilled'],['شُورْبَةٌ','soup'],['عَدَسٌ','lentils'],['لَذِيذٌ','delicious'],['الأَسْعَارُ','the prices'],['غَالِيَةٌ','expensive'],['نَجَحَ','he passed, succeeded'],['امْتِحَانَاتٌ','exams'],['عِيدُ مِيلَادٍ','birthday']].filter(v=>['مَطْعَمٌ','طَلَبْتُ'].includes(v[0])||(od.ar+op.ar+oc.ar).includes(v[0].split(' ')[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`What kind of restaurant did they go to?`, O(rs.ar, rs.en), REST.concat([O('','Chinese')]), v=>`They went to a ${v} restaurant.`, {noAr:1});
  d.fact(`Why did they go to the restaurant?`, oc, OCC.concat([O('','because there was no food at home')]), null, {why:1, noAr:1});
  d.fact(`What did ${N} order?`, od, ORD, v=>`${N} ordered ${v}.`);
  d.fact(`What did ${N} think of the meal?`, op, OP, null, {why:1, noAr:1});
  d.nm = [`${N} is vegetarian.`,`${N} wants to become a chef.`,`They paid fifty pounds.`,`${N}'s mother doesn't like cooking.`];
  return d;
}

// ---------------------------------------------------------------- My town
function myTown(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('مَدِينَتِي', `${N}'s town`), O('الحَيُّ الَّذِي أَسْكُنُ فِيهِ', `${N}'s neighbourhood`)]);
  const city = R(CITY);
  const ADJ = [O('مُزْدَحِمَةٌ','crowded'),O('هَادِئَةٌ','quiet'),O('جَمِيلَةٌ','beautiful'),O('قَدِيمَةٌ','old')];
  const [a1,a2] = pickN(ADJ,2);
  const YRS = [O('خَمْسِ سَنَوَاتٍ','five years'),O('عَشْرِ سَنَوَاتٍ','ten years'),O('سَنَتَيْنِ','two years')], yr = R(YRS);
  d.s(`أَسْكُنُ فِي ${city.ar} مُنْذُ ${yr.ar}. هِيَ مَدِينَةٌ ${a1.ar} وَ${a2.ar}.`, `I have lived in ${city.en} for ${yr.en}. It is a ${a1.en} and ${a2.en} city.`, [['أَسْكُنُ','I live'],['مُنْذُ','since, for'],['مُزْدَحِمَةٌ','crowded'],['هَادِئَةٌ','quiet'],['قَدِيمَةٌ','old']].filter(v=>['أَسْكُنُ','مُنْذُ'].includes(v[0])||[a1,a2].some(a=>a.ar===v[0])));
  d.fact(`Where does ${N} live?`, city, CITY, v=>`${N} lives in ${v}.`);
  d.fact(`How long has ${N} lived there?`, yr, YRS.concat([O('','one month')]), v=>`${N} has lived there for ${v}.`);
  d.fact(null,null,null,null,{tf:[`${N} says the city is ${a1.en}.`, `${N} says the city is ${ADJ.find(a=>a!==a1&&a!==a2).en}.`]});
  const PL = [O('مَسْجِدٌ كَبِيرٌ','a big mosque'),O('مَكْتَبَةٌ عَامَّةٌ','a public library'),O('سُوقٌ شَعْبِيٌّ','a local market'),O('حَدِيقَةٌ وَاسِعَةٌ','a large park'),O('مُسْتَشْفًى','a hospital'),O('مَحَطَّةُ قِطَارٍ','a train station')];
  const [p1,p2,p3] = pickN(PL,3);
  d.para();
  d.s(`فِي حَيِّنَا ${p1.ar} وَ${p2.ar}، وَلَكِنْ لَيْسَ فِيهِ ${p3.ar.replace(/ٌ /,'ٌ ')}.`, `In our neighbourhood there is ${p1.en} and ${p2.en}, but there is no ${p3.en.replace(/^an? /,'')}.`,
      [['حَيٌّ','neighbourhood'],['عَامَّةٌ','public'],['شَعْبِيٌّ','local, popular'],['وَاسِعَةٌ','large, spacious'],['مَحَطَّةٌ','station']].filter(v=>v[0]==='حَيٌّ'||[p1,p2,p3].some(p=>p.ar.includes(v[0].replace(/ٌ$/,'').slice(0,4)))));
  d.fact(`What is NOT in ${N}'s neighbourhood?`, p3, PL, null, {why:1, noAr:1});
  d.fact(null,null,null,null,{tf:[`There is ${p2.en} in ${N}'s neighbourhood.`, `There is ${p3.en} in ${N}'s neighbourhood.`]});
  const FAV = [O('الحَدِيقَةُ','the park',{w:O('لِأَنِّي أَمْشِي فِيهَا بَعْدَ العَصْرِ','because '+he+' walks there after ʿAṣr',{e1:'because I walk there after ʿAṣr'})}),O('المَكْتَبَةُ','the library',{w:O('لِأَنَّهَا هَادِئَةٌ وَمُنَاسِبَةٌ لِلدِّرَاسَةِ','because it is quiet and good for studying')}),O('المَسْجِدُ','the mosque',{w:O('لِأَنِّي أَلْتَقِي فِيهِ بِأَصْدِقَائِي','because '+he+' meets '+his+' friends there',{e1:'because I meet my friends there'})}),O('السُّوقُ','the market',{w:O('لِأَنَّ فِيهِ أَطْيَبَ الفَوَاكِهِ','because it has the best fruit')})];
  const fv = R(FAV);
  d.s(`مَكَانِي المُفَضَّلُ هُوَ ${fv.ar}، ${fv.w.ar}.`.replace('هُوَ الحَدِيقَةُ','هُوَ الحَدِيقَةُ').replace('هُوَ المَكْتَبَةُ','هُوَ المَكْتَبَةُ'), `My favourite place is ${fv.en}, ${fv.w.e1||fv.w.en}.`, [['مَكَانٌ','place'],['المُفَضَّلُ','favourite'],['مُنَاسِبَةٌ','suitable'],['أَلْتَقِي بِـ','I meet'],['أَطْيَبُ','the best, the tastiest']].filter(v=>['مَكَانٌ','المُفَضَّلُ'].includes(v[0])||fv.w.ar.includes(v[0].split(' ')[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(`What is ${N}'s favourite place?`, fv, FAV, v=>`${N}'s favourite place is ${v}.`, {noAr:1});
  d.fact(`Why is it ${N}'s favourite place?`, fv.w, FAV.map(f=>f.w), null, {why:1, noAr:1});
  const HOW = [O('بِالحَافِلَةِ','by bus'),O('مَشْيًا','on foot'),O('بِالدَّرَّاجَةِ','by bike')], hw = R(HOW);
  d.s(`أَتَنَقَّلُ فِي المَدِينَةِ ${hw.ar} غَالِبًا.`, `I usually get around the city ${hw.en}.`, [['أَتَنَقَّلُ','I get around'],['غَالِبًا','usually']]);
  d.fact(`How does ${N} usually get around?`, hw, HOW.concat([O('','by taxi')]), v=>`${N} usually gets around ${v}.`);
  const PROB = [O('الزِّحَامُ فِي الشَّوَارِعِ','traffic in the streets'),O('الضَّوْضَاءُ فِي اللَّيْلِ','noise at night'),O('غَلَاءُ الأَسْعَارِ','high prices'),O('قِلَّةُ الحَدَائِقِ','lack of parks')];
  const WISH = [O('أَنْ تَكُونَ المُوَاصَلَاتُ أَرْخَصَ','that transport were cheaper'),O('أَنْ يُبْنَى مَسْجِدٌ أَكْبَرُ','that a bigger mosque were built'),O('أَنْ يَكُونَ فِيهَا مَرَاكِزُ لِلشَّبَابِ','that there were youth centres')];
  const quiet=[a1,a2].some(a=>a.en==='quiet'), pb = R(quiet?PROB.filter(p=>!/traffic|noise/.test(p.en)):PROB), ws = R(WISH);
  d.para();
  d.s(`وَلَكِنْ فِي مَدِينَتِي مُشْكِلَةٌ: ${pb.ar}. وَأَتَمَنَّى ${ws.ar}.`, `But there is a problem in my city: ${pb.en}. And I wish ${ws.en.replace(/^that /,'')}.`,
      [['مُشْكِلَةٌ','problem'],['الزِّحَامُ','traffic, crowding'],['الضَّوْضَاءُ','noise'],['غَلَاءٌ','high cost'],['قِلَّةٌ','lack'],['أَتَمَنَّى','I wish'],['المُوَاصَلَاتُ','transport'],['أَرْخَصُ','cheaper'],['يُبْنَى','(that) it is built'],['مَرَاكِزُ','centres'],['الشَّبَابُ','young people']].filter(v=>['مُشْكِلَةٌ','أَتَمَنَّى'].includes(v[0])||(pb.ar+ws.ar).includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(`What problem does ${N} mention?`, pb, PROB, null, {why:1});
  d.fact(`What does ${N} wish for?`, ws, WISH.concat([O('','that the city were smaller')]), null, {why:1, noAr:1});
  if(L==='h' || Math.random()<.5){
    const grew = Math.random()<.5;
    d.s(grew ? `يَقُولُ جَدِّي إِنَّ المَدِينَةَ كَانَتْ قَبْلَ ثَلَاثِينَ سَنَةً أَصْغَرَ وَأَهْدَأَ بِكَثِيرٍ.` : `يَقُولُ جَدِّي إِنَّ المَدِينَةَ لَمْ تَتَغَيَّرْ كَثِيرًا مُنْذُ ثَلَاثِينَ سَنَةً.`,
        grew ? `My grandfather says that thirty years ago the city was much smaller and quieter.` : `My grandfather says the city hasn’t changed much in thirty years.`, [['تَتَغَيَّرْ','(did not) change'],['أَهْدَأُ','quieter']].filter(v=>grew?v[0]==='أَهْدَأُ':v[0]!=='أَهْدَأُ'));
    d.fact(null,null,null,null,{tf: grew?[`${N}'s grandfather says the city used to be smaller.`,`${N}'s grandfather says the city has always been this size.`]:[`${N}'s grandfather says the city hasn't changed much.`,`${N}'s grandfather says the city used to be much smaller.`]});
  }
  d.nm = [`${N}'s house is next to the mosque.`,`${N} wants to move to another city.`,`The city has a football stadium.`,`${N}'s school is near the station.`];
  return d;
}

// ---------------------------------------------------------------- Weather
function myWeather(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('الطَّقْسُ فِي بَلَدِي', `The weather where ${N} lives`), O('الفُصُولُ الأَرْبَعَةُ', `The four seasons`)]);
  const city = R(CITY);
  const SEA = [
    {s:O('الشِّتَاءِ','winter'), w:[O('بَارِدًا وَمُمْطِرًا','cold and rainy'),O('بَارِدًا جِدًّا','very cold')], cl:O('أَلْبَسُ مِعْطَفًا ثَقِيلًا وَقُفَّازَيْنِ','I wear a heavy coat and gloves')},
    {s:O('الصَّيْفِ','summer'), w:[O('حَارًّا وَمُشْمِسًا','hot and sunny'),O('حَارًّا وَرَطْبًا','hot and humid')], cl:O('أَلْبَسُ مَلَابِسَ خَفِيفَةً وَقُبَّعَةً','I wear light clothes and a hat')},
    {s:O('الرَّبِيعِ','spring'), w:[O('مُعْتَدِلًا وَجَمِيلًا','mild and pleasant')], cl:O('أَلْبَسُ سُتْرَةً خَفِيفَةً','I wear a light jacket')},
    {s:O('الخَرِيفِ','autumn'), w:[O('عَاصِفًا وَغَائِمًا','windy and cloudy')], cl:O('أَحْمِلُ مِظَلَّةً دَائِمًا','I always carry an umbrella')}];
  const [s1,s2] = pickN(SEA,2), w1 = R(s1.w), w2 = R(s2.w);
  d.s(`أَسْكُنُ فِي ${city.ar}. فِي ${s1.s.ar} يَكُونُ الجَوُّ ${w1.ar}، وَفِي ${s2.s.ar} يَكُونُ ${w2.ar}.`, `I live in ${city.en}. In ${s1.s.en} the weather is ${w1.en}, and in ${s2.s.en} it is ${w2.en}.`,
      [['الجَوُّ','the weather'],['بَارِدٌ','cold'],['مُمْطِرٌ','rainy'],['حَارٌّ','hot'],['مُشْمِسٌ','sunny'],['رَطْبٌ','humid'],['مُعْتَدِلٌ','mild'],['عَاصِفٌ','windy, stormy'],['غَائِمٌ','cloudy'],['الشِّتَاءُ','winter'],['الصَّيْفُ','summer'],['الرَّبِيعُ','spring'],['الخَرِيفُ','autumn']].filter(v=>v[0]==='الجَوُّ'||(w1.ar+w2.ar+s1.s.ar+s2.s.ar).includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,3))));
  d.fact(`What is the weather like in ${s1.s.en}?`, w1, SEA.flatMap(x=>x.w), v=>`In ${s1.s.en} the weather is ${v}.`);
  d.fact(`Where does ${N} live?`, city, CITY, v=>`${N} lives in ${v}.`);
  const fav = R(SEA);
  const WHY = {الشِّتَاءِ:O('لِأَنِّي أُحِبُّ المَطَرَ وَالشَّايَ السَّاخِنَ','because '+he+' loves rain and hot tea',{e1:'because I love rain and hot tea'}), الصَّيْفِ:O('لِأَنَّ النَّهَارَ طَوِيلٌ وَالعُطْلَةُ طَوِيلَةٌ','because the days and the holidays are long'), الرَّبِيعِ:O('لِأَنَّ الأَزْهَارَ تَتَفَتَّحُ فِي كُلِّ مَكَانٍ','because flowers bloom everywhere'), الخَرِيفِ:O('لِأَنَّ أَلْوَانَ الأَشْجَارِ جَمِيلَةٌ','because the colours of the trees are beautiful')};
  const wy = WHY[fav.s.ar];
  d.s(`فَصْلِي المُفَضَّلُ هُوَ ${fav.s.ar.replace(/ِ$/,'ُ')}، ${wy.ar}. وَفِيهِ ${fav.cl.ar}.`, `My favourite season is ${fav.s.en}, ${wy.e1||wy.en}. In it ${fav.cl.en}.`,
      [['فَصْلٌ','season'],['السَّاخِنُ','hot (drink)'],['النَّهَارُ','daytime'],['العُطْلَةُ','holiday'],['الأَزْهَارُ','flowers'],['تَتَفَتَّحُ','they bloom'],['أَلْوَانٌ','colours'],['مِعْطَفٌ','coat'],['ثَقِيلٌ','heavy'],['قُفَّازَانِ','gloves'],['خَفِيفَةٌ','light'],['قُبَّعَةٌ','hat'],['سُتْرَةٌ','jacket'],['مِظَلَّةٌ','umbrella']].filter(v=>v[0]==='فَصْلٌ'||(wy.ar+fav.cl.ar).includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').replace(/انِ$/,'').slice(0,4))));
  d.fact(`What is ${N}'s favourite season?`, O(fav.s.ar.replace(/ِ$/,'ُ'),fav.s.en), SEA.map(x=>O(x.s.ar.replace(/ِ$/,'ُ'),x.s.en)), v=>`${N}'s favourite season is ${v}.`);
  d.fact(`Why does ${N} like it?`, wy, Object.values(WHY), null, {why:1, noAr:1});
  const TOD = [O('مُشْمِسٌ','sunny',{t:O('عِشْرُونَ دَرَجَةً','twenty degrees'),p:O('سَنَذْهَبُ إِلَى الحَدِيقَةِ بَعْدَ العَصْرِ','we will go to the park after ʿAṣr')}),
    O('مُمْطِرٌ','rainy',{t:O('عَشْرُ دَرَجَاتٍ','ten degrees'),p:O('سَأَبْقَى فِي البَيْتِ وَأَقْرَأُ كِتَابًا','I will stay at home and read a book')}),
    O('بَارِدٌ جِدًّا','very cold',{t:O('دَرَجَتَانِ فَقَطْ','only two degrees'),p:O('سَأَلْبَسُ مِعْطَفِي قَبْلَ أَنْ أَخْرُجَ','I will put on my coat before going out')}),
    O('حَارٌّ جِدًّا','very hot',{t:O('خَمْسٌ وَثَلَاثُونَ دَرَجَةً','thirty-five degrees'),p:O('سَأَشْرَبُ مَاءً كَثِيرًا وَأَبْقَى فِي الظِّلِّ','I will drink lots of water and stay in the shade')})];
  const td = R(TOD);
  d.para();
  d.s(`اليَوْمَ الجَوُّ ${td.ar}، وَدَرَجَةُ الحَرَارَةِ ${td.t.ar}، لِذَلِكَ ${td.p.ar}.`, `Today the weather is ${td.en}, and the temperature is ${td.t.en}, so ${td.p.en}.`, [['دَرَجَةُ الحَرَارَةِ','temperature'],['الظِّلُّ','shade'],['أَبْقَى','I stay']].filter(v=>v[0]==='دَرَجَةُ الحَرَارَةِ'||td.p.ar.includes(v[0].replace(/^ال/,'').replace(/ُّ$/,'').slice(0,3))));
  d.fact(`What is the temperature today?`, td.t, TOD.map(x=>x.t), v=>`The temperature today is ${v}.`);
  d.fact(`What will ${N} do today because of the weather?`, O(td.p.ar, td.p.en.replace(/^we/,'they').replace(/^I will/,he+' will').replace(/\bmy\b/,his)), TOD.map(x=>O(x.p.ar, x.p.en.replace(/^we/,'they').replace(/^I will/,he+' will').replace(/\bmy\b/,his))), null, {why:1, noAr:1});
  const PAST = [O('نَزَلَ الثَّلْجُ بِكَثْرَةٍ، فَأُغْلِقَتِ المَدَارِسُ يَوْمَيْنِ','it snowed heavily and the schools were closed for two days',{tf:'The schools closed because of snow.'}),
    O('هَبَّتْ عَاصِفَةٌ قَوِيَّةٌ، فَسَقَطَتْ شَجَرَةٌ كَبِيرَةٌ فِي شَارِعِنَا','a strong storm blew and a big tree fell in our street',{tf:'A tree fell in their street during a storm.'}),
    O('كَانَ الجَوُّ حَارًّا جِدًّا، فَذَهَبْنَا إِلَى البَحْرِ كُلَّ أُسْبُوعٍ','it was very hot, so we went to the sea every week',{tf:'They went to the sea every week because of the heat.'})];
  const [pa,pa2] = pickN(PAST,2);
  d.s(`وَأَتَذَكَّرُ أَنَّهُ فِي السَّنَةِ المَاضِيَةِ ${pa.ar}.`, `And I remember that last year ${pa.en}.`, [['أَتَذَكَّرُ','I remember'],['الثَّلْجُ','snow'],['أُغْلِقَتْ','(it) was closed'],['عَاصِفَةٌ','storm'],['سَقَطَتْ','(it) fell'],['البَحْرُ','the sea']].filter(v=>v[0]==='أَتَذَكَّرُ'||pa.ar.includes(v[0].replace(/^ال/,'').replace(/[ٌُ]$/,'').slice(0,4))));
  d.fact(null,null,null,null,{tf:[pa.tf, pa2.tf]});
  if(Math.random()<(L==='h'?.7:.4)){
    const DU = R([
      [`وَعِنْدَمَا يَنْزِلُ المَطَرُ أَقُولُ مَا كَانَ يَقُولُهُ النَّبِيُّ ﷺ: «اللّٰهُمَّ صَيِّبًا نَافِعًا».`, `And when it rains I say what the Prophet ﷺ used to say: “O Allah, (make it) a beneficial rain.”`, [['صَيِّبًا','a downpour, rain'],['نَافِعًا','beneficial']], `What does ${N} say when it rains?`, 'O Allah, (make it) a beneficial rain'],
      [`وَإِذَا هَبَّتِ الرِّيحُ أَقُولُ كَمَا كَانَ النَّبِيُّ ﷺ يَقُولُ: «اللّٰهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا».`, `And when the wind blows I say, as the Prophet ﷺ used to say: “O Allah, I ask You for its good.”`, [['هَبَّتْ','it blew'],['الرِّيحُ','the wind'],['أَسْأَلُكَ','I ask You'],['خَيْرَهَا','its good']], `What does ${N} say when the wind blows?`, 'O Allah, I ask You for its good'],
      [`وَتَعَلَّمْتُ أَنَّ النَّبِيَّ ﷺ كَانَ يَكْشِفُ عَنْ جُزْءٍ مِنْ ثَوْبِهِ حَتَّى يُصِيبَهُ المَطَرُ، وَقَالَ: «لِأَنَّهُ حَدِيثُ عَهْدٍ بِرَبِّهِ».`, `And I learned that the Prophet ﷺ used to uncover part of his garment so the rain would touch him, and he said: “Because it has just come from its Lord.”`, [['يَكْشِفُ','he uncovers'],['ثَوْبٌ','garment'],['يُصِيبَهُ','(that) it touches him'],['حَدِيثُ عَهْدٍ','newly come']], `Why did the Prophet ﷺ let the rain touch him?`, 'because it had just come from its Lord']]);
    d.s(DU[0], DU[1], DU[2]);
    d.fact(DU[3], O('',DU[4]), [O('',DU[4]),O('','In the name of Allah'),O('','All praise is for Allah'),O('','because it was hot')], null, {why:1, noAr:1});
  }
  d.nm = [`${N} has never seen snow.`,`${N}'s family has air conditioning.`,`${N} checks the weather on ${his} phone every morning.`,`It is winter now.`];
  return d;
}

// ---------------------------------------------------------------- Hajj & ʿUmrah (past)
function myHajj(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  const hajj = Math.random()<.35;
  d.title = hajj ? O('رِحْلَتِي إِلَى الحَجِّ', `${N}'s Hajj`) : O('عُمْرَتِي الأُولَى', `${N}'s first ʿUmrah`);
  const WHO = [O('أُسْرَتِي','my family',{e3:`${his} family`}),O('أَبِي وَأُمِّي','my parents',{e3:`${his} parents`}),O('أَبِي وَجَدِّي','my father and my grandfather',{e3:`${his} father and grandfather`})];
  const WHEN = hajj ? [O('السَّنَةَ المَاضِيَةَ','last year'),O('قَبْلَ سَنَتَيْنِ','two years ago')] : [O('فِي رَمَضَانَ','in Ramadan'),O('فِي العُطْلَةِ الصَّيْفِيَّةِ','in the summer holidays'),O('فِي عُطْلَةِ الشِّتَاءِ','in the winter holidays')];
  const FROM = [O('لَنْدَنَ','London',{h:O('سِتَّ سَاعَاتٍ','six hours')}),O('بِرْمِنْغْهَامَ','Birmingham',{h:O('سِتَّ سَاعَاتٍ','six hours')}),O('القَاهِرَةِ','Cairo',{h:O('سَاعَتَيْنِ','two hours')}),O('عَمَّانَ','Amman',{h:O('سَاعَتَيْنِ','two hours')})];
  const who = R(WHO), wn = R(WHEN), fr = R(FROM);
  d.s(`${wn.ar} ذَهَبْتُ مَعَ ${who.ar} ${hajj?'لِأَدَاءِ فَرِيضَةِ الحَجِّ':'لِأَدَاءِ العُمْرَةِ'}. سَافَرْنَا بِالطَّائِرَةِ مِنْ ${fr.ar} إِلَى جُدَّةَ، وَاسْتَغْرَقَتِ الرِّحْلَةُ ${fr.h.ar}.`,
      `${cap(wn.en)} I went with ${who.en} to perform ${hajj?'the obligation of Hajj':'ʿUmrah'}. We flew from ${fr.en} to Jeddah, and the flight took ${fr.h.en}.`,
      [['أَدَاءٌ','performing'],['فَرِيضَةٌ','obligation'],['الطَّائِرَةُ','the plane'],['اسْتَغْرَقَتْ','it took (time)']].filter(v=>v[0]!=='فَرِيضَةٌ'||hajj));
  d.fact(`Who did ${N} go with?`, O(who.ar,who.e3), WHO.map(w=>O(w.ar,w.e3)).concat([O('',`${his} school`)]), v=>`${N} went with ${v}.`, {noAr:1});
  d.fact(`When did ${N} go?`, wn, WHEN.concat(hajj?[O('','in Ramadan')]:[O('','last Hajj season')]), v=>`${N} went ${v}.`);
  d.fact(`Where did they fly from?`, fr, FROM.concat([O('','Jeddah')]), v=>`They flew from ${v}.`);
  d.fact(`How long was the flight?`, fr.h, [O('','six hours'),O('','two hours'),O('','ten hours'),O('','one hour')], v=>`The flight took ${v}.`);
  if(Math.random()<(L==='h'?.8:.55)){
    const IH = R([
      [`وَقَبْلَ أَنْ نَصِلَ إِلَى المِيقَاتِ أَحْرَمْنَا فِي الطَّائِرَةِ، وَبَدَأْنَا نُرَدِّدُ التَّلْبِيَةَ: «لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ».`, `Before we reached the mīqāt we entered iḥrām on the plane, and began repeating the talbiyah: “Here I am, O Allah, here I am.”`],
      [`اغْتَسَلْنَا فِي البَيْتِ قَبْلَ السَّفَرِ، ثُمَّ أَعْلَنَ الطَّيَّارُ أَنَّنَا اقْتَرَبْنَا مِنَ المِيقَاتِ، فَأَحْرَمْنَا وَرَفَعْنَا أَصْوَاتَنَا بِالتَّلْبِيَةِ.`, `We did ghusl at home before travelling, then the pilot announced that we were near the mīqāt, so we entered iḥrām and raised our voices with the talbiyah.`],
      [`لَمْ أَنَمْ فِي الطَّائِرَةِ، لِأَنِّي كُنْتُ أَنْتَظِرُ المِيقَاتَ. وَعِنْدَمَا وَصَلْنَا إِلَيْهِ أَحْرَمْنَا، وَبَدَأَ الجَمِيعُ يُرَدِّدُونَ التَّلْبِيَةَ مَعًا.`, `I didn’t sleep on the plane, because I was waiting for the mīqāt. When we reached it we entered iḥrām, and everyone began repeating the talbiyah together.`]]);
    d.s(IH[0], IH[1], [['المِيقَاتُ','the mīqāt (boundary for iḥrām)'],['أَحْرَمْنَا','we entered iḥrām'],['التَّلْبِيَةُ','the talbiyah'],['نُرَدِّدُ','we repeat'],['اغْتَسَلْنَا','we did ghusl'],['الطَّيَّارُ','the pilot'],['اقْتَرَبْنَا','we got near']].filter(v=>IH[0].includes(v[0].replace(/^ال/,'').replace(/ُ$/,'').slice(0,4))));
    d.fact(null,null,null,null,{tf:[`They entered iḥrām during the flight.`,`They entered iḥrām after arriving in Makkah.`]});
  }
  const FEEL = [O('بَكَيْتُ مِنَ الفَرَحِ','I cried with joy',{e3:`${he} cried with joy`}),O('شَعَرْتُ بِسَكِينَةٍ عَجِيبَةٍ','I felt an amazing calm',{e3:`${he} felt an amazing calm`}),O('لَمْ أُصَدِّقْ عَيْنَيَّ','I couldn’t believe my eyes',{e3:`${he} couldn’t believe ${his} eyes`})], fe = R(FEEL);
  d.para();
  d.s(`عِنْدَمَا رَأَيْتُ الكَعْبَةَ أَوَّلَ مَرَّةٍ ${fe.ar}.`, `When I saw the Kaʿbah for the first time ${fe.en}.`, [['أَوَّلَ مَرَّةٍ','for the first time'],['سَكِينَةٌ','calm, tranquillity'],['عَجِيبَةٌ','amazing'],['أُصَدِّقْ','(did not) believe']].filter(v=>v[0]==='أَوَّلَ مَرَّةٍ'||fe.ar.includes(v[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(`How did ${N} feel on first seeing the Kaʿbah?`, O(fe.ar,fe.e3), FEEL.map(f=>O(f.ar,f.e3)).concat([O('',`${he} felt tired`)]), null, {why:1, noAr:1});
  if(hajj){
    d.s(`وَفِي يَوْمِ عَرَفَةَ وَقَفْنَا بِعَرَفَاتٍ نَدْعُو اللّٰهَ حَتَّى غُرُوبِ الشَّمْسِ، ثُمَّ بِتْنَا فِي مُزْدَلِفَةَ، وَفِي يَوْمِ العِيدِ رَمَيْنَا جَمْرَةَ العَقَبَةِ.`, `On the day of ʿArafah we stood at ʿArafāt making duʿāʾ until sunset, then we spent the night at Muzdalifah, and on the day of Eid we stoned Jamrat al-ʿAqabah.`,
        [['وَقَفْنَا','we stood'],['نَدْعُو','we supplicate'],['غُرُوبُ الشَّمْسِ','sunset'],['بِتْنَا','we spent the night'],['رَمَيْنَا','we threw, stoned']]);
    d.fact(`Until when did they stand at ʿArafāt?`, O('حَتَّى غُرُوبِ الشَّمْسِ','until sunset'), [O('حَتَّى غُرُوبِ الشَّمْسِ','until sunset'),O('','until Ẓuhr'),O('','until Fajr'),O('','until midnight')], v=>`They stood at ʿArafāt ${v}.`);
    d.fact(`Where did they spend the night after ʿArafah?`, O('مُزْدَلِفَةَ','Muzdalifah'), [O('مُزْدَلِفَةَ','Muzdalifah'),O('','Minā'),O('','Madinah'),O('','Jeddah')], v=>`They spent the night at ${v}.`, {noAr:1});
  } else {
    const RT = R([
      [`طُفْنَا حَوْلَ الكَعْبَةِ سَبْعَةَ أَشْوَاطٍ، ثُمَّ صَلَّيْنَا رَكْعَتَيْنِ خَلْفَ مَقَامِ إِبْرَاهِيمَ، ثُمَّ سَعَيْنَا بَيْنَ الصَّفَا وَالمَرْوَةِ سَبْعَةَ أَشْوَاطٍ.`, `We went around the Kaʿbah seven times, then prayed two rakʿahs behind Maqām Ibrāhīm, then walked between al-Ṣafā and al-Marwah seven times.`],
      [`بَدَأْنَا بِالطَّوَافِ، وَكَانَ المَطَافُ مُزْدَحِمًا جِدًّا، فَطُفْنَا سَبْعَةَ أَشْوَاطٍ بِبُطْءٍ. ثُمَّ صَلَّيْنَا رَكْعَتَيْنِ خَلْفَ مَقَامِ إِبْرَاهِيمَ، وَشَرِبْنَا مِنْ مَاءِ زَمْزَمَ.`, `We started with ṭawāf. The area around the Kaʿbah was very crowded, so we did seven circuits slowly. Then we prayed two rakʿahs behind Maqām Ibrāhīm, and drank Zamzam water.`],
      [`بَعْدَ الطَّوَافِ وَصَلَاةِ رَكْعَتَيْنِ خَلْفَ مَقَامِ إِبْرَاهِيمَ، صَعِدْنَا عَلَى الصَّفَا، ثُمَّ مَشَيْنَا إِلَى المَرْوَةِ، حَتَّى أَكْمَلْنَا سَبْعَةَ أَشْوَاطٍ، وَانْتَهَيْنَا عِنْدَ المَرْوَةِ.`, `After ṭawāf and praying two rakʿahs behind Maqām Ibrāhīm, we climbed al-Ṣafā, then walked to al-Marwah, until we had completed seven circuits, finishing at al-Marwah.`]]);
    d.s(RT[0], RT[1], [['طُفْنَا','we did ṭawāf'],['الطَّوَافُ','ṭawāf'],['أَشْوَاطٌ','circuits, laps'],['مَقَامُ إِبْرَاهِيمَ','the Station of Ibrāhīm'],['سَعَيْنَا','we did saʿy'],['المَطَافُ','the ṭawāf area'],['بِبُطْءٍ','slowly'],['صَعِدْنَا','we climbed'],['أَكْمَلْنَا','we completed']].filter(v=>RT[0].includes(v[0].replace(/^ال/,'').replace(/ُ$/,'').slice(0,4))));
    d.s(g(`وَفِي النِّهَايَةِ حَلَقْتُ رَأْسِي، فَانْتَهَتِ العُمْرَةُ.`,`وَفِي النِّهَايَةِ قَصَّرْتُ شَعْرِي قَلِيلًا، فَانْتَهَتِ العُمْرَةُ.`), g(`Finally I shaved my head, and the ʿUmrah was complete.`,`Finally I cut my hair a little, and the ʿUmrah was complete.`), [[g('حَلَقْتُ','قَصَّرْتُ'),g('I shaved','I shortened')]]);
    d.fact(`Where did they pray two rakʿahs?`, O('خَلْفَ مَقَامِ إِبْرَاهِيمَ','behind Maqām Ibrāhīm'), [O('خَلْفَ مَقَامِ إِبْرَاهِيمَ','behind Maqām Ibrāhīm'),O('','inside the Kaʿbah'),O('','at al-Ṣafā'),O('','in their hotel')], v=>`They prayed two rakʿahs ${v}.`);
    d.fact(null,null,null,null,{tf: RT[0].includes('زَمْزَمَ') ? [`They drank Zamzam water after praying.`,`The Kaʿbah area was almost empty.`] : RT[0].includes('انْتَهَيْنَا') ? [`They finished the saʿy at al-Marwah.`,`They finished the saʿy at al-Ṣafā.`] : [`They walked between al-Ṣafā and al-Marwah seven times.`,`They walked between al-Ṣafā and al-Marwah three times.`]});
  }
  const HARD = [O('الزِّحَامُ الشَّدِيدُ','the huge crowds'),O('الحَرُّ','the heat'),O('المَشْيُ الطَّوِيلُ','the long walking')], hd = R(HARD);
  const DAYS = [O('ثَلَاثَةَ أَيَّامٍ','three days'),O('أَرْبَعَةَ أَيَّامٍ','four days'),O('أُسْبُوعًا كَامِلًا','a whole week')], dy = R(DAYS);
  d.para();
  d.s(`كَانَ أَصْعَبُ شَيْءٍ ${hd.ar}، وَلَكِنَّنَا صَبَرْنَا. ثُمَّ زُرْنَا المَدِينَةَ، وَصَلَّيْنَا فِي المَسْجِدِ النَّبَوِيِّ ${dy.ar}.`, `The hardest thing was ${hd.en}, but we were patient. Then we visited Madinah, and prayed in the Prophet’s Mosque for ${dy.en}.`,
      [['أَصْعَبُ','hardest'],['الزِّحَامُ','crowds'],['الحَرُّ','heat'],['صَبَرْنَا','we were patient'],['زُرْنَا','we visited']].filter(v=>!['الزِّحَامُ','الحَرُّ'].includes(v[0])||hd.ar.startsWith(v[0])));
  d.fact(`What was the hardest thing?`, hd, HARD.concat([O('','the food')]), null, {why:1});
  d.fact(`How long did they stay in Madinah?`, dy, DAYS.concat([O('','one day')]), v=>`They stayed in Madinah for ${v}.`);
  const GIFT = [O('تَمْرًا مِنَ المَدِينَةِ','dates from Madinah'),O('سَجَّادَةَ صَلَاةٍ','a prayer mat'),O('مُصْحَفًا جَمِيلًا','a beautiful muṣḥaf')], gf = R(GIFT);
  const FOR = [O('لِجَدَّتِي',`for ${his} grandmother`,{e1:'for my grandmother'}),O('لِصَدِيقِي',`for ${his} friend`,{e1:'for my friend'}),O('لِمُعَلِّمِي',`for ${his} teacher`,{e1:'for my teacher'})], fo = R(FOR);
  d.s(`وَقَبْلَ أَنْ نَرْجِعَ اشْتَرَيْتُ ${gf.ar} هَدِيَّةً ${fo.ar}، وَأَحْضَرْنَا مَعَنَا مَاءَ زَمْزَمَ.`, `Before we came back I bought ${gf.en} as a present ${fo.e1}, and we brought Zamzam water with us.`, [['هَدِيَّةٌ','present'],['أَحْضَرْنَا','we brought'],['سَجَّادَةٌ','mat'],['مُصْحَفٌ','copy of the Qur’an']].filter(v=>['هَدِيَّةٌ','أَحْضَرْنَا'].includes(v[0])||gf.ar.includes(v[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(`What did ${N} buy as a present?`, gf, GIFT.concat([O('','perfume')]), v=>`${N} bought ${v} as a present.`);
  d.fact(`Who was the present for?`, O(fo.ar,fo.en), FOR.map(f=>O(f.ar,f.en)), null, {noAr:1});
  d.nm = [`${N}'s grandmother had already done Hajj.`,`They stayed in a hotel next to the Ḥaram.`,`${N} lost ${his} shoes in the mosque.`,`They went to Jabal al-Nūr.`];
  return d;
}

// ---------------------------------------------------------------- Jobs & future
function myFuture(P, L){
  const d = Doc(P), g = P.g, N = P.name.en, he = P.he, his = P.his;
  d.title = R([O('مُسْتَقْبَلِي', `${N}'s future`), O('مِهْنَةُ أَحْلَامِي', `${N}'s dream job`)]);
  const JOBS = [
    {j:O(g('طَبِيبًا','طَبِيبَةً'),'a doctor'), w:O('لِأَنِّي أُحِبُّ مُسَاعَدَةَ المَرْضَى','because '+he+' loves helping sick people',{e1:'because I love helping sick people'}), y:O('سِتَّ سَنَوَاتٍ','six years'), p:O('مُسْتَشْفًى','a hospital')},
    {j:O(g('طَبِيبَ أَسْنَانٍ','طَبِيبَةَ أَسْنَانٍ'),'a dentist'), w:O('لِأَنِّي أُحِبُّ العَمَلَ بِيَدَيَّ وَمُسَاعَدَةَ النَّاسِ','because '+he+' likes working with '+his+' hands and helping people',{e1:'because I like working with my hands and helping people'}), y:O('خَمْسَ سَنَوَاتٍ','five years'), p:O('عِيَادَةِ أَسْنَانٍ','a dental clinic')},
    {j:O(g('مُهَنْدِسًا','مُهَنْدِسَةً'),'an engineer'), w:O('لِأَنِّي أُحِبُّ بِنَاءَ الأَشْيَاءِ','because '+he+' loves building things',{e1:'because I love building things'}), y:O('أَرْبَعَ سَنَوَاتٍ','four years'), p:O('شَرِكَةِ هَنْدَسَةٍ','an engineering company')},
    {j:O(g('مُعَلِّمًا','مُعَلِّمَةً'),'a teacher'), w:O('لِأَنِّي أُحِبُّ نَشْرَ العِلْمِ','because '+he+' loves spreading knowledge',{e1:'because I love spreading knowledge'}), y:O('أَرْبَعَ سَنَوَاتٍ','four years'), p:O('مَدْرَسَةٍ ابْتِدَائِيَّةٍ','a primary school')},
    {j:O(g('مُبَرْمِجًا','مُبَرْمِجَةً'),'a programmer'), w:O('لِأَنِّي أُحِبُّ الحَاسُوبَ وَحَلَّ المُشْكِلَاتِ','because '+he+' loves computers and solving problems',{e1:'because I love computers and solving problems'}), y:O('ثَلَاثَ سَنَوَاتٍ','three years'), p:O('شَرِكَةِ بَرْمَجَةٍ','a software company')},
    {j:O(g('صَيْدَلِيًّا','صَيْدَلِيَّةً'),'a pharmacist'), w:O('لِأَنِّي أُحِبُّ الكِيمْيَاءَ','because '+he+' loves chemistry',{e1:'because I love chemistry'}), y:O('أَرْبَعَ سَنَوَاتٍ','four years'), p:O('صَيْدَلِيَّةٍ','a pharmacy')},
    {j:O(g('مُحَامِيًا','مُحَامِيَةً'),'a lawyer'), w:O('لِأَنِّي أُرِيدُ أَنْ أُدَافِعَ عَنِ المَظْلُومِينَ','because '+he+' wants to defend the wronged',{e1:'because I want to defend people who are wronged'}), y:O('ثَلَاثَ سَنَوَاتٍ','three years'), p:O('مَكْتَبِ مُحَامَاةٍ','a law firm')}];
  const [jb,alt] = pickN(JOBS,2);
  const NOW = [O(g('طَالِبٌ فِي السَّنَةِ الأَخِيرَةِ مِنَ المَدْرَسَةِ','طَالِبَةٌ فِي السَّنَةِ الأَخِيرَةِ مِنَ المَدْرَسَةِ'),'in the last year of school'),O(g('طَالِبٌ فِي السَّنَةِ الأُولَى بِالجَامِعَةِ','طَالِبَةٌ فِي السَّنَةِ الأُولَى بِالجَامِعَةِ'),'in the first year of university')], nw = R(NOW);
  d.s(`اسْمِي ${P.name.ar}، وَأَنَا ${nw.ar}. أُرِيدُ أَنْ أُصْبِحَ ${jb.j.ar} ${jb.w.ar}.`, `My name is ${N}, and I am ${nw.en.replace(/^in/,'a student in')}. I want to become ${jb.j.en} ${jb.w.e1}.`,
      [['الأَخِيرَةُ','last, final'],['أُصْبِحَ','(to) become'],['المَرْضَى','sick people'],['بِنَاءٌ','building'],['نَشْرٌ','spreading'],['حَلٌّ','solving'],['أُدَافِعَ عَنْ','(to) defend'],['المَظْلُومُونَ','the wronged']].filter(v=>['أُصْبِحَ'].includes(v[0])||(nw.ar+jb.w.ar).includes(v[0].split(' ')[0].replace(/^ال/,'').replace(/(ٌّ|ٌ|ُ|ونَ)$/,'').slice(0,4))));
  d.fact(`What job does ${N} want?`, O('',jb.j.en), JOBS.map(x=>O('',x.j.en)), v=>`${N} wants to become ${v}.`);
  d.fact(`Why does ${N} want this job?`, jb.w, JOBS.map(x=>x.w), null, {why:1, noAr:1});
  d.fact(`Where is ${N} in ${his} studies now?`, O('',nw.en), NOW.map(x=>O('',x.en)).concat([O('','in the final year of university')]), null, {why:1});
  d.s(`يَجِبُ أَنْ أَدْرُسَ ${jb.y.ar} فِي الجَامِعَةِ، وَهَذَا وَقْتٌ طَوِيلٌ، وَلَكِنَّهُ يَسْتَحِقُّ.`, `I have to study for ${jb.y.en} at university, which is a long time, but it is worth it.`, [['يَجِبُ','it is necessary, must'],['يَسْتَحِقُّ','it is worth it']]);
  d.fact(`How many years must ${N} study at university?`, jb.y, [O('','three years'),O('','four years'),O('','five years'),O('','six years')], v=>`${N} must study for ${v}.`);
  const LES = [O('يَحْتَاجُ إِلَى صَبْرٍ كَبِيرٍ','needs a lot of patience'),O('مُتْعِبٌ وَلَكِنَّهُ مُمْتِعٌ','is tiring but enjoyable'),O('يَحْتَاجُ إِلَى دِقَّةٍ','needs precision')], ls = R(LES);
  const WK = [O('أُسْبُوعًا','a week'),O('أُسْبُوعَيْنِ','two weeks'),O('شَهْرًا','a month')], wk = R(WK);
  d.para();
  d.s(`فِي الصَّيْفِ المَاضِي عَمِلْتُ ${wk.ar} فِي ${jb.p.ar.replace(/^(\S+)ً?$/,'$1')} لِأَكْتَسِبَ خِبْرَةً، وَتَعَلَّمْتُ أَنَّ هَذَا العَمَلَ ${ls.ar}.`.replace('فِي مُسْتَشْفًى','فِي مُسْتَشْفًى').replace('فِي صَيْدَلِيَّةٍ','فِي صَيْدَلِيَّةٍ'),
      `Last summer I worked for ${wk.en} at ${jb.p.en} to gain experience, and I learned that this work ${ls.en}.`,
      [['عَمِلْتُ','I worked'],['أَكْتَسِبَ','(to) gain'],['خِبْرَةٌ','experience'],['صَبْرٌ','patience'],['مُتْعِبٌ','tiring'],['مُمْتِعٌ','enjoyable'],['دِقَّةٌ','precision']].filter(v=>['عَمِلْتُ','أَكْتَسِبَ','خِبْرَةٌ'].includes(v[0])||ls.ar.includes(v[0].replace(/ٌ$/,'').slice(0,4))));
  d.fact(`Where did ${N} do work experience?`, O('',jb.p.en), JOBS.map(x=>O('',x.p.en)), v=>`${N} did work experience at ${v}.`);
  d.fact(`How long did ${N} work there?`, wk, WK.concat([O('','a year')]), v=>`${N} worked there for ${v}.`);
  d.fact(`What did ${N} learn about the work?`, ls, LES.concat([O('','is very easy')]), null, {why:1, noAr:1});
  const PR = R([
    [`وَالِدَايَ يُشَجِّعَانِنِي كَثِيرًا عَلَى هَذَا الاخْتِيَارِ.`, `My parents encourage me a lot in this choice.`, [['وَالِدَايَ','my parents'],['يُشَجِّعَانِ','they (two) encourage'],['الاخْتِيَارُ','the choice']], [`${N}'s parents support ${his} choice.`,`${N}'s parents are against ${his} choice.`]],
    [`أَمَّا أَبِي فَكَانَ يُرِيدُنِي أَنْ أُصْبِحَ ${alt.j.ar}، وَلَكِنَّهُ الآنَ يَحْتَرِمُ اخْتِيَارِي.`, `My father wanted me to become ${alt.j.en}, but now he respects my choice.`, [['يُرِيدُنِي','he wants me'],['يَحْتَرِمُ','he respects'],['اخْتِيَارٌ','choice']], [`${N}'s father wanted ${g('him','her')} to become ${alt.j.en}.`,`${N}'s father always wanted ${g('him','her')} to become ${jb.j.en}.`]],
    [`وَعَمِّي يَعْمَلُ فِي هَذَا المَجَالِ مُنْذُ عِشْرِينَ سَنَةً، وَهُوَ يَنْصَحُنِي دَائِمًا وَيُجِيبُ عَنْ أَسْئِلَتِي.`, `My uncle has worked in this field for twenty years, and he always advises me and answers my questions.`, [['عَمِّي','my uncle'],['المَجَالُ','the field'],['يَنْصَحُنِي','he advises me'],['يُجِيبُ عَنْ','he answers']], [`${N}'s uncle works in the same field.`,`${N}'s uncle thinks it is a bad choice.`]],
    [`وَمُعَلِّمَتِي فِي المَدْرَسَةِ قَالَتْ لِي إِنَّنِي مُنَاسِبٌ لِهَذَا العَمَلِ، وَهَذَا أَعْطَانِي ثِقَةً كَبِيرَةً.`.replace('مُنَاسِبٌ',g('مُنَاسِبٌ','مُنَاسِبَةٌ')), `My teacher at school told me that I am suited to this work, and that gave me a lot of confidence.`, [['مُنَاسِبٌ','suitable'],['ثِقَةٌ','confidence']], [`${N}'s teacher said ${he} is suited to the job.`,`${N}'s teacher advised ${g('him','her')} to choose another job.`]]]);
  d.s(PR[0], PR[1], PR[2]);
  d.fact(null,null,null,null,{tf:PR[3]});
  if(L==='h' || Math.random()<.5){
    const WHERE = [O('فِي بَلَدِي','in '+his+' own country',{e1:'in my own country'}),O('فِي بَلَدٍ فَقِيرٍ لِمُدَّةِ سَنَةٍ','in a poor country for a year'),O('فِي مُسْتَشْفًى خَيْرِيٍّ','in a charity hospital')].filter(x=>!x.ar.includes('مُسْتَشْفًى')||jb.j.en==='a doctor'), wr = R(WHERE);
    d.s(`وَأَنْوِي أَنْ أَعْمَلَ ${wr.ar}، لِأَنِّي أُرِيدُ أَنْ يَكُونَ عَمَلِي فِي خِدْمَةِ النَّاسِ، لَا مِنْ أَجْلِ المَالِ فَقَطْ.`, `And I intend to work ${wr.e1||wr.en}, because I want my work to be in the service of people, not only for money.`, [['أَنْوِي','I intend'],['خِدْمَةٌ','service'],['مِنْ أَجْلِ','for the sake of']]);
    d.fact(`Where does ${N} intend to work?`, wr, WHERE.concat([O('','in a big city abroad')]), null, {noAr:1});
  }
  d.nm = [`${N} has already chosen a university.`,`${N}'s brother is ${jb.j.en}.`,`${N} wants to earn a lot of money.`,`${N} got top grades last year.`];
  return d;
}

// ---------------------------------------------------------------- questions
function questions(d, L){
  const qs = [];
  const facts = shuffle(d.facts.filter(f=>f.q));
  const mcOf = f => {
    const others = shuffle(f.pool.filter(p=>p.en!==f.ans.en)).filter((p,i,a)=>a.findIndex(x=>x.en===p.en)===i).slice(0,3);
    return {type:'mc', q:f.q, opts:shuffle([f.ans.en,...others.map(o=>o.en)]), ans:f.ans.en};
  };
  const nQ = L==='h' ? 10 : 7;
  // why / inference questions first at Higher
  const why = facts.filter(f=>f.why), plain = facts.filter(f=>!f.why);
  const nWhy = L==='h' ? Math.min(3, why.length) : Math.min(1, why.length);
  why.slice(0,nWhy).forEach(f=>qs.push(mcOf(f)));
  // true / false / not mentioned
  const nTF = L==='h' ? 3 : 2;
  const stFacts = plain.filter(f=>f.st);
  const tfReady = d.facts.filter(f=>f.tf);
  const tfs = [];
  if(stFacts.length){ const f = stFacts.shift(); tfs.push({type:'tf', q:f.st(f.ans.en), opts:['True','False','Not mentioned'], ans:'True'}); plain.splice(plain.indexOf(f),1); }
  if(stFacts.length){ const f = stFacts.shift(); const wrong = R(f.pool.filter(p=>p.en!==f.ans.en)); tfs.push({type:'tf', q:f.st(wrong.en), opts:['True','False','Not mentioned'], ans:'False'}); plain.splice(plain.indexOf(f),1); }
  if(tfReady.length && Math.random()<.6){ const t=R(tfReady), right=Math.random()<.5; tfs[right?0:1]={type:'tf', q:t.tf[right?0:1], opts:['True','False','Not mentioned'], ans:right?'True':'False'}; }
  if(L==='h' && d.nm.length) tfs.push({type:'tf', q:R(d.nm), opts:['True','False','Not mentioned'], ans:'Not mentioned'});
  else if(d.nm.length && Math.random()<.5) tfs[1]={type:'tf', q:R(d.nm), opts:['True','False','Not mentioned'], ans:'Not mentioned'};
  // find the Arabic
  const arF = plain.filter(f=>!f.noAr && f.ans.ar && f.ans.ar.length<40 && f.pool.filter(p=>p.ar&&p.en!==f.ans.en).length>=2 && d.paras.flat().some(s=>s.ar.includes(f.ans.ar)));
  const findAr = [];
  if(arF.length){ const f = R(arF); plain.splice(plain.indexOf(f),1);
    const others = shuffle(f.pool.filter(p=>p.ar&&p.en!==f.ans.en&&p.ar!==f.ans.ar)).filter((p,i,a)=>a.findIndex(x=>x.ar===p.ar)===i).slice(0,3);
    findAr.push({type:'ar', q:`Find the Arabic in the text that means “${f.ans.en}”.`, opts:shuffle([f.ans.ar,...others.map(o=>o.ar)]), ans:f.ans.ar}); }
  plain.forEach(f=>{ if(qs.length + tfs.slice(0,nTF+(L==='h'?1:0)).length + findAr.length < nQ) qs.push(mcOf(f)); });
  // short of questions? use the remaining why-questions too
  why.slice(nWhy).forEach(f=>{ if(qs.length + tfs.filter(Boolean).length + findAr.length < nQ) qs.push(mcOf(f)); });
  // keep questions roughly in passage order: mc first, then true/false, then find-the-Arabic
  return [...qs, ...tfs.filter(Boolean), ...findAr];
}


const ABOUT = {day:O('يَوْمِي','my day'), family:O('أُسْرَتِي وَبَيْتِي','my family and my home'), school:O('مَدْرَسَتِي','my school'), trip:O('رِحْلَتِي الأَخِيرَةِ','my last trip'),
  market:O('يَوْمِي فِي السُّوقِ','my day at the market'), ramadan:O('رَمَضَانَ عِنْدَنَا','Ramadan at our house'), doctor:O('مَا حَدَثَ لِي الأُسْبُوعَ المَاضِي','what happened to me last week'), jumuah:O('يَوْمِ الجُمُعَةِ عِنْدِي','my Fridays'), ilm:O('دُرُوسِي الشَّرْعِيَّةِ','my Islamic studies'), quran:O('حِفْظِي','my Qur’an memorisation'), nature:O('رِحْلَتِي الأَخِيرَةِ','my last trip'), tech:O('حَيَاتِي مَعَ التِّكْنُولُوجِيَا','me and technology'), free:O('وَقْتِ فَرَاغِي','my free time'), food:O('الطَّعَامِ فِي بَيْتِنَا','food in our house'), town:O('مَدِينَتِي','my town'), weather:O('الطَّقْسِ فِي بَلَدِي','the weather where I live'), future:O('مُسْتَقْبَلِي','my future')};
function wrapEmail(d, P, topic, g){
  const N = P.name.en, f = P.sex==='f';
  let to; do to = R(NAMES[P.sex]); while(to.en===N);
  const k = f?'كِ':'كَ';
  const ab = ABOUT[topic];
  const ASK = [O(`عَنْ ${f?'يَوْمِكِ':'يَوْمِكَ'} أَنْتَ`,`about ${f?'her':'his'} own day`,{e2:'about your own day'}),O(`عَنْ ${f?'أُسْرَتِكِ':'أُسْرَتِكَ'}`,`about ${f?'her':'his'} family`,{e2:'about your family'}),O(`عَنْ ${f?'مَدْرَسَتِكِ':'مَدْرَسَتِكَ'}`,`about ${f?'her':'his'} school`,{e2:'about your school'}),O(`عَنْ ${f?'مَدِينَتِكِ':'مَدِينَتِكَ'}`,`about ${f?'her':'his'} town`,{e2:'about your town'})];
  const ask = R(ASK);
  const head = [{ar:`إِلَى: ${to.ar.replace(/[ٌُ]$/,'')}\nالمَوْضُوعُ: ${ab.ar.replace(/ِ$/,'ُ').replace('الأَخِيرَةِ','الأَخِيرَةُ').replace(/^يَوْمِ الجُمُعَةِ/,'يَوْمُ الجُمُعَةِ')}`, en:`To: ${to.en}. Subject: ${cap(ab.en)}`},
                {ar:`${f?'عَزِيزَتِي':'عَزِيزِي'} ${to.ar}، السَّلَامُ عَلَيْ${k} وَرَحْمَةُ اللّٰهِ. شُكْرًا عَلَى رِسَالَتِ${k}. أَنَا صَدِيقُ${k} الجَدِيدُ بِالمُرَاسَلَةِ، وَأُرِيدُ أَنْ أُخْبِرَ${k} عَنْ ${ab.ar}.`.replace('صَدِيقُكِ الجَدِيدُ','صَدِيقَتُكِ الجَدِيدَةُ'),
                 en:`Dear ${to.en}, peace be upon you and the mercy of Allah. Thank you for your message. I am your new penfriend, and I want to tell you about ${ab.en}.`}];
  d.paras.unshift([head[1]]); d.paras.unshift([head[0]]);
  d.paras.push([{ar:`${f?'اُكْتُبِي':'اُكْتُبْ'} لِي قَرِيبًا، وَ${f?'أَخْبِرِينِي':'أَخْبِرْنِي'} ${ask.ar}. ${f?'صَدِيقَتُكِ':'صَدِيقُكَ'}، ${P.name.ar.replace(/[ٌُ]$/,'')}.`, en:`Write to me soon, and tell me ${ask.e2}. Your friend, ${N}.`}]);
  d.vocab.unshift(['المَوْضُوعُ','subject (of an email)'],[f?'عَزِيزَتِي':'عَزِيزِي','dear'],['صَدِيقٌ بِالمُرَاسَلَةِ','penfriend'],['أُخْبِرَ','(that) I tell'],[f?'اُكْتُبِي':'اُكْتُبْ','write!'],[f?'أَخْبِرِينِي':'أَخْبِرْنِي','tell me']);
  d.fact(`Who is ${N} writing to?`, O('',to.en), NAMES[P.sex].filter(n=>n.en!==N).map(n=>O('',n.en)), v=>`${N} is writing to ${v}.`, {why:1});
  d.fact(`What does ${N} ask ${to.en} to write about?`, O('',ask.en.replace(/^about /,'')), ASK.map(a=>O('',a.en.replace(/^about /,''))), null, {why:1});
  d.fact(null,null,null,null,{tf:[`${N} and ${to.en} are new penfriends.`, `${N} and ${to.en} are cousins.`]});
}
function wrapDiary(d, topic, P){
  const DAYS = [O('السَّبْتُ','Saturday'),O('الأَحَدُ','Sunday'),O('الإِثْنَيْنِ','Monday'),O('الجُمُعَةُ','Friday')];
  const dy = R(DAYS);
  d.paras.unshift([{ar:`مُذَكِّرَاتِي — ${dy.ar}`, en:`My diary — ${dy.en}`}]);
  d.paras.push([{ar:`سَأَنَامُ الآنَ، فَأَنَا ${P.sex==='f'?'مُتْعَبَةٌ':'مُتْعَبٌ'} جِدًّا. تُصْبِحُ عَلَى خَيْرٍ يَا مُذَكِّرَاتِي!`, en:`I’m going to sleep now, I’m very tired. Good night, diary!`}]);
  d.vocab.unshift(['مُذَكِّرَاتِي','my diary'],['تُصْبِحُ عَلَى خَيْرٍ','good night']);
}

const FRAMES = {day:myDay, family:myFamily, trip:myTrip, school:mySchool, market:myMarket, ramadan:myRamadan, doctor:myDoctor, jumuah:myJumuah, ilm:myIlm, quran:myQuran, nature:myNature, manners:myManners, tech:myTech, seerah:mySeerah, free:myFree, food:myFood, town:myTown, weather:myWeather, hajj:myHajj, future:myFuture};
function makeOne(o={}){
  const level = o.level==='h' ? 'h' : 'f';
  const topic = FRAMES[o.topic] ? o.topic : R(Object.keys(FRAMES));
  const g = Math.random()<.5 ? 'm' : 'f';
  const P = {g, name:R(NAMES[g]), he:g==='m'?'he':'she', his:g==='m'?'his':'her'};
  P.g = g;
  const gfn = (m,f)=>g==='m'?m:f;
  P.sex = g;
  const d = FRAMES[topic]({...P, g:gfn}, level);
  d.paras = d.paras.filter(p=>p.length);
  // dress the passage up as a different kind of text
  const PAST = ['trip','market','doctor','nature','hajj'];
  const r = Math.random();
  let ty = 'story';
  if(r < .4 && ABOUT[topic]) ty = 'email'; else if(r < .65 && PAST.includes(topic)) ty = 'diary';
  if(ty==='email') wrapEmail(d, P, topic, gfn); else if(ty==='diary') wrapDiary(d, topic, P);
  const vocab = []; const seen = new Set();
  d.vocab.forEach(([a,e])=>{ if(!seen.has(a)){ seen.add(a); vocab.push([a,e]); } });
  return {topic, ty, title:d.title, paras:d.paras, vocab, qs:questions(d, level), words:d.paras.flat().map(s=>s.ar).join(' ').split(/\s+/).length};
}
// Variety: try several candidates and keep the one that shares the fewest sentences and
// questions with the last few passages on that topic (remembered in this browser).
const RKEY='rcRecent', KEEP=6;
const recentLoad=()=>{ try{ return JSON.parse(localStorage.getItem(RKEY))||{}; }catch(e){ return {}; } };
const recentSave=r=>{ try{ localStorage.setItem(RKEY, JSON.stringify(r)); }catch(e){} };
const sents=c=>c.paras.flat().map(s=>s.ar.slice(0,48));
const qtexts=c=>c.qs.map(q=>q.q.slice(0,60)+'|'+q.ans.slice(0,30));
function overlap(c, hist){
  if(!hist||!hist.length) return 0;
  const S=sents(c), Q=qtexts(c); let worst=0;
  hist.forEach(h=>{ const hs=new Set(h.s), hq=new Set(h.q);
    const so=S.filter(x=>hs.has(x)).length/Math.max(1,S.length), qo=Q.filter(x=>hq.has(x)).length/Math.max(1,Q.length);
    worst=Math.max(worst, .55*so+.45*qo); });
  // the most recent passages count most
  return worst;
}
function makeComprehension(o={}){
  const recent=recentLoad(); let best=null, bestSc=2;
  for(let i=0;i<15;i++){
    const c=makeOne(o), sc=overlap(c, recent[c.topic+(o.level==='h'?'h':'f')]);
    if(sc<bestSc){ best=c; bestSc=sc; }
    if(sc<.15) break;
  }
  const k=best.topic+(o.level==='h'?'h':'f');
  recent[k]=[{s:sents(best),q:qtexts(best)}, ...(recent[k]||[])].slice(0,KEEP);
  recentSave(recent);
  return best;
}
window.makeComprehension = makeComprehension;
window.COMP_TOPICS = Object.keys(FRAMES);
})();
