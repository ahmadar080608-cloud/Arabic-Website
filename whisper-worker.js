// On-device speech recognition (OpenAI Whisper through Transformers.js), run in a background worker so the page stays responsive.
// Used by the Speaking section as the backup listener when Gemini can't be reached, or always if the student chooses "on this device only".
// Models (downloaded once by the browser, then cached):
//   everyday Arabic : onnx-community/whisper-base        (OpenAI Whisper base, Apache-2.0)
//   Qurʾān recitation: iqbalaesthetic/Basira              (tarteel-ai/whisper-base-ar-quran, fine-tuned on recitation; Apache-2.0)
import { pipeline, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";

env.allowLocalModels = false;
const MODELS = { general: "onnx-community/whisper-base", quran: "iqbalaesthetic/Basira" };
const cache = {};

async function load(kind) {
  if (cache[kind]) return cache[kind];
  const id = MODELS[kind] || MODELS.general;
  const progress = p => { if (p && p.status === "progress" && p.total) postMessage({ type: "progress", kind, file: p.file, pct: Math.round(100 * p.loaded / p.total) }); };
  const tries = [];
  if (self.navigator && navigator.gpu) tries.push({ device: "webgpu", dtype: "q4" });
  tries.push({ device: "wasm", dtype: "q8" });
  let last;
  for (const t of tries) {
    try { cache[kind] = await pipeline("automatic-speech-recognition", id, { ...t, progress_callback: progress }); return cache[kind]; }
    catch (e) { last = e; }
  }
  throw last;
}

onmessage = async e => {
  const { id, kind, audio } = e.data || {};
  try {
    const asr = await load(kind);
    postMessage({ type: "progress", kind, pct: 100, ready: true });
    const out = await asr(audio, { language: "arabic", task: "transcribe", chunk_length_s: 30 });
    postMessage({ type: "done", id, text: String((out && out.text) || "").trim() });
  } catch (err) {
    postMessage({ type: "error", id, message: String((err && err.message) || err) });
  }
};
