#!/usr/bin/env node
// Generates preset portfolios: every layout × every style, each filled with one
// person's raw data. Output goes to Collections/preset-<layout>-<style>/ as an
// ordinary `static` portfolio, so presets are validated, previewed, zipped and
// downloadable like any contribution.
//
//   npm run presets                         # all layouts × all styles
//   npm run presets -- --layouts bento,console --styles swiss
//   npm run presets -- --no-screenshots     # skip preview images
//
// Add a layout: presets/layouts/<id>.mjs (see any existing one).
// Add a style:  an entry in presets/styles.mjs.
// Add a person: an entry in presets/people.mjs (fictional sample data only).

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { people } from "./people.mjs";
import { styles } from "./styles.mjs";
import { baseCss, page } from "./lib.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const COLLECTIONS = path.join(here, "..", "Collections");
const args = process.argv.slice(2);
const list = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1].split(",").map((s) => s.trim()) : null;
};

// ---------- load ----------
const layoutFiles = fs.readdirSync(path.join(here, "layouts")).filter((f) => f.endsWith(".mjs")).sort();
const allLayouts = [];
for (const f of layoutFiles) allLayouts.push((await import(pathToFileURL(path.join(here, "layouts", f)).href)).default);

const onlyLayouts = list("--layouts");
const onlyStyles = list("--styles");
const layouts = allLayouts.filter((l) => !onlyLayouts || onlyLayouts.includes(l.id));
const chosenStyles = styles.filter((s) => !onlyStyles || onlyStyles.includes(s.id));

// ---------- contrast guard ----------
function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
for (const s of chosenStyles) {
  const t = s.tokens;
  for (const [fg, bg, what] of [[t.ink, t.bg, "ink/bg"], [t.muted, t.bg, "muted/bg"], [t.muted, t.surface, "muted/surface"], [t.onAccent, t.accent, "on-accent/accent"]]) {
    const r = ratio(fg, bg);
    if (r < 4.5) {
      console.error(`Style ${s.id}: ${what} contrast ${r.toFixed(2)} is under 4.5:1`);
      process.exit(1);
    }
  }
}

// ---------- generate ----------
const written = [];
layouts.forEach((layout) => {
  const li = allLayouts.indexOf(layout);
  chosenStyles.forEach((style) => {
    const si = styles.indexOf(style);
    const person = people[(li * 7 + si * 3) % people.length];
    const slug = `preset-${layout.id}-${style.id}`;
    const dir = path.join(COLLECTIONS, slug);
    fs.mkdirSync(dir, { recursive: true });

    fs.writeFileSync(path.join(dir, "index.html"), page({ p: person, st: style, layout, body: layout.render(person, style), js: Boolean(layout.js) }));
    fs.writeFileSync(path.join(dir, "style.css"), `${baseCss(style)}\n/* ${layout.name} layout */${layout.css}\n`);
    if (layout.js) fs.writeFileSync(path.join(dir, "script.js"), layout.js.trim() + "\n");
    else fs.rmSync(path.join(dir, "script.js"), { force: true });

    const description = `${layout.description} ${style.name} style.`.slice(0, 200);
    const manifest = {
      name: person.name,
      title: `${layout.name} in ${style.name}`,
      slug,
      type: "static",
      category: person.category,
      description,
      tech: layout.js ? ["HTML", "CSS", "JavaScript"] : ["HTML", "CSS"],
      tags: [...new Set(["preset", layout.id, ...layout.tags, ...style.tags])].slice(0, 8),
      github: "https://github.com/shankumar7",
      screenshot: "preview.jpg",
      license: "MIT",
      preset: { layout: layout.id, style: style.id, person: person.id },
    };
    fs.writeFileSync(path.join(dir, "portfolio.json"), JSON.stringify(manifest, null, 2) + "\n");
    written.push(dir);
  });
});
console.log(`Generated ${written.length} preset(s).`);

// ---------- previews ----------
if (!args.includes("--no-screenshots")) {
  let pw;
  try {
    pw = await import("playwright");
  } catch {
    try {
      pw = createRequire(path.join(process.execPath, "..", "..", "lib", "node_modules", "x.js"))("playwright");
    } catch {
      console.warn("Playwright not found: previews skipped (run with it installed, or add preview.jpg by hand).");
      process.exit(0);
    }
  }
  const browser = await pw.chromium.launch();
  const tab = await browser.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1 });
  for (const dir of written) {
    await tab.goto(pathToFileURL(path.join(dir, "index.html")).href, { waitUntil: "networkidle", timeout: 30000 }).catch(() => {});
    await tab.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
    await tab.waitForTimeout(250);
    await tab.screenshot({ path: path.join(dir, "preview.jpg"), type: "jpeg", quality: 78 });
  }
  await browser.close();
  console.log(`Captured ${written.length} preview(s).`);
}
