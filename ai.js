// "Your own topic" passages: written by Google Gemini through Firebase AI Logic (free Gemini Developer API).
// Setup (once, in the Firebase console): AI Services → AI Logic → Get started → Gemini Developer API.
// If App Check is enforced for AI Logic, also register a reCAPTCHA v3 site key under App Check and paste it below.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";
import { getAI, getGenerativeModel, GoogleAIBackend } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-ai.js";
import { initializeAppCheck, ReCaptchaV3Provider } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-app-check.js";

const RECAPTCHA_V3_SITE_KEY = "";   // paste the reCAPTCHA v3 site key here once App Check is set up

const app = initializeApp({
  apiKey: "AIzaSyAWRQSmUsWkYkzkBElg5f3MJYMQuFyWOcs",
  authDomain: "arabic-website-2674b.firebaseapp.com",
  projectId: "arabic-website-2674b",
  storageBucket: "arabic-website-2674b.firebasestorage.app",
  messagingSenderId: "577783700891",
  appId: "1:577783700891:web:ddb10104c62e1781a5153e"
}, "ai");
if (RECAPTCHA_V3_SITE_KEY) initializeAppCheck(app, { provider: new ReCaptchaV3Provider(RECAPTCHA_V3_SITE_KEY), isTokenAutoRefreshEnabled: true });
const ai = getAI(app, { backend: new GoogleAIBackend() });
const MODELS = ["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.5-flash-lite"];

const LEVELS = {
  f: { name: "Beginner (roughly GCSE Foundation)", words: "100–140", paras: "4–5", q: 8, style: "short, simple sentences; present and simple past tense; very common vocabulary; no long iḍāfah chains" },
  h: { name: "Intermediate (roughly GCSE Higher)", words: "170–230", paras: "5–6", q: 10, style: "mix of past, present and future; connectors like لِأَنَّ، لِذَلِكَ، وَلَكِنَّ، بَعْدَ أَنْ; some less common vocabulary; at least two questions must need inference" },
  x: { name: "Hard (advanced reader heading towards classical texts)", words: "280–380", paras: "5–7", q: 12, style: "rich Modern Standard Arabic close to the style of classical books: relative clauses, iḍāfah chains, كَانَ وَأَخَوَاتُهَا، إِنَّ وَأَخَوَاتُهَا، passive verbs, verbal nouns; at least four questions must need inference or understanding the writer’s view" },
};
const TYPES = ["story", "email", "diary", "letter", "article", "conversation", "interview", "notice"];

function prompt(topic, lv) {
  const L = LEVELS[lv] || LEVELS.f;
  return `You write Arabic reading-comprehension passages for a UK student learning Arabic so that they can understand the Qur'an, the Sunnah and the books of the scholars.

TOPIC chosen by the student: """${topic.slice(0, 200)}"""
LEVEL: ${L.name}. Length: ${L.words} Arabic words in ${L.paras} paragraphs. Style: ${L.style}.

Rules:
- Modern Standard Arabic with FULL tashkīl (every letter vowelled, including case endings). Use ﷺ after the Prophet's name.
- Pick a fitting text type from: ${TYPES.join(", ")}. A conversation or interview puts the speaker's name before a colon at the start of each paragraph.
- Do NOT invent or paraphrase ḥadīth, Qur'an verses, or sayings of the Companions or scholars. Only quote such a text if you are certain of its exact authentic wording; otherwise don't quote at all. Do not make up historical facts — if unsure, write a realistic everyday text about the topic instead.
- Content must be suitable for a Muslim student. If the topic is inappropriate (sexual, hateful, encouraging harm or sin), return only {"error":"short reason"}.
- Each paragraph has an accurate, natural English translation.
- Give a "glossary" covering EVERY distinct word of the Arabic text (all paragraphs, titles included), one entry per word form exactly as written with its tashkīl, without punctuation: {"w":"the word","m":"short English meaning in context","r":"the 3 or 4 root letters separated by spaces, e.g. ك ت ب (leave empty for particles and names)","f":"one short grammar note, e.g. verb · past, noun · plural, particle"}. For a word with a prefix or attached pronoun, give the whole word as written (e.g. وَكَتَبُوهَا) and its meaning with the parts explained. Do not skip common words.
- Give 10–16 vocabulary items: important words exactly as they appear in the text (with tashkīl) and their English meaning in context.
- Write exactly ${L.q} questions, in English, answerable only from the text, in the order the information appears:
  • about half "mc": question, the correct answer, and three plausible wrong answers (same length and style as the right one);
  • 3 "tf": a statement and answer "T", "F" or "NM" (not mentioned). Include at least one "NM" and one "F";
  • 1 "ar": an English meaning, the matching Arabic phrase (2–5 words) copied EXACTLY from the text, and three other Arabic phrases copied exactly from the text as wrong answers.

Return ONLY JSON in this shape:
{"type":"story","title_ar":"…","title_en":"…","paragraphs":[{"ar":"…","en":"…"}],"vocab":[{"ar":"…","en":"…"}],"glossary":[{"w":"…","m":"…","r":"…","f":"…"}],
 "questions":[{"kind":"mc","q":"…","answer":"…","wrong":["…","…","…"]},{"kind":"tf","q":"…","answer":"T"},{"kind":"ar","q":"English meaning","answer":"Arabic phrase","wrong":["…","…","…"]}]}`;
}

