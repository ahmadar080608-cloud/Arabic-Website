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
- Give 10–16 vocabulary items: important words exactly as they appear in the text (with tashkīl) and their English meaning in context.
- Write exactly ${L.q} questions, in English, answerable only from the text, in the order the information appears:
  • about half "mc": question, the correct answer, and three plausible wrong answers (same length and style as the right one);
  • 3 "tf": a statement and answer "T", "F" or "NM" (not mentioned). Include at least one "NM" and one "F";
  • 1 "ar": an English meaning, the matching Arabic phrase (2–5 words) copied EXACTLY from the text, and three other Arabic phrases copied exactly from the text as wrong answers.

Return ONLY JSON in this shape:
{"type":"story","title_ar":"…","title_en":"…","paragraphs":[{"ar":"…","en":"…"}],"vocab":[{"ar":"…","en":"…"}],
 "questions":[{"kind":"mc","q":"…","answer":"…","wrong":["…","…","…"]},{"kind":"tf","q":"…","answer":"T"},{"kind":"ar","q":"English meaning","answer":"Arabic phrase","wrong":["…","…","…"]}]}`;
}

const plain = t => String(t || "").replace(/[ً-ْٰـ]/g, "").replace(/[أإآ]/g, "ا").replace(/\s+/g, " ").trim();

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
  return { id: "ai" + Date.now(), lv, tp: "own", ty: TYPES.includes(j.type) ? j.type : "article", ti: [String(j.title_ar || topic), String(j.title_en || topic)], p: paras, v: vocab, q, ai: 1, topic };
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

window.AIPassage = { write };
window.dispatchEvent(new Event("aiready"));
