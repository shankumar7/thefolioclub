#!/usr/bin/env node
// Generates preset portfolios: every layout × every style, each filled with one
// person's raw data. Output goes to Collections/preset-<layout>-<style>/ as an
// ordinary `static` portfolio, so presets are validated, previewed, zipped and
// downloadable like any contribution.
//
//   npm run presets                         # all layouts × all styles
//   npm run presets -- --layouts bento,console --styles swiss
//   npm run presets -- --no-screenshots     # skip preview images
//   npm run presets -- --stacks             # framework presets (presets/stacks/*) as
//                                           # `source` portfolios that CI builds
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
  // Layouts set the accent as text too (metrics, labels), so it must read on both grounds.
  for (const [fg, bg, what] of [[t.ink, t.bg, "ink/bg"], [t.ink, t.surface, "ink/surface"], [t.muted, t.bg, "muted/bg"], [t.muted, t.surface, "muted/surface"], [t.accent, t.bg, "accent/bg"], [t.accent, t.surface, "accent/surface"], [t.onAccent, t.accent, "on-accent/accent"]]) {
    const r = ratio(fg, bg);
    if (r < 4.5) {
      console.error(`Style ${s.id}: ${what} contrast ${r.toFixed(2)} is under 4.5:1`);
      process.exit(1);
    }
  }
}

// ---------- framework stacks ----------
// Each presets/stacks/<id>/ is a real project (with its lockfile) plus preset.json.
// A stack preset copies the project into source/, then writes the person's
// data to src/data.json and the style to src/tokens.css.
function tokensCss(st) {
  const t = st.tokens;
  return `/* ${st.name} style: change these to restyle the page. */
@import url("https://fonts.googleapis.com/css2?${st.google}&display=swap");
:root {
  --bg: ${t.bg}; --surface: ${t.surface}; --ink: ${t.ink}; --muted: ${t.muted}; --line: ${t.line};
  --accent: ${t.accent}; --on-accent: ${t.onAccent}; --radius: ${st.radius};
  --font-display: "${st.fonts.display}", system-ui, sans-serif;
  --font-text: "${st.fonts.text}", system-ui, sans-serif;
  --font-mono: "${st.fonts.mono}", ui-monospace, monospace;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  color-scheme: ${st.mode};
}
`;
}

if (args.includes("--stacks")) {
  const stackRoot = path.join(here, "stacks");
  const made = [];
  for (const id of fs.readdirSync(stackRoot).sort()) {
    const tpl = path.join(stackRoot, id);
    const meta = JSON.parse(fs.readFileSync(path.join(tpl, "preset.json"), "utf8"));
    meta.styles.forEach((styleId, k) => {
      const style = styles.find((s) => s.id === styleId);
      const person = people[(id.length * 5 + k * 7) % people.length];
      const slug = `preset-${id}-${style.id}`;
      const dir = path.join(COLLECTIONS, slug);
      fs.rmSync(path.join(dir, "source"), { recursive: true, force: true });
      fs.mkdirSync(dir, { recursive: true });
      fs.cpSync(tpl, path.join(dir, "source"), {
        recursive: true,
        filter: (src) => !/(node_modules|[\\/]dist)(\/|$)/.test(src) && !src.endsWith("preset.json"),
      });
      fs.writeFileSync(path.join(dir, "source", "src", "data.json"), JSON.stringify({ person }, null, 2) + "\n");
      fs.writeFileSync(path.join(dir, "source", "src", "tokens.css"), tokensCss(style));
      const manifest = {
        name: person.name,
        title: `${meta.name} (${meta.stack}) in ${style.name}`,
        slug,
        type: "source",
        category: person.category,
        description: `${meta.description} ${style.name} style.`.slice(0, 200),
        tech: meta.tech,
        tags: [...new Set(["preset", ...meta.tags, ...style.tags])].slice(0, 8),
        github: "https://github.com/shankumar7",
        license: "MIT",
        // Keep a committed preview (CI captures one when there is none).
        ...(fs.existsSync(path.join(dir, "preview.png")) ? { screenshot: "preview.png" } : {}),
        build: { script: "build", output: "dist" },
        preset: { layout: id, style: style.id, person: person.id },
      };
      fs.writeFileSync(path.join(dir, "portfolio.json"), JSON.stringify(manifest, null, 2) + "\n");
      made.push(slug);
    });
  }
  console.log(`Generated ${made.length} framework preset(s): ${made.join(", ")}`);
  console.log("Build and screenshot them with: node scripts/build-sources.mjs --previews " + made.map((m) => `Collections/${m}`).join(" "));
  process.exit(0);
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
