/**
 * QA screenshots at 1920×1080.
 *   node scripts/shots.mjs [baseUrl] [wait-ms] [scene-id ...]
 * Uses the Playwright install from the sibling Beazyn project (no extra dependency here).
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(path.resolve(import.meta.dirname, "../../Beazyn_Print/beazyn-web/package.json"));
const { chromium } = require("playwright");

const [base = "http://localhost:3100", wait = "5500", ...ids] = process.argv.slice(2);
const outDir = path.resolve(import.meta.dirname, "../qa-shots");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
for (const id of ids) {
  await page.goto(`${base}/#/${id}`, { waitUntil: "networkidle" });
  await page.reload({ waitUntil: "networkidle" });
  await page.mouse.move(5, 5);
  await page.waitForTimeout(Number(wait));
  await page.screenshot({ path: path.join(outDir, `${id}.png`) });
  console.log("shot", id);
}
if (errors.length) console.log("ERRORS:\n" + [...new Set(errors)].join("\n"));
await browser.close();