const plain = t => String(t || "").replace(/[ً-ْٰـ]/g, "").replace(/[أإآ]/g, "ا").replace(/\s+/g, " ").trim();


// the model's word-by-word glossary -> the site's word-list format { word: [meaning, root, note] }, used when the student taps a word
function toGloss(list) {
  const g = {};
  for (const x of (Array.isArray(list) ? list : [])) {
    if (!x || !x.w || !x.m) continue;
    const w = String(x.w).replace(/[،.:!؟?؛«»"()…—]/g, "").trim();
    if (!w || w.includes(" ") || g[w]) continue;
    g[w] = [String(x.m).slice(0, 120), String(x.r || "").replace(/[^\u0621-\u064A ]/g, "").trim(), String(x.f || "").slice(0, 80)];
  }
  return g;
}

// turn the model's JSON into the site's passage format (same as hand-written passages), dropping anything malformed
function toLib(j, topic, lv) {
  if (j.error) throw Object.assign(new Error(j.error), { code: "refused" });
  const paras = (j.paragraphs || []).filter(p => p && p.ar && p.en).map(p => [String(p.ar).trim(), String(p.en).trim()]);
  if (paras.length < 2) throw new Error("The passage came back empty — try again.");
  const text = plain(paras.map(p => p[0]).join(" "));
  const q = [];
  for (const x of j.questions || []) {
    if (!x || !x.q) continue;
    if (x.kind === "tf" && ["T", "F", "NM"].includes(x.answer)) q.push(["tf", x.q, x.answer]);
    else if (x.kind === "mc" && x.answer && Array.isArray(x.wrong) && x.wrong.length >= 2) {
      const w = [...new Set(x.wrong.map(String))].filter(o => o !== x.answer).slice(0, 3);
      if (w.length >= 2) q.push(["mc", x.q, String(x.answer), ...w]);
    } else if (x.kind === "ar" && x.answer && Array.isArray(x.wrong) && text.includes(plain(x.answer))) {
      const w = [...new Set(x.wrong.map(String))].filter(o => plain(o) !== plain(x.answer)).slice(0, 3);
      if (w.length >= 2) q.push(["ar", x.q, String(x.answer), ...w]);
    }
  }
  if (q.length < 4) throw new Error("The questions came back incomplete — try again.");
  const vocab = (j.vocab || []).filter(v => v && v.ar && v.en).map(v => [String(v.ar), String(v.en)]);
  return { id: "ai" + Date.now(), lv, tp: "own", ty: TYPES.includes(j.type) ? j.type : "article", ti: [String(j.title_ar || topic), String(j.title_en || topic)], p: paras, v: vocab, q, ai: 1, topic, g: toGloss(j.glossary) };
}

function friendly(e) {
  if (e instanceof SyntaxError) return "The AI’s answer came back cut off — try again.";
  const m = String(e && (e.message || e)) || "";
  if (/refused/.test(e && e.code)) return "The AI wouldn’t write about that topic: " + m;
  if (/app.?check|attestation|appcheck/i.test(m)) return "Firebase App Check is blocking the request. In the Firebase console go to App Check → APIs, and either add a reCAPTCHA v3 key to the site (see ai.js) or set Firebase AI Logic to “Unenforced”.";
  if (/firebasevertexai|not been used|disabled|SERVICE_DISABLED|api-not-enabled|PERMISSION_DENIED/i.test(m)) return "AI isn’t switched on for this Firebase project yet. In the Firebase console go to AI Services → AI Logic → Get started, and choose the Gemini Developer API.";
  if (/quota|429|RESOURCE_EXHAUSTED|rate/i.test(m)) return "The free AI allowance is used up for now — try again in a minute (or tomorrow if it keeps happening).";
  if (/fetch|network|Failed to fetch/i.test(m)) return "Couldn’t reach the AI — check your internet connection.";
  return m.replace(/^\[?FirebaseError\]?:?\s*/i, "").slice(0, 300) || "Something went wrong — try again.";
}

async function write(topic, lv) {
  let last;
  for (const name of MODELS) {
    try {
      const model = getGenerativeModel(ai, { model: name, generationConfig: { responseMimeType: "application/json", temperature: 1 } });
      const res = await model.generateContent(prompt(topic, lv));
      let t = res.response.text().trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
      return toLib(JSON.parse(t), topic, lv);
    } catch (e) {
      last = e;
      // only fall back to the next model when this one isn't available; otherwise report straight away
      if (!/not found|404|unsupported|is not available|model/i.test(String(e && e.message))) break;
    }
  }
  throw new Error(friendly(last));
}

// ---------- speaking dialogues: a short conversation on the student's topic ----------
const DLG_LV = { 1: "Beginner: very short lines (3–7 words), present tense, the commonest words",
                 2: "Intermediate: lines of 5–10 words, past/present/future, everyday vocabulary",
                 3: "Advanced: lines of 7–14 words, connectors and richer vocabulary, still natural speech" };
function dlgPrompt(topic, lv) {
  return `You write short spoken dialogues in Modern Standard Arabic (fuṣḥā) for a UK Muslim student practising SPEAKING. The student says the lines of person "b"; the website says the lines of person "a".

SITUATION / TOPIC chosen by the student: """${String(topic).slice(0, 200)}"""
LEVEL: ${DLG_LV[lv] || DLG_LV[1]}.

Rules:
- 8 to 12 lines in total, alternating between "a" and "b" (either may start). Natural, polite, realistic conversation for that situation.
- FULL tashkīl on every word including case endings. Fuṣḥā only, no dialect. Address the student as a man (masculine forms).
- Islamic greetings and phrases where natural (السَّلَامُ عَلَيْكُمْ، إِنْ شَاءَ اللهُ، جَزَاكَ اللهُ خَيْرًا…). Do NOT quote or invent ḥadīth or Qur'an.
- Each line has a natural English translation.
- Give a "glossary" covering EVERY distinct word of the Arabic text (all paragraphs, titles included), one entry per word form exactly as written with its tashkīl, without punctuation: {"w":"the word","m":"short English meaning in context","r":"the 3 or 4 root letters separated by spaces, e.g. ك ت ب (leave empty for particles and names)","f":"one short grammar note, e.g. verb · past, noun · plural, particle"}. For a word with a prefix or attached pronoun, give the whole word as written (e.g. وَكَتَبُوهَا) and its meaning with the parts explained. Do not skip common words.
- Give "a" a short role name in English (e.g. "Shopkeeper", "Friend", "Teacher").
- Content must be suitable for a Muslim student. If the topic is inappropriate, return only {"error":"short reason"}.

Return ONLY JSON: {"title_ar":"…","title_en":"…","a":"Role name","lines":[{"who":"a","ar":"…","en":"…"},{"who":"b","ar":"…","en":"…"}],"glossary":[{"w":"…","m":"…","r":"…","f":"…"}]}`;
}
async function dialogue(topic, lv) {
  let last;
  for (const name of MODELS) {
    try {
      const model = getGenerativeModel(ai, { model: name, generationConfig: { responseMimeType: "application/json", temperature: 1 } });
      const res = await model.generateContent(dlgPrompt(topic, lv));
      const j = JSON.parse(res.response.text().trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""));
      if (j.error) throw Object.assign(new Error(j.error), { code: "refused" });
      const l = (j.lines || []).filter(x => x && (x.who === "a" || x.who === "b") && x.ar && x.en).map(x => [x.who, String(x.ar).trim(), String(x.en).trim()]);
      if (l.length < 4 || !l.some(x => x[0] === "b") || !l.some(x => x[0] === "a")) throw new Error("The conversation came back incomplete — try again.");
      return { id: "ai" + Date.now(), lv: +lv || 1, ar: String(j.title_ar || topic), en: String(j.title_en || topic), a: String(j.a || "Partner").slice(0, 30), b: "You", l, ai: 1, topic, g: toGloss(j.glossary) };
    } catch (e) {
      last = e;
      if (!/not found|404|unsupported|is not available|model/i.test(String(e && e.message))) break;
    }
  }
  throw new Error(friendly(last));
}

// ---------- listening talks: one person speaking, with questions in Arabic and English ----------
const TALK_LV = { 1: "Easy: 3 parts of 2 sentences each, mostly present tense, common words",
                  2: "Medium: 4 parts of 2–3 sentences each, past/present/future, everyday and Islamic vocabulary",
                  3: "Harder: 4–5 parts of 3–4 sentences each, connectors (لَكِنَّ، بَلْ، إِلَّا أَنَّ، بَيْنَمَا), richer vocabulary, like a real lecture, khutbah or news report" };
function talkPrompt(topic, lv) {
  return `You write LISTENING exercises in Modern Standard Arabic (fuṣḥā) for a UK Muslim student. One person speaks (a monologue: announcement, talk, story, lecture, report, message…); the student listens and answers questions.

TOPIC chosen by the student: """${String(topic).slice(0, 200)}"""
LEVEL: ${TALK_LV[lv] || TALK_LV[2]}.

Rules:
- FULL tashkīl on every Arabic word including case endings. Fuṣḥā only. Natural spoken style for that kind of speaker.
- Each part has a natural English translation.
- Do NOT quote or invent ḥadīth or Qur'an text; facts about scholars or history must be well-established — if unsure, leave the detail out.
- 6 or 7 questions that are genuinely hard to answer without understanding the audio:
  * Build the talk with traps: mention several numbers, times, places and people, and include at least one CHANGE or correction (e.g. "not X but Y", "it was going to be X, now it is Y").
  * WRONG options must mostly be things that ARE mentioned in the talk but do not answer the question (the old time, the other person, the other place). Never use obviously silly options.
  * Correct options should PARAPHRASE the talk rather than copy its exact words, so the student cannot just match sounds.
  * At least 2 questions ask WHY, or what the speaker MEANS / implies, not only what was said.
  * Spread the questions over all the parts.
- Every question is given in BOTH Arabic (fully vowelled) and English. Multiple-choice: 1 correct answer + 3 plausible wrong answers, each in Arabic and English. Include 1 or 2 true/false statements.
- "part" is the 0-based index of the part that contains the answer.
- Suitable for a Muslim student. If the topic is inappropriate, return only {"error":"short reason"}.

Return ONLY JSON:
{"title_ar":"…","title_en":"…","speaker_ar":"…","speaker_en":"e.g. A teacher","context_en":"one sentence setting the scene, no answers",
 "parts":[{"ar":"…","en":"…"}],
 "questions":[{"kind":"mc","part":0,"q_ar":"…","q_en":"…","answer":{"ar":"…","en":"…"},"wrong":[{"ar":"…","en":"…"},{"ar":"…","en":"…"},{"ar":"…","en":"…"}]},
              {"kind":"tf","part":1,"q_ar":"statement…","q_en":"statement…","answer":true}]}`;
}
async function talk(topic, lv) {
  let last;
  for (const name of MODELS) {
    try {
      const model = getGenerativeModel(ai, { model: name, generationConfig: { responseMimeType: "application/json", temperature: 1 } });
      const res = await model.generateContent(talkPrompt(topic, lv));
      const j = JSON.parse(res.response.text().trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""));
      if (j.error) throw Object.assign(new Error(j.error), { code: "refused" });
      const p = (j.parts || []).filter(x => x && x.ar && x.en).map(x => [String(x.ar).trim(), String(x.en).trim()]);
      const n = p.length, q = [];
      for (const x of j.questions || []) {
        if (!x || !x.q_ar || !x.q_en) continue;
        const pt = Math.max(0, Math.min(n - 1, +x.part || 0));
        if (x.kind === "tf" && typeof x.answer === "boolean") q.push(["t", pt, String(x.q_ar), String(x.q_en), x.answer]);
        else if (x.kind === "mc" && x.answer && x.answer.ar && x.answer.en && Array.isArray(x.wrong)) {
          const w = x.wrong.filter(o => o && o.ar && o.en && o.ar !== x.answer.ar).slice(0, 3).map(o => [String(o.ar), String(o.en)]);
          if (w.length >= 2) q.push(["m", pt, String(x.q_ar), String(x.q_en), [String(x.answer.ar), String(x.answer.en)], ...w]);
        }
      }
      if (n < 2 || q.length < 4) throw new Error("The talk came back incomplete — try again.");
      return { id: "ai" + Date.now(), lv: +lv || 2, who: [String(j.speaker_ar || "مُتَكَلِّمٌ"), String(j.speaker_en || "A speaker").slice(0, 40)],
               ctx: String(j.context_en || topic).slice(0, 200), ti: [String(j.title_ar || topic), String(j.title_en || topic)], p, q, ai: 1, topic };
    } catch (e) {
      last = e;
      if (!/not found|404|unsupported|is not available|model/i.test(String(e && e.message))) break;
    }
  }
  throw new Error(friendly(last));
}


