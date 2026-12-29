/**
 * Interaction QA: tabs, modal, menu, keyboard nav, presenter sync.
 *   node scripts/interact.mjs [baseUrl]
 */
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(path.resolve(import.meta.dirname, "../../Beazyn_Print/beazyn-web/package.json"));
const { chromium } = require("playwright");

const base = process.argv[2] ?? "http://localhost:3100";
const out = (n) => path.resolve(import.meta.dirname, "../qa-shots", n + ".png");
const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
const log = (...a) => console.log(...a);
const hash = () => page.evaluate(() => location.hash);

// Executions tabs
await page.goto(`${base}/#/executions`);
await page.waitForTimeout(3500);
for (const t of ["Outdoor", "Radio & direct"]) {
  await page.getByRole("button", { name: t, exact: true }).first().click();
  await page.waitForTimeout(2500);
  await page.screenshot({ path: out("executions-" + t.split(" ")[0].toLowerCase()) });
  log("tab", t, "ok");
}

// Experiential modal
await page.goto(`${base}/#/experiential`);
await page.waitForTimeout(3500);
await page.getByText("Open plan").first().click();
await page.waitForTimeout(1500);
await page.screenshot({ path: out("experiential-modal") });
await page.keyboard.press("Escape");
await page.waitForTimeout(800);
log("modal closed, hash still", await hash());

// Keyboard navigation from the start
await page.goto(`${base}/#/opening`);
await page.waitForTimeout(2500);
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(1500);
log("→", await hash());
await page.keyboard.press("Space");
await page.waitForTimeout(1500);
log("space", await hash());
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(1500);
log("←", await hash());
await page.keyboard.press("End");
await page.waitForTimeout(1500);
log("End", await hash());
await page.keyboard.press("Home");
await page.waitForTimeout(1500);
log("Home", await hash());
await page.keyboard.type("13");
await page.keyboard.press("Enter");
await page.waitForTimeout(1500);
log("13⏎", await hash());

// Menu, notes and help overlays
await page.keyboard.press("m");
await page.waitForTimeout(1000);
await page.screenshot({ path: out("ui-menu") });
await page.keyboard.press("Escape");
await page.keyboard.press("n");
await page.waitForTimeout(1000);
await page.screenshot({ path: out("ui-notes") });
await page.keyboard.press("Escape");
await page.keyboard.press("?");
await page.waitForTimeout(1000);
await page.screenshot({ path: out("ui-help") });
await page.keyboard.press("Escape");

// Presenter sync: presenter window drives the audience window
const pres = await ctx.newPage();
pres.on("pageerror", (e) => errors.push("presenter: " + String(e)));
await pres.goto(`${base}/presenter/`);
await pres.waitForTimeout(2500);
await pres.screenshot({ path: out("ui-presenter") });
await pres.keyboard.press("ArrowRight");
await pres.waitForTimeout(1500);
log("after presenter →, audience at", await hash());
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(1500);
log("after audience →, presenter shows", (await pres.locator("body").innerText()).split("\n").slice(0, 6).join(" | "));

log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no page errors");
await browser.close();
