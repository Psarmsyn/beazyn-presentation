// Builds the Radio 1 demo spot (30 s, English) from the script in the creative pack
// (keymobile-creative-pack-2026-12-22/11-radio-scripts.html), with no outside audio:
//   - voice-over: macOS `say` (synthetic, a stand-in for the voice artist)
//   - SFX: school bell, market chatter, phone notification, made here
//   - music: an original Afro-pop bed composed in code, plus a four-note KeyMobile sound logo
// Output: public/audio/radio-1.m4a and content/radio-peaks.ts (waveform for the player).
//
//   node scripts/radio/build-radio-1.mjs        (macOS only: needs `say` and `afconvert`)

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "radio1-"));
const SR = 44100;
const VOICE = "Samantha";
const RATE = 168;

// ------------------------------------------------------------------ helpers

function speak(text, voice = VOICE, rate = RATE) {
  const f = path.join(TMP, `v${Math.random().toString(36).slice(2)}.wav`);
  execFileSync("say", ["-v", voice, "-r", String(rate), "-o", f, "--file-format=WAVE", "--data-format=LEI16@44100", text]);
  return readWav(f);
}

function readWav(f) {
  const b = fs.readFileSync(f);
  let o = 12;
  while (o < b.length) {
    const id = b.toString("ascii", o, o + 4);
    const size = b.readUInt32LE(o + 4);
    if (id === "data") {
      const n = size / 2;
      const out = new Float32Array(n);
      for (let i = 0; i < n; i++) out[i] = b.readInt16LE(o + 8 + i * 2) / 32768;
      return trim(out);
    }
    o += 8 + size + (size % 2);
  }
  throw new Error("no data chunk in " + f);
}

function trim(x, th = 0.004) {
  let a = 0, z = x.length - 1;
  while (a < z && Math.abs(x[a]) < th) a++;
  while (z > a && Math.abs(x[z]) < th) z--;
  return x.slice(Math.max(0, a - 200), Math.min(x.length, z + 400));
}

const sec = (s) => Math.round(s * SR);

/** Simple stereo bus. */
class Bus {
  constructor(len) {
    this.L = new Float32Array(len);
    this.R = new Float32Array(len);
  }
  add(x, at, gain = 1, pan = 0) {
    const s = sec(at);
    const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
    const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
    for (let i = 0; i < x.length && s + i < this.L.length; i++) {
      if (s + i < 0) continue;
      this.L[s + i] += x[i] * gl;
      this.R[s + i] += x[i] * gr;
    }
  }
}

function lowpass(x, hz) {
  const a = 1 - Math.exp((-2 * Math.PI * hz) / SR);
  const y = new Float32Array(x.length);
  let v = 0;
  for (let i = 0; i < x.length; i++) y[i] = v += a * (x[i] - v);
  return y;
}
function highpass(x, hz) {
  const lp = lowpass(x, hz);
  return x.map((v, i) => v - lp[i]);
}

// A deterministic random source, so the build is repeatable.
let seed = 20261229;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

function tone(f, dur, { partials = [[1, 1]], attack = 0.005, decay = 0.4, sustain = 0, release = 0.05 } = {}) {
  const n = sec(dur + release);
  const y = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let env = t < attack ? t / attack : sustain + (1 - sustain) * Math.exp(-(t - attack) / decay);
    if (t > dur) env *= Math.max(0, 1 - (t - dur) / release);
    let s = 0;
    for (const [m, a, d] of partials) s += a * Math.sin(2 * Math.PI * f * m * t) * (d ? Math.exp(-t / d) : 1);
    y[i] = s * env;
  }
  return y;
}

function noise(dur) {
  const y = new Float32Array(sec(dur));
  for (let i = 0; i < y.length; i++) y[i] = rnd() * 2 - 1;
  return y;
}

// ------------------------------------------------------------------ voice-over (script as written)

const VO = [
  "Life is made up of moments that matter. [[slnc 250]] The moments we work hard for. [[slnc 200]] The memories we look forward to. [[slnc 200]] The people we show up for.",
  "With KeyMobile from Keystone Bank, transfers, bills, airtime and flights are all in one app. [[slnc 150]] Convenient, secure, and always with you.",
  "KeyMobile.",
  "The Key to Every Moment That Matters.",
  "Download or upgrade today. [[slnc 250]] Keystone Bank. [[slnc 120]] We grow together.",
].map((t) => speak(t));

const len = (x) => x.length / SR;
const START = 3.3; // after the opening SFX
const GAP = [0.55, 0.55, 0.85, 0.45]; // gap after each clip; the sound logo sits after "KeyMobile."
const at = [START];
for (let i = 1; i < VO.length; i++) at.push(at[i - 1] + len(VO[i - 1]) + GAP[i - 1]);
const voEnd = at[4] + len(VO[4]);
const TOTAL = Math.max(30, voEnd + 1.2);
console.log("VO clips", VO.map((v, i) => `${at[i].toFixed(2)}+${len(v).toFixed(2)}`).join("  "), "→ ends", voEnd.toFixed(2), "total", TOTAL.toFixed(2));
if (voEnd > 29.2) console.warn("! VO runs long for a 30 s spot; raise RATE");

