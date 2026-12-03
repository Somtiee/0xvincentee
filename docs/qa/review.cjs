const fs = require("node:fs/promises");
const path = require("node:path");
const assert = require("node:assert/strict");
const {spawn}=require("node:child_process");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:3182";
const output = path.join(__dirname, "after");
const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920];
const captures = new Set([375, 390, 768, 1440, 1920]);
const routes = ["/", "/work", "/work/cineink", "/work/chainready", "/work/reeklaim", "/work/st-helena-customs", "/work/confpay", "/work/decendrive", "/about", "/archive", "/missing-page", "/work/missing-project"];
const results = [];
const errors = [];
const label = route => route === "/" ? "home" : route.slice(1).replaceAll("/", "-");

async function visit(page, theme, width, route) {

  await page.setViewportSize({width,height:960});
  await page.emulateMedia({colorScheme:theme,reducedMotion:"reduce"});  page.setDefaultTimeout(10000);
  page.on("pageerror", e => errors.push({ route, theme, width, message: e.message }));
  try {
    const response = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 12000 });
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 5000))]));
    const missing = route.includes("missing");
    assert.equal(response.status(), missing ? 404 : 200);
    const audit = await page.evaluate(() => {
      const visible = e => e.getClientRects().length > 0;
      const images = [...document.querySelectorAll("main img")];
      const headings = [...document.querySelectorAll("h1,h2,h3")];
      const overflow = headings.filter(visible).filter(e => {
        const r = e.getBoundingClientRect();
        return r.left < -1 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 2;
      }).map(e => e.textContent);
      const controls = [...document.querySelectorAll("header button, .button, .email-link, .project-links a")].filter(visible);
      return {
        width: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        overflow,
        smallControls: controls.filter(e => e.getBoundingClientRect().height < 43).map(e => e.textContent || e.getAttribute("aria-label")),
        imageRatios: images.filter(e => !e.closest(".project-media")).map(e => Math.abs(e.width / e.height - Number(e.getAttribute("width")) / Number(e.getAttribute("height")))),
        h1s: document.querySelectorAll("h1").length,
        forms: document.querySelectorAll("form").length,
        reducedScroll: getComputedStyle(document.documentElement).scrollBehavior,
        email: document.querySelector(".email-link").getAttribute("href"),
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        og: document.querySelector('meta[property="og:image"]')?.content,
        card: document.querySelector('meta[name="twitter:card"]')?.content,
        json: [...document.querySelectorAll('script[type="application/ld+json"]')].map(e => JSON.parse(e.textContent)),
      };
    });
    assert.ok(audit.documentWidth <= width, "Horizontal overflow");
    assert.deepEqual(audit.overflow, [], "Heading clipping");
    assert.deepEqual(audit.smallControls, [], "Touch target height");
    assert.ok(audit.imageRatios.every(r => r < 0.02), "Image aspect ratio");
    assert.equal(audit.h1s, 1);
    assert.equal(audit.forms, 0);
    assert.equal(audit.email, "mailto:somtochukwuogodinma@gmail.com");
    assert.equal(audit.reducedScroll, "auto");
    assert.ok(audit.json.some(record => record["@type"] === "Person"));
    if (!missing) {
      assert.equal(new URL(audit.canonical).pathname, route);
      assert.ok(audit.og);
      assert.equal(audit.card, "summary_large_image");
    }
    if (route.startsWith("/work/") && !missing) assert.ok(audit.json.some(record => record["@type"] === "CreativeWork"));
    if (captures.has(width) && ["/", "/work/cineink", "/work/chainready", "/work/reeklaim"].includes(route)) {
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(el => Promise.race([el.decode(), new Promise((_, reject) => setTimeout(() => reject(Error("Image decode timed out: " + el.currentSrc)), 10000))]));
      }
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: path.join(output, label(route) + "-" + width + "-" + theme + ".jpg"), fullPage: true, animations: "disabled", timeout: 20000, type: "jpeg", quality: 78 });
    }
    results.push({ route, theme, width, status: response.status(), passed: true });
  } catch (error) {
    console.log("FAILED", route, width, theme, error.message);
    results.push({ route, theme, width, passed: false, error: error.message });
  } finally {
    if(results.length % 12 === 0) { console.log("Completed " + results.length + " route checks"); await fs.writeFile(path.join(__dirname, "results.json"), JSON.stringify({results, errors}, null, 2)); }
  }
}

async function interactions(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  await page.goto(base);
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  await page.getByRole("navigation", { name: "Primary mobile" }).waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  assert.ok(await menu.evaluate(e => e === document.activeElement));
  await menu.click();
  await page.getByRole("navigation", { name: "Primary mobile" }).getByRole("link", { name: "Work", exact: true }).click();
  await page.waitForURL(base + "/work");
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await page.reload();
  assert.equal(await page.evaluate(() => localStorage.getItem("theme")), "dark");
  await page.goto(base);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "main");
  await page.close();
}

async function accessibility(browser) {
  const reports = [];
  for (const theme of ["light", "dark"]) {
    for (const route of ["/", "/work", "/work/cineink", "/work/chainready", "/work/reeklaim", "/about", "/archive"]) {
      const page = await browser.newPage({ viewport: { width: theme === "dark" ? 375 : 1440, height: 960 }, colorScheme: theme });
      await page.goto(base + route, {waitUntil:"domcontentloaded", timeout:20000});
      await page.addScriptTag({ path: process.env.AXE_PATH });
      const report = await page.evaluate(() => axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } }));
      reports.push({ route, theme, violations: report.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })) });
      await page.close();
    }
  }
  return reports;
}

async function main() {
  await fs.mkdir(output, { recursive: true });
  const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p","3182","-H","127.0.0.1"],{cwd:path.resolve(__dirname,"../.."),env:{...process.env,NEXT_TELEMETRY_DISABLED:"1"},windowsHide:true,stdio:"inherit"});
  let ready=false;
  for(let attempt=0;attempt<40;attempt++){
    try{if((await fetch(base)).ok){ready=true;break}}catch{}
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  if(!ready){server.kill();throw Error("Production server did not become ready")}
  const browser = await chromium.launch({ executablePath: process.env.PORTFOLIO_CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    if(process.env.RESUME_QA === "1"){
      const previous=JSON.parse(await fs.readFile(path.join(__dirname,"results.json"),"utf8"));
      results.push(...previous.results.filter(result=>result.passed));
    }
    const jobs = [];
    for (const theme of ["light", "dark"]) for (const width of widths) for (const route of routes) if(!results.some(result=>result.route===route && result.width===width && result.theme===theme)) jobs.push([theme, width, route]);
    let cursor = 0;
    await Promise.all(Array.from({ length: 3 }, async () => {
      const page=await browser.newPage({hasTouch:true});
      while (cursor < jobs.length) await visit(page, ...jobs[cursor++]);
      await page.close();
    }));
    await fs.writeFile(path.join(__dirname, "results.json"), JSON.stringify({results, errors}, null, 2));
    await interactions(browser);
    const axe = await accessibility(browser);
    await fs.writeFile(path.join(__dirname, "results.json"), JSON.stringify({ results, errors, interactions: "passed", accessibility: axe }, null, 2));
    const failed = results.filter(r => !r.passed);
    console.log(JSON.stringify({ checks: results.length, screenshots: (await fs.readdir(output)).length, failed, errors, accessibility: axe.filter(r => r.violations.length) }, null, 2));
    assert.equal(failed.length + errors.length + axe.filter(r => r.violations.length).length, 0);
  } finally { await browser.close(); server.kill(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
