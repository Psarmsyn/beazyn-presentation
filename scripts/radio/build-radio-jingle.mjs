// Builds the radio jingle mix for the Radio scene from Beazyn's jingle (assets-src/radio/KEYSTONE.mp3).
// The jingle is used as supplied. Around it this script adds, with no outside audio:
//   - an opening of "morning sounds" from the radio script: hand bell, market chatter, phone notification
//   - market ambience under the first bars, fading out as the song takes over
//   - the four-note KeyMobile sound logo after the song ends
//   - light finishing: rumble filter, level match and a soft limiter
// Output: public/audio/radio-jingle.m4a and content/radio-peaks.ts (waveform and cue times for the player).
//
//   node scripts/radio/build-radio-jingle.mjs        (macOS only: needs `say` and `afconvert`)

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SRC = path.join(ROOT, "assets-src/radio/KEYSTONE.mp3");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "jingle-"));
const SR = 44100;
const sec = (s) => Math.round(s * SR);

// ------------------------------------------------------------------ io

function readWav(f, { stereo = false } = {}) {
  const b = fs.readFileSync(f);
  let o = 12, ch = 1;
  while (o < b.length) {
    const id = b.toString("ascii", o, o + 4);
    const size = b.readUInt32LE(o + 4);
    if (id === "fmt ") ch = b.readUInt16LE(o + 10);
    if (id === "data") {
      const n = size / 2 / ch;
      const L = new Float32Array(n), R = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        L[i] = b.readInt16LE(o + 8 + i * ch * 2) / 32768;
        R[i] = ch > 1 ? b.readInt16LE(o + 8 + (i * ch + 1) * 2) / 32768 : L[i];
      }
      return stereo ? [L, R] : L;
    }
    o += 8 + size + (size % 2);
  }
  throw new Error("no data chunk in " + f);
}

function speak(text, voice, rate) {
  const f = path.join(TMP, `v${Math.random().toString(36).slice(2)}.wav`);
  execFileSync("say", ["-v", voice, "-r", String(rate), "-o", f, "--file-format=WAVE", "--data-format=LEI16@44100", text]);
  return readWav(f);
}

