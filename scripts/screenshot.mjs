#!/usr/bin/env node
// Generates <folder>/preview.png (1200×750) for one or more portfolios using
// a headless browser. Optional helper for contributors — CI never runs it.
//
//   npm run screenshot -- Collections/janedoe-minimal
//   npm run screenshot -- --all
//   npm run screenshot -- --url https://janedoe.dev --out Collections/janedoe-site/preview.png
//
// Needs Playwright: `npm i -g playwright && npx playwright install chromium`
// (or any project where `import("playwright")` resolves).

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { COLLECTIONS_DIR, embedRootFor, listPortfolioFolders, readJSONSafe } from "./lib/portfolio.mjs";

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    try {
      // Fall back to a globally installed copy.
      const require = createRequire(path.join(process.execPath, "..", "..", "lib", "node_modules", "x.js"));
      return require("playwright");
    } catch {
      console.error("Playwright isn't installed. Run: npm i -g playwright && npx playwright install chromium");
      process.exit(1);
    }
  }
}

const args = process.argv.slice(2);
const argValue = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

// Single-URL mode (used by the issue → PR workflow for link-only submissions).
const urlArg = argValue("--url");
if (urlArg) {
  const out = argValue("--out") || "preview.png";
  if (!/^https:\/\//.test(urlArg)) {
    console.error("--url must be an https:// URL");
    process.exit(2);
  }
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1 });
  try {
    await page.goto(urlArg, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: out });
    console.log(`✔ ${out}`);
  } catch (err) {
    console.error(`Could not capture ${urlArg}: ${err.message}`);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
  process.exit();
}

const folders = args.includes("--all")
  ? listPortfolioFolders()
  : args.filter((a) => !a.startsWith("--")).map((a) => path.basename(a.replace(/\/+$/, "")));

if (!folders.length) {
  console.error("Usage: npm run screenshot -- Collections/<folder> | --all");
  process.exit(2);
}

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1 });

for (const name of folders) {
  const folder = path.join(COLLECTIONS_DIR, name);
  const { value: m } = readJSONSafe(path.join(folder, "portfolio.json"));
  if (!m) {
    console.warn(`skip ${name}: no portfolio.json`);
    continue;
  }
  const root = embedRootFor(m.type);
  const target =
    root === null ? m.demo_url : pathToFileURL(path.join(folder, root, "index.html")).href;
  if (!target || (root !== null && !fs.existsSync(new URL(target)))) {
    console.warn(`skip ${name}: nothing to load`);
    continue;
  }
  await page.goto(target, { waitUntil: "load", timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1200);
  const out = path.join(folder, m.screenshot && m.screenshot.endsWith(".png") ? m.screenshot : "preview.png");
  await page.screenshot({ path: out });
  console.log(`✔ ${path.relative(process.cwd(), out)}`);
}

await browser.close();
