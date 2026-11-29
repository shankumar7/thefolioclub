#!/usr/bin/env node
// Interactive scaffolder: creates Collections/<username>-<name>/ from the
// template with a filled-in portfolio.json.
//
//   npm run new
//   npm run new -- --user janedoe --name minimal --type static   (non-interactive)

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { execFileSync } from "node:child_process";
import {
  COLLECTIONS_DIR,
  COLLECTIONS_DIRNAME,
  SLUG_PATTERN,
  VALID_CATEGORIES,
  VALID_TYPES,
} from "./lib/portfolio.mjs";

const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};

const slugify = (s) =>
  String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function guessGithubUser() {
  try {
    const url = execFileSync("git", ["remote", "get-url", "origin"], { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    const m = url.match(/github\.com[:/]([^/]+)\//);
    if (m && m[1].toLowerCase() !== "shankumar7") return m[1];
  } catch { /* ignore */ }
  return "";
}

const interactive = process.stdin.isTTY && !flag("user");
const rl = interactive ? readline.createInterface({ input: process.stdin, output: process.stdout }) : null;
async function ask(question, fallback = "") {
  if (!rl) return fallback;
  const answer = (await rl.question(`${question}${fallback ? ` (${fallback})` : ""}: `)).trim();
  return answer || fallback;
}

console.log("\n  thefolioclub — new portfolio\n");

const user = slugify(flag("user") || (await ask("GitHub username", guessGithubUser())));
if (!user) {
  console.error("A GitHub username is required — it prefixes your folder so it never clashes with anyone else's.");
  process.exit(1);
}
const short = slugify(flag("name") || (await ask("Short name for this portfolio", "portfolio")));
const slug = `${user}-${short}`;
if (!SLUG_PATTERN.test(slug)) {
  console.error(`"${slug}" isn't a valid folder name — use letters, numbers and hyphens.`);
  process.exit(1);
}
const dest = path.join(COLLECTIONS_DIR, slug);
if (fs.existsSync(dest)) {
  console.error(`${COLLECTIONS_DIRNAME}/${slug}/ already exists. Pick another short name.`);
  process.exit(1);
}

const name = flag("display-name") || (await ask("Your display name", user));
const title = flag("title") || (await ask("Portfolio title", "Developer portfolio"));
let type = flag("type") || (await ask(`Type [static = HTML/CSS/JS, source = framework project CI builds, prebuilt = your own build output, external = just a link]`, "static"));
if (!VALID_TYPES.includes(type)) type = "static";
let category = flag("category") || (await ask(`Category [${VALID_CATEGORIES.join("/")}]`, "developer"));
if (!VALID_CATEGORIES.includes(category)) category = "other";
const demoUrl = type === "external" ? flag("demo-url") || (await ask("Live URL (https://…)")) : "";
rl?.close();

fs.cpSync(path.join(COLLECTIONS_DIR, "_template"), dest, { recursive: true });
fs.rmSync(path.join(dest, "README.md"), { force: true });

if (type === "prebuilt") {
  fs.mkdirSync(path.join(dest, "dist"), { recursive: true });
  for (const f of ["index.html", "style.css", "script.js"]) {
    if (fs.existsSync(path.join(dest, f))) fs.renameSync(path.join(dest, f), path.join(dest, "dist", f));
  }
  fs.mkdirSync(path.join(dest, "source"), { recursive: true });
  fs.writeFileSync(
    path.join(dest, "source", "README.md"),
    "Optional: put your framework source here (no node_modules). It is shown and zipped, never built.\n"
  );
}
if (type === "source") {
  // No placeholder preview: CI screenshots the built site.
  for (const f of ["index.html", "style.css", "script.js", "preview.png"]) fs.rmSync(path.join(dest, f), { force: true });
  fs.mkdirSync(path.join(dest, "source"), { recursive: true });
  fs.writeFileSync(
    path.join(dest, "source", "README.md"),
    "Put your framework project here: package.json, its lockfile, config and src/.\n" +
      "CI runs `npm run build` with FOLIO_BASE_PATH set; see CONTRIBUTING.md, Framework portfolios.\n"
  );
}
if (type === "external") {
  // Link only: the folder is just portfolio.json. A screenshot is optional.
  for (const f of ["index.html", "style.css", "script.js", "preview.png"]) fs.rmSync(path.join(dest, f), { force: true });
}

const manifest = {
  name,
  title,
  slug,
  type,
  category,
  description: "One or two sentences about your portfolio (max 200 characters).",
  tech: type === "external" ? [] : type === "source" ? ["React", "Vite"] : ["HTML", "CSS", "JavaScript"],
  tags: ["minimalist"],
  github: `https://github.com/${user}`,
  demo_url: demoUrl,
  screenshot: type === "external" || type === "source" ? undefined : "preview.png",
  build: type === "source" ? { script: "build", output: "dist" } : undefined,
  license: type === "external" ? undefined : "MIT",
};
fs.writeFileSync(path.join(dest, "portfolio.json"), JSON.stringify(manifest, null, 2) + "\n");

const rel = `${COLLECTIONS_DIRNAME}/${slug}`;
console.log(`
  ✔ created ${rel}/

  next:
    1. edit ${rel}/portfolio.json (description, tech, tags)
    2. ${type === "static" ? `replace ${rel}/index.html, style.css, script.js with your site` : type === "prebuilt" ? `copy your build output into ${rel}/dist/` : type === "source" ? `copy your project (package.json, lockfile, src/) into ${rel}/source/ and set its base path (CONTRIBUTING.md)` : "nothing else to add — your folder is just portfolio.json"}
    3. ${type === "external" ? `optional: add a screenshot (npm run screenshot -- --url ${demoUrl || "<url>"} --out ${rel}/preview.png) and set "screenshot": "preview.png"` : `replace ${rel}/preview.png  (npm run screenshot -- ${rel})`}
    4. npm run validate -- ${rel}
    5. npm run dev  → http://localhost:3000/portfolio/${slug}/
    6. git checkout -b add-${slug} && git add ${rel} && git commit -m "Add ${slug}" && git push
`);