// ------------------------------------------------------------------ dsp helpers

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
const highpass = (x, hz) => {
  const lp = lowpass(x, hz);
  return x.map((v, i) => v - lp[i]);
};
let seed = 20261229;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
function tone(f, dur, { partials = [[1, 1]], attack = 0.005, decay = 0.4, release = 0.05 } = {}) {
  const n = sec(dur + release);
  const y = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let env = t < attack ? t / attack : Math.exp(-(t - attack) / decay);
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

// ------------------------------------------------------------------ the jingle

const decoded = path.join(TMP, "jingle.wav");
execFileSync("afconvert", ["-f", "WAVE", "-d", "LEI16@44100", SRC, decoded]);
let [JL, JR] = readWav(decoded, { stereo: true });
// trim the silent tail
let end = JL.length - 1;
while (end > 0 && Math.abs(JL[end]) < 0.002 && Math.abs(JR[end]) < 0.002) end--;
JL = JL.slice(0, end + 1);
JR = JR.slice(0, end + 1);
const JLEN = JL.length / SR;

const SONG_AT = 2.9; // the song comes in on the phone notification
const LOGO_AT = SONG_AT + JLEN + 0.35;
const TOTAL = LOGO_AT + 2.6;
const N = sec(TOTAL);
console.log(`jingle ${JLEN.toFixed(2)} s, song at ${SONG_AT}, logo at ${LOGO_AT.toFixed(2)}, total ${TOTAL.toFixed(2)} s`);

const song = new Bus(N);
{
  const s = sec(SONG_AT);
  const L = highpass(JL, 28), R = highpass(JR, 28);
  for (let i = 0; i < L.length; i++) {
    const fadeIn = Math.min(1, i / sec(0.04));
    song.L[s + i] += L[i] * fadeIn;
    song.R[s + i] += R[i] * fadeIn;
  }
}

// ------------------------------------------------------------------ opening: morning sounds

const fx = new Bus(N);
for (const [t, p] of [[0.15, -0.3], [0.5, -0.25], [0.85, -0.3]]) {
  fx.add(tone(1320, 1.4, { partials: [[1, 0.7], [2.76, 0.35, 0.5], [5.4, 0.15, 0.2], [8.9, 0.06, 0.1]], attack: 0.002, decay: 0.55 }), t, 0.2, p);
}
const CALLS = [
  ["Fred", "Come and buy, come and buy!"], ["Karen", "How much is this one?"], ["Daniel", "Fresh tomatoes, fresh pepper."],
  ["Tessa", "Customer, you are welcome."], ["Ralph", "Bring it here, bring it here."], ["Moira", "Make it two for me."],
  ["Rishi", "Last price, last price."], ["Kathy", "Give me the big one."],
];
for (const [v, line] of CALLS) {
  const c = lowpass(speak(line, v, 185 + Math.floor(rnd() * 30)), 1800);
  fx.add(c, 0.6 + rnd() * 1.9, 0.065 + rnd() * 0.035, rnd() * 1.6 - 0.8);
}
fx.add(tone(mtof(91), 0.09, { partials: [[1, 1], [2, 0.2]], decay: 0.12 }), SONG_AT - 0.15, 0.2, 0.15);
fx.add(tone(mtof(96), 0.16, { partials: [[1, 1], [2, 0.2]], decay: 0.2 }), SONG_AT - 0.04, 0.2, 0.15);

// Market ambience: from the open, under the first bars of the song, then away
const AMB = SONG_AT + 6;
const amb = lowpass(highpass(noise(AMB), 220), 1300);
for (let i = 0; i < amb.length; i++) {
  const t = i / SR;
  const g = Math.min(1, t / 0.7) * (t < SONG_AT ? 1 : Math.max(0, 1 - (t - SONG_AT) / 6) * 0.55);
  amb[i] *= g * (0.85 + 0.15 * Math.sin(t * 6.3));
}
fx.add(amb, 0.4, 0.06, 0);
// a few far-off market calls under the song's first seconds, very low
for (const [v, line] of CALLS.slice(0, 4)) fx.add(lowpass(speak(line, v, 200), 1200), SONG_AT + 0.5 + rnd() * 3.5, 0.025, rnd() * 1.4 - 0.7);

// ------------------------------------------------------------------ ending: KeyMobile sound logo

[[67, 0], [72, 0.16], [76, 0.32], [79, 0.48]].forEach(([n, d], i) => {
  const bell = tone(mtof(n + 12), 1.4, { partials: [[1, 1], [2, 0.3, 0.4], [3.01, 0.15, 0.25], [4.2, 0.05, 0.1]], attack: 0.002, decay: i === 3 ? 1.1 : 0.45 });
  fx.add(bell, LOGO_AT + d, 0.2, [-0.4, -0.1, 0.15, 0.35][i]);
});
// soft low swell under the last note
{
  const sw = lowpass(noise(2), 300);
  for (let i = 0; i < sw.length; i++) {
    const t = i / SR;
    sw[i] *= Math.min(1, t / 0.4) * Math.exp(-Math.max(0, t - 0.4) / 0.6);
  }
  fx.add(sw, LOGO_AT + 0.4, 0.08, 0);
}

// ------------------------------------------------------------------ mix and finish

const L = new Float32Array(N), R = new Float32Array(N);
for (let i = 0; i < N; i++) {
  L[i] = song.L[i] * 0.92 + fx.L[i];
  R[i] = song.R[i] * 0.92 + fx.R[i];
}
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = 0.95 / peak;
const sat = (x) => Math.tanh(x * 1.1) / Math.tanh(1.1);
for (let i = 0; i < N; i++) {
  const fade = Math.min(1, (N - i) / sec(0.3));
  L[i] = sat(L[i] * norm) * fade;
  R[i] = sat(R[i] * norm) * fade;
}

const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(L[i] * 32000), 44 + i * 4);
  buf.writeInt16LE(Math.round(R[i] * 32000), 46 + i * 4);
}
const wav = path.join(TMP, "radio-jingle.wav");
fs.writeFileSync(wav, buf);
fs.mkdirSync(path.join(ROOT, "public/audio"), { recursive: true });
const out = path.join(ROOT, "public/audio/radio-jingle.m4a");
execFileSync("afconvert", ["-f", "m4af", "-d", "aac", "-b", "192000", wav, out]);
fs.copyFileSync(wav, path.join(ROOT, "assets-src/radio/radio-jingle-master.wav"));

const BINS = 180;
const peaks = [];
for (let b = 0; b < BINS; b++) {
  let m = 0;
  for (let i = Math.floor((b * N) / BINS); i < Math.floor(((b + 1) * N) / BINS); i++) m = Math.max(m, Math.abs(L[i]), Math.abs(R[i]));
  peaks.push(+m.toFixed(3));
}
const cues = { song: [SONG_AT, +(SONG_AT + JLEN).toFixed(2)], logo: +LOGO_AT.toFixed(2), total: +TOTAL.toFixed(2) };
fs.writeFileSync(
  path.join(ROOT, "content/radio-peaks.ts"),
  `// Generated by scripts/radio/build-radio-jingle.mjs. Do not edit by hand.\nexport const RADIO_PEAKS = ${JSON.stringify(peaks)};\nexport const RADIO_CUES = ${JSON.stringify(cues)};\n`,
);
console.log("wrote", path.relative(ROOT, out), (fs.statSync(out).size / 1024).toFixed(0) + " KB", JSON.stringify(cues));
fs.rmSync(TMP, { recursive: true, force: true });