const N = sec(TOTAL);
const vox = new Bus(N);
VO.forEach((v, i) => vox.add(highpass(v, 90), at[i], 0.92, 0));

// ------------------------------------------------------------------ SFX: morning sounds

const sfx = new Bus(N);
// Hand bell: three strikes, inharmonic partials
for (const [t, p] of [[0.15, -0.3], [0.5, -0.25], [0.85, -0.3]]) {
  sfx.add(tone(1320, 1.4, { partials: [[1, 0.7], [2.76, 0.35, 0.5], [5.4, 0.15, 0.2], [8.9, 0.06, 0.1]], attack: 0.002, decay: 0.55 }), t, 0.22, p);
}
// Market chatter: several voices with stall calls, pushed back and low-passed
const CALLS = [
  ["Fred", "Come and buy, come and buy!"], ["Karen", "How much is this one?"], ["Daniel", "Fresh tomatoes, fresh pepper."],
  ["Tessa", "Customer, you are welcome."], ["Ralph", "Bring it here, bring it here."], ["Moira", "Make it two for me."],
  ["Rishi", "Last price, last price."], ["Kathy", "Give me the big one."],
];
for (const [v, line] of CALLS) {
  const c = lowpass(speak(line, v, 185 + Math.floor(rnd() * 30)), 1800);
  sfx.add(c, 0.6 + rnd() * 1.9, 0.07 + rnd() * 0.04, rnd() * 1.6 - 0.8);
}
const crowd = lowpass(highpass(noise(3.6), 200), 1200);
for (let i = 0; i < crowd.length; i++) {
  const t = i / SR;
  crowd[i] *= Math.min(1, t / 0.8) * Math.min(1, (3.6 - t) / 0.9) * (0.8 + 0.2 * Math.sin(t * 7));
}
sfx.add(crowd, 0.5, 0.05, 0);
// Phone notification: two bright tones, the cue for the music
sfx.add(tone(mtof(91), 0.09, { partials: [[1, 1], [2, 0.2]], decay: 0.12 }), 2.75, 0.22, 0.15);
sfx.add(tone(mtof(96), 0.16, { partials: [[1, 1], [2, 0.2]], decay: 0.2 }), 2.86, 0.22, 0.15);

// ------------------------------------------------------------------ music: original Afro-pop bed, 104 BPM

const BPM = 104;
const BEAT = 60 / BPM;
const STEP = BEAT / 4; // 16th
const BAR = BEAT * 4;
const M0 = 2.95; // music start
const music = new Bus(N);
// C, Am, F, G (I–vi–IV–V)
const CHORDS = [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 55]];
const bars = Math.ceil((TOTAL - M0) / BAR) + 1;

for (let b = 0; b < bars; b++) {
  const t0 = M0 + b * BAR;
  const ch = CHORDS[b % 4];
  // Pad: soft electric-piano/pad voicing an octave up
  for (const n of ch) {
    music.add(lowpass(tone(mtof(n + 12), BAR * 0.95, { partials: [[1, 1], [2, 0.35], [3, 0.12], [1.003, 0.6]], attack: 0.25, decay: 2.5, sustain: 0.55, release: 0.3 }), 1600), t0, 0.045, n % 2 ? -0.35 : 0.35);
  }
  // Bass: root on 1, and on the "and" of 2 and 3 (3-3-2 feel)
  for (const [s, oct] of [[0, 0], [6, 0], [10, 12], [12, 0]]) {
    music.add(tone(mtof(ch[0] - 12 + oct), STEP * 2.2, { partials: [[1, 1], [2, 0.25]], attack: 0.004, decay: 0.28 }), t0 + s * STEP, 0.2, 0);
  }
  // Marimba arpeggio, syncopated
  const ARP = [[0, 2], [3, 1], [6, 2], [8, 3], [10, 1], [13, 2], [14, 3]];
  for (const [s, k] of ARP) {
    const note = ch[k] + 24 - (ch[k] + 24 > 79 ? 12 : 0);
    music.add(tone(mtof(note), 0.3, { partials: [[1, 1], [3.93, 0.28, 0.04], [9.2, 0.05, 0.015]], attack: 0.002, decay: 0.22 }), t0 + s * STEP, 0.085, s % 2 ? 0.4 : -0.2);
  }
  // Drums: kick, shaker, rim
  for (const s of [0, 7, 8, 11]) {
    const k = new Float32Array(sec(0.35));
    let ph = 0;
    for (let i = 0; i < k.length; i++) {
      const t = i / SR;
      ph += (2 * Math.PI * (48 + 90 * Math.exp(-t / 0.03))) / SR;
      k[i] = Math.sin(ph) * Math.exp(-t / 0.12);
    }
    music.add(k, t0 + s * STEP, s === 0 ? 0.42 : 0.28, 0);
  }
  for (let s = 0; s < 16; s++) {
    const h = highpass(noise(0.06), 6000);
    for (let i = 0; i < h.length; i++) h[i] *= Math.exp(-i / SR / 0.018);
    music.add(h, t0 + s * STEP + (s % 2 ? STEP * 0.12 : 0), [0.09, 0.04, 0.06, 0.05][s % 4], 0.3);
  }
  for (const s of [3, 6, 10, 12]) {
    const r = lowpass(highpass(noise(0.05), 1400), 5000);
    for (let i = 0; i < r.length; i++) r[i] *= Math.exp(-i / SR / 0.012);
    music.add(r, t0 + s * STEP, 0.12, -0.3);
  }
}