// ---------- speaking: Gemini listens to the student's recording ----------
// audio: base64 WAV (16 kHz mono). target: the Arabic the student was meant to say (empty when answering freely).
function hearPrompt(target, mode, en) {
  if (mode === "task") return `You are a patient Arabic teacher listening to a UK student of Modern Standard / Qur'anic Arabic doing a speaking task.
TASK: """${en || ""}"""

1. "heard": write EXACTLY what the student said in Arabic script, with the tashkīl you actually heard. Do NOT correct mistakes. If there is no speech or it is not Arabic, give "".
2. "tips": up to 3 short, kind tips in English on the most important mistakes (grammar, word choice, case endings, sounds), naming the word; mention if they did not do the task. If it was good, one line of praise.
3. "better": the student's answer rewritten as correct, natural, fully vowelled fuṣḥā (keep their ideas, a little richer if natural).

Return ONLY JSON: {"heard":"…","tips":["…"],"better":"…"}`;
  const task = mode === "ask"
    ? `The student was asked: """${target}""" (${en || ""}) and answered out loud. Check the Arabic of the answer.`
    : target ? `The student was trying to say: """${target}"""${en ? ` (${en})` : ""}.` : "The student spoke freely.";
  return `You are a patient Arabic teacher listening to a UK student of Modern Standard / Qur'anic Arabic.
${task}

1. "heard": write EXACTLY what the student said in Arabic script, with the tashkīl you actually heard (including the endings they pronounced). Do NOT correct their mistakes and do NOT fill in words they skipped. If there is no speech, or it is not Arabic, give "".
2. "tips": up to 3 short, kind tips in English on the most important mistakes — wrong or missing words, wrong vowels or case endings, and sounds that came out wrong (e.g. ح said as ه, ع missing, ق said as ك, ض/ظ/ص/ط too soft, short vs long vowels). Name the word. If it was good, one short line of praise.${mode === "ask" ? `
3. "better": the student's answer rewritten in correct, fully vowelled Arabic (keep their meaning).` : ""}

Return ONLY JSON: {"heard":"…","tips":["…"]${mode === "ask" ? `,"better":"…"` : ""}}`;
}
async function hear(audio, target, mode, en) {
  // Ask the fast model and the usual model at the same time and take whichever answers first.
  const t0 = performance.now();
  const one = async (name, gc) => {
    const model = getGenerativeModel(ai, { model: name, generationConfig: { responseMimeType: "application/json", temperature: 0.2, ...gc } });
    const res = await model.generateContent([hearPrompt(target || "", mode, en), { inlineData: { data: audio, mimeType: "audio/wav" } }]);
    const j = JSON.parse(res.response.text().trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""));
    return { heard: String(j.heard || "").trim(), model: name, secs: Math.round((performance.now() - t0) / 100) / 10,
             tips: (Array.isArray(j.tips) ? j.tips : []).map(String).filter(Boolean).slice(0, 3), better: j.better ? String(j.better) : "" };
  };
  const racers = [one("gemini-3.5-flash-lite", {}), one(MODELS[0], {})];
  try { return await Promise.any(racers); }
  catch (agg) {
    const errs = (agg && agg.errors) || [agg];
    errs.forEach(e => console.warn("Gemini listener:", e));
    for (const name of MODELS.slice(1)) { try { return await one(name, {}); } catch (e) { errs.push(e); } }
    throw new Error(friendly(errs[errs.length - 1]));
  }
}

window.AIPassage = { write, dialogue, talk, hear };
window.dispatchEvent(new Event("aiready"));
