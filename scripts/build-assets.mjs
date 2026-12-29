/**
 * Builds the web-ready assets in public/ from the raw sources in assets-src/.
 *   node scripts/build-assets.mjs
 *
 * - Photos: Pexels originals (IDs in assets-src/photos/PEXELS_IDS.txt) -> public/img/*.webp
 * - App screens: pages of the supplied "App screens.pdf" -> public/app/*.webp
 * - Keystone logo (Wikimedia Commons, matches the logo on the pitch brief) -> transparent versions
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const src = (...p) => path.join(root, "assets-src", ...p);
const out = (...p) => path.join(root, "public", ...p);

// ---------- photos ----------
fs.mkdirSync(out("img"), { recursive: true });
for (const f of fs.readdirSync(src("photos")).filter((f) => f.endsWith(".jpg"))) {
  const name = f.replace(/\.jpg$/, "");
  await sharp(src("photos", f))
    .resize({ width: 2200, height: 2200, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(out("img", `${name}.webp`));
}

// ---------- app screens ----------
// Pages from the supplied PDF. 2 and 9 are the same splash; 1 and 3 are the same home.
const SCREENS = {
  "screen-1": "home",
  "screen-2": "splash",
  "screen-4": "transfer",
  "screen-5": "airtime",
  "screen-6": "lifestyle",
  "screen-7": "flights-search",
  "screen-8": "hotel",
  "screen-10": "flights-results",
};
fs.mkdirSync(out("app"), { recursive: true });
for (const [file, name] of Object.entries(SCREENS)) {
  await sharp(src("app", `${file}.png`))
    .trim({ threshold: 1 })
    .resize({ width: 900 })
    .webp({ quality: 88, alphaQuality: 90, effort: 5 })
    .toFile(out("app", `${name}.webp`));
}

// ---------- Keystone logo ----------
// Original: white + cyan mark on a navy rounded panel, with a tagline below.
const logo = sharp(src("keystone-logo.png"));
const panel = await logo.clone().extract({ left: 0, top: 0, width: 762, height: 322 }).png().toBuffer();
fs.mkdirSync(out("brand"), { recursive: true });
await sharp(panel).toFile(out("brand", "keystone-panel.png"));

// Key out the navy panel so the mark sits on any dark background.
const { data, info } = await sharp(panel).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const NAVY = [data[(160 * info.width + 20) * 4], data[(160 * info.width + 20) * 4 + 1], data[(160 * info.width + 20) * 4 + 2]];
const px = Buffer.from(data);
for (let i = 0; i < px.length; i += 4) {
  const d = Math.hypot(px[i] - NAVY[0], px[i + 1] - NAVY[1], px[i + 2] - NAVY[2]);
  const a = Math.max(0, Math.min(1, (d - 18) / 120));
  if (px[i + 3] === 0) continue;
  if (a <= 0) {
    px[i + 3] = 0;
    continue;
  }
  for (let c = 0; c < 3; c++) px[i + c] = Math.max(0, Math.min(255, (px[i + c] - NAVY[c] * (1 - a)) / a));
  px[i + 3] = Math.round(a * px[i + 3]);
}
const keyed = sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } });
await keyed.clone().trim({ threshold: 1 }).png().toFile(out("brand", "keystone-logo-white.png"));
// The cube mark on its own (left part of the panel).
await keyed
  .clone()
  .extract({ left: 55, top: 55, width: 235, height: 210 })
  .png()
  .toBuffer()
  .then((b) => sharp(b).trim({ threshold: 1 }).png().toFile(out("brand", "keystone-mark.png")));

console.log("assets built; navy sampled as", NAVY);
