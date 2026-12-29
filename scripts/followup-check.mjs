/**
 * Follow-up deck QA (asserts, exits non-zero on failure):
 * arrow keys through all main scenes in deck order, jump keys, full-screen image view,
 * past-work case panel, presenter sync in both directions.
 *   node scripts/followup-check.mjs [baseUrl]
 */
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(path.resolve(import.meta.dirname, "../../Beazyn_Print/beazyn-web/package.json"));
const { chromium } = require("playwright");

const base = process.argv[2] ?? "http://localhost:4173";
const EXPECTED = ["opening", "opportunity", "system", "billboard", "special", "people", "campus", "campusflow", "kiosk", "kioskbuild", "edonenter", "edonposters", "market", "gazebo", "danfo", "shelter", "airport", "social", "radio", "challenge", "materials-social", "materials-kit", "delivery", "providus", "i-invest", "search", "team", "site-tracking", "site-rollout", "next-step", "thanks"];

const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await ctx.newPage();
const errors = [];
const failures = [];
page.on("pageerror", (e) => errors.push(String(e)));
const hash = (p = page) => p.evaluate(() => location.hash.replace("#/", ""));
const check = (ok, msg) => (ok ? console.log("ok  ", msg) : (failures.push(msg), console.log("FAIL", msg)));
const wait = (ms) => page.waitForTimeout(ms);

// 1. Arrow keys through every main scene, in order
await page.goto(`${base}/#/opening`);
await page.evaluate(() => localStorage.clear());
await page.reload();
await wait(2000);
const seen = [await hash()];
for (let i = 1; i < EXPECTED.length; i++) {
  await page.keyboard.press("ArrowRight");
  await wait(700);
  seen.push(await hash());
}
check(JSON.stringify(seen) === JSON.stringify(EXPECTED), `arrow order: ${seen.join(" → ")}`);
await page.keyboard.press("ArrowRight");
await wait(700);
check((await hash()) === "thanks", `after 31, → stays on the last scene (first-pitch Q&A scenes removed): ${await hash()}`);
await page.keyboard.press("ArrowLeft");
await wait(700);
check((await hash()) === "next-step", "← goes back to 30");
await page.keyboard.press("Home");
await wait(700);
check((await hash()) === "opening", "Home → opening");
await page.keyboard.press("End");
await wait(700);
check((await hash()) === "thanks", "End → thanks (last main scene)");
await page.keyboard.type("23");
await page.keyboard.press("Enter");
await wait(900);
check((await hash()) === "delivery", "23⏎ → delivery");

// 2. Full-screen image: open on click, Esc closes, scene unchanged
for (const id of ["system", "billboard", "campus", "kioskbuild", "edonposters", "gazebo"]) {
  await page.goto(`${base}/#/${id}`);
  await wait(2500);
  await page.getByRole("button", { name: /Open full screen/ }).first().click();
  await wait(600);
  const open = await page.getByRole("dialog", { name: /full screen/ }).isVisible();
  await page.keyboard.press("Escape");
  await wait(600);
  const closed = (await page.getByRole("dialog", { name: /full screen/ }).count()) === 0;
  check(open && closed && (await hash()) === id, `${id}: full screen opens, Esc closes, still on ${id}`);
}

// 3. Past work: tile opens the case panel
await page.goto(`${base}/#/delivery`);
await wait(2500);
await page.getByRole("button", { name: /Lagos State Government/ }).first().click();
await wait(800);
check(await page.getByText("Challenge", { exact: true }).isVisible(), "delivery: tile opens case panel");
await page.getByText("Close ✕").click();
await wait(600);
check((await page.getByText("Challenge", { exact: true }).count()) === 0, "delivery: case panel closes");
check((await page.getByText("with Formats Nigeria").count()) >= 3, "delivery: Formats Nigeria credit shown");

// 4. Presenter sync, both directions
await page.goto(`${base}/#/opening`);
await wait(1500);
const pres = await ctx.newPage();
pres.on("pageerror", (e) => errors.push("presenter: " + String(e)));
await pres.goto(`${base}/presenter/`);
await pres.waitForTimeout(2000);
await pres.keyboard.press("ArrowRight");
await pres.waitForTimeout(1200);
check((await hash()) === "opportunity", `presenter → moves audience to opportunity (${await hash()})`);
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(1200);
const presText = await pres.locator("body").innerText();
check(/Scene 3 of 31/.test(presText), "audience → moves presenter to scene 3 of 31");

check(errors.length === 0, errors.length ? "page errors:\n" + errors.join("\n") : "no page errors");
await browser.close();
if (failures.length) {
  console.log(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log("\nall checks passed");