// Sound logo: four rising bell notes right after "KeyMobile."
const LOGO_AT = at[2] + len(VO[2]) + 0.08;
[[67, 0], [72, 0.16], [76, 0.32], [79, 0.48]].forEach(([n, d], i) => {
  const bell = tone(mtof(n + 12), 1.2, { partials: [[1, 1], [2, 0.3, 0.4], [3.01, 0.15, 0.25], [4.2, 0.05, 0.1]], attack: 0.002, decay: i === 3 ? 0.9 : 0.45 });
  music.add(bell, LOGO_AT + d, 0.16, [-0.4, -0.1, 0.15, 0.35][i]);
});

// Music level: silent under the opening SFX, ducked under the voice, up at the gaps and the end
function musicGain(t) {
  if (t < M0) return 0;
  const inVO = at.some((a, i) => t > a - 0.15 && t < a + len(VO[i]) + 0.1);
  let g = inVO ? 0.38 : 0.85;
  if (t > LOGO_AT - 0.05 && t < LOGO_AT + 1.2) g = 0.95;
  if (t > voEnd + 0.1) g = 0.95;
  g *= Math.min(1, (t - M0) / 0.4);
  g *= Math.min(1, Math.max(0, (TOTAL - t) / 1.4));
  return g;
}
// Smooth the gain so ducking does not click
const gainCurve = new Float32Array(N);
let gs = 0;
for (let i = 0; i < N; i++) {
  gs += (musicGain(i / SR) - gs) * (1 - Math.exp(-1 / (SR * 0.09)));
  gainCurve[i] = gs;
}

// ------------------------------------------------------------------ mix, limit, write

const L = new Float32Array(N);
const R = new Float32Array(N);
for (let i = 0; i < N; i++) {
  L[i] = vox.L[i] + sfx.L[i] + music.L[i] * gainCurve[i];
  R[i] = vox.R[i] + sfx.R[i] + music.R[i] * gainCurve[i];
}
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = 0.89 / peak;
const sat = (x) => Math.tanh(x * 1.15) / Math.tanh(1.15);
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(sat(L[i] * norm) * 32000), 44 + i * 4);
  buf.writeInt16LE(Math.round(sat(R[i] * norm) * 32000), 46 + i * 4);
}
const wav = path.join(TMP, "radio-1.wav");
fs.writeFileSync(wav, buf);
fs.mkdirSync(path.join(ROOT, "public/audio"), { recursive: true });
const out = path.join(ROOT, "public/audio/radio-1.m4a");
execFileSync("afconvert", ["-f", "m4af", "-d", "aac", "-b", "160000", wav, out]);
fs.copyFileSync(wav, path.join(ROOT, "assets-src/radio-1-master.wav"));

// Waveform peaks for the player (drawn, so it works offline)
const BINS = 180;
const peaks = [];
for (let b = 0; b < BINS; b++) {
  let m = 0;
  for (let i = Math.floor((b * N) / BINS); i < Math.floor(((b + 1) * N) / BINS); i++) m = Math.max(m, Math.abs(L[i] * norm), Math.abs(R[i] * norm));
  peaks.push(+Math.min(1, m).toFixed(3));
}
const cues = { vo: at.map((a, i) => [+a.toFixed(2), +(a + len(VO[i])).toFixed(2)]), logo: +LOGO_AT.toFixed(2), total: +TOTAL.toFixed(2) };
fs.writeFileSync(
  path.join(ROOT, "content/radio-peaks.ts"),
  `// Generated by scripts/radio/build-radio-1.mjs. Do not edit by hand.\nexport const RADIO_1_PEAKS = ${JSON.stringify(peaks)};\nexport const RADIO_1_CUES = ${JSON.stringify(cues)};\n`,
);
console.log("wrote", path.relative(ROOT, out), (fs.statSync(out).size / 1024).toFixed(0) + " KB", "cues", JSON.stringify(cues));
fs.rmSync(TMP, { recursive: true, force: true });
