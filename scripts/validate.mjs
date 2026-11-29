#!/usr/bin/env node
// Validates portfolio folders under Collections/ against the rules in
// CONTRIBUTING.md. Zero npm dependencies: this runs in CI against untrusted
// pull requests, so it only ever *reads* files — it never installs, builds
// or executes anything from a submission.
//
// Usage:
//   node scripts/validate.mjs Collections/jane-doe-minimal [more folders...]
//   node scripts/validate.mjs --all
//
// CI-only options (see .github/workflows/validate-portfolio.yml):
//   --root <dir>            Repo checkout to validate (default: this repo)
//   --changed-files <file>  Newline-separated list of paths the PR changes.
//                           Enables the scope check and derives folders.
//   --author <login>        PR author. Enables the ownership check.
//   --base-root <dir>       Checkout of the base branch, used to look up who
//                           owns an existing folder.
//   --privileged            Author is a maintainer: skip scope/ownership.
//   --report <file>         Also write the Markdown report to this file.

import fs from "node:fs";
import path from "node:path";
import {
  BLOCKED_EXTENSIONS,
  BUILD_OUTPUT_PATTERN,
  BUILD_SCRIPT_PATTERN,
  LOCKFILES,
  SOURCE_DIRNAME,
  buildSpec,
  COLLECTIONS_DIRNAME,
  MAX_DESCRIPTION_CHARS,
  MAX_FILE_BYTES,
  MAX_FOLDER_BYTES,
  MAX_SLUG_CHARS,
  MAX_TAGS,
  MAX_TITLE_CHARS,
  REPO_ROOT,
  REQUIRED_FIELDS,
  REQUIRED_UNLESS_EXTERNAL,
  OPTIONAL_FOR_SOURCE,
  SCREENSHOT_EXTENSIONS,
  SLUG_PATTERN,
  VALID_CATEGORIES,
  VALID_TYPES,
  embedRootFor,
  imageSize,
  isHttpsUrl,
  listPortfolioFolders,
  readJSONSafe,
  usernameFromGithub,
  walkFolder,
} from "./lib/portfolio.mjs";

// ---------- args ----------
const args = process.argv.slice(2);
const opts = { folders: [], all: false, privileged: false };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--all") opts.all = true;
  else if (a === "--privileged") opts.privileged = true;
  else if (a === "--root") opts.root = args[++i];
  else if (a === "--changed-files") opts.changedFiles = args[++i];
  else if (a === "--author") opts.author = (args[++i] || "").toLowerCase();
  else if (a === "--base-root") opts.baseRoot = args[++i];
  else if (a === "--report") opts.report = args[++i];
  else if (a.startsWith("--")) {
    console.error(`Unknown option ${a}`);
    process.exit(2);
  } else opts.folders.push(a);
}

const ROOT = path.resolve(opts.root || REPO_ROOT);
const COLLECTIONS = path.join(ROOT, COLLECTIONS_DIRNAME);

// ---------- reporting ----------
const sections = []; // { title, errors: [], warnings: [], notes: [] }
let errorCount = 0;
let warningCount = 0;

function section(title) {
  const s = { title, errors: [], warnings: [], notes: [] };
  sections.push(s);
  return {
    error(msg) { s.errors.push(msg); errorCount++; },
    warn(msg) { s.warnings.push(msg); warningCount++; },
    note(msg) { s.notes.push(msg); },
    get failed() { return s.errors.length > 0; },
  };
}

// ---------- which folders? ----------
const toValidate = new Set();
let changedPaths = [];

if (opts.changedFiles) {
  changedPaths = fs
    .readFileSync(opts.changedFiles, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const scope = section("Pull request scope");
  const outside = [];
  for (const p of changedPaths) {
    const parts = p.split("/");
    if (parts[0] === COLLECTIONS_DIRNAME && parts.length >= 3) {
      toValidate.add(parts[1]);
    } else {
      outside.push(p);
    }
  }

  if (outside.length && toValidate.size) {
    if (opts.privileged) {
      scope.note(`Maintainer PR — changes outside \`${COLLECTIONS_DIRNAME}/<folder>/\` are allowed.`);
    } else {
      scope.error(
        `Portfolio PRs may only change files inside your own \`${COLLECTIONS_DIRNAME}/<your-folder>/\`. ` +
          `This keeps every submission conflict-free. Please move these changes to a separate PR:\n` +
          outside.map((p) => `  - \`${p}\``).join("\n")
      );
    }
  }
  if (toValidate.size > 1 && !opts.privileged) {
    scope.error(
      `This PR touches ${toValidate.size} portfolio folders (${[...toValidate].map((f) => `\`${f}\``).join(", ")}). ` +
        "Please submit one portfolio per pull request."
    );
  }
  if (!scope.failed && toValidate.size) {
    scope.note(`Only touches \`${COLLECTIONS_DIRNAME}/${[...toValidate].join("`, `")}/\`.`);
  }
}

if (opts.all) for (const f of listPortfolioFolders(COLLECTIONS)) toValidate.add(f);
for (const f of opts.folders) {
  const parts = f.replace(/\\/g, "/").replace(/\/+$/, "").split("/");
  toValidate.add(parts[parts.length - 1]);
}

// ---------- ownership ----------
function ownerFromBase(folderName) {
  if (!opts.baseRoot) return null;
  const manifestPath = path.join(opts.baseRoot, COLLECTIONS_DIRNAME, folderName, "portfolio.json");
  if (!fs.existsSync(manifestPath)) return null;
  const { value } = readJSONSafe(manifestPath);
  return { existed: true, owner: value ? usernameFromGithub(value.github) : "" };
}

function checkOwnership(folderName, s) {
  if (!opts.author || opts.privileged) return;
  const base = ownerFromBase(folderName);
  if (base && base.existed) {
    if (base.owner && base.owner !== opts.author) {
      s.error(
        `\`${folderName}\` belongs to @${base.owner}. Only its owner (or a maintainer) can change it — ` +
          "create your own folder instead."
      );
    } else {
      s.note(`Update to an existing portfolio by its owner @${opts.author}.`);
    }
  } else if (!folderName.startsWith(`${opts.author}-`)) {
    s.error(
      `New folders must start with your GitHub username: rename \`${folderName}\` to ` +
        `\`${opts.author}-<short-name>\` (and update \`slug\` to match).`
    );
  }
}

// ---------- per-folder checks ----------
function htmlChecks(file, s) {
  let html;
  try {
    html = fs.readFileSync(file, "utf8");
  } catch {
    return;
  }
  const rel = path.relative(ROOT, file);
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) {
    s.warn(`\`${rel}\` has no \`<meta name="viewport">\` — it will look broken on phones.`);
  }
  const absolute = html.match(/(?:src|href)=["']\/(?!\/)[^"']*["']/gi);
  if (absolute) {
    s.warn(
      `\`${rel}\` uses root-absolute asset paths (${absolute.slice(0, 3).join(", ")}${absolute.length > 3 ? ", …" : ""}). ` +
        "The gallery serves your folder from a sub-path, so use relative paths like `./style.css`."
    );
  }
  if (/<script[^>]+src=["']http:\/\//i.test(html)) {
    s.warn(`\`${rel}\` loads a script over plain http:// — it will be blocked on https.`);
  }
}

// type "source": a framework project in source/ that CI builds (scripts/build-sources.mjs)
function checkSource(folder, m, s) {
  const src = path.join(folder, SOURCE_DIRNAME);
  if (!fs.existsSync(src) || !fs.statSync(src).isDirectory()) {
    s.error('`type` is "source" but there is no `source/` folder. Put your project (with its package.json) in `source/`.');
    return;
  }
  if (m.build !== undefined && (typeof m.build !== "object" || m.build === null || Array.isArray(m.build))) {
    s.error('`build` must be an object like `{ "script": "build", "output": "dist" }`.');
    return;
  }
  const spec = buildSpec(m);
  if (!BUILD_SCRIPT_PATTERN.test(spec.script)) {
    s.error("`build.script` must be the name of a script in your package.json, like `build`.");
  }
  if (!BUILD_OUTPUT_PATTERN.test(spec.output) || spec.output.split("/").includes("..")) {
    s.error("`build.output` must be a folder inside your project, like `dist` or `out`.");
  }

  const pkgPath = path.join(src, "package.json");
  const { value: pkg } = fs.existsSync(pkgPath) ? readJSONSafe(pkgPath) : { value: null };
  if (!pkg) {
    s.error("`source/package.json` is missing or is not valid JSON.");
    return;
  }
  if (!pkg.scripts || typeof pkg.scripts[spec.script] !== "string") {
    s.error(`\`source/package.json\` has no \`${spec.script}\` script for CI to run.`);
  }
  const locks = Object.keys(LOCKFILES).filter((f) => fs.existsSync(path.join(src, f)));
  if (locks.length === 0) {
    s.error("Commit a lockfile in `source/` (package-lock.json, pnpm-lock.yaml or yarn.lock) so the build is reproducible.");
  } else if (locks.length > 1) {
    s.error(`Keep exactly one lockfile in \`source/\` (found ${locks.join(", ")}).`);
  }
  for (const built of [spec.output, ".next", "dist", "out", "build"]) {
    if (fs.existsSync(path.join(src, built)) && fs.statSync(path.join(src, built)).isDirectory()) {
      s.warn(`\`source/${built}/\` is build output. CI builds it for you, so it can be left out of the commit.`);
      break;
    }
  }

  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  const cfg = (names) => {
    for (const n of names) {
      const f = path.join(src, n);
      if (fs.existsSync(f)) return fs.readFileSync(f, "utf8");
    }
    return null;
  };
  if (deps.next) {
    const conf = cfg(["next.config.ts", "next.config.mjs", "next.config.js"]) || "";
    if (!/output\s*:\s*["']export["']/.test(conf)) {
      s.error(
        'Next.js portfolios need a static export: add `output: "export"` and `images: { unoptimized: true }` ' +
          "to next.config (see CONTRIBUTING.md, Framework portfolios)."
      );
    } else if (!conf.includes("FOLIO_BASE_PATH")) {
      s.warn("Add `basePath: process.env.FOLIO_BASE_PATH || \"\"` to next.config so links and assets work under the gallery's sub-path.");
    }
  }
  if (deps.vite || deps.astro) {
    const conf = cfg(["vite.config.ts", "vite.config.js", "vite.config.mjs", "astro.config.mjs", "astro.config.ts"]) || "";
    if (!/\bbase\s*:/.test(conf)) {
      s.warn("Set `base` in your Vite/Astro config (`process.env.FOLIO_BASE_PATH` or `\"./\"`) so assets load under the gallery's sub-path.");
    }
  }
  s.note(`Built by CI: \`${pkg.scripts?.[spec.script] ? `${LOCKFILES[locks[0]] || "npm"} run ${spec.script}` : "?"}\` → \`source/${spec.output}/\`.`);
}

function validateFolder(folderName) {
  const folder = path.join(COLLECTIONS, folderName);
  const label = `${COLLECTIONS_DIRNAME}/${folderName}`;
  const s = section(label);

  if (folderName.startsWith("_") || folderName.startsWith(".")) {
    if (!opts.privileged && opts.changedFiles) {
      s.error("Folders starting with `_` or `.` are reserved for maintainers (e.g. `_template`).");
    } else {
      s.note("Reserved folder — skipped.");
    }
    return;
  }

  if (!fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) {
    // Deleted in this PR.
    if (opts.author && !opts.privileged) {
      const base = ownerFromBase(folderName);
      if (base && base.owner && base.owner !== opts.author) {
        s.error(`Only @${base.owner} or a maintainer can remove \`${label}\`.`);
        return;
      }
    }
    s.note("Folder removed in this change.");
    return;
  }

  checkOwnership(folderName, s);

  if (!SLUG_PATTERN.test(folderName)) {
    s.error("Folder name must be lowercase letters/numbers separated by single hyphens (e.g. `jane-doe-minimal`).");
    return;
  }
  if (folderName.length > MAX_SLUG_CHARS) {
    s.error(`Folder name is ${folderName.length} characters — keep it under ${MAX_SLUG_CHARS}.`);
  }

  const manifestPath = path.join(folder, "portfolio.json");
  if (!fs.existsSync(manifestPath)) {
    s.error("Missing `portfolio.json`. Copy it from `Collections/_template/`.");
    return;
  }
  const { value: m, error: jsonErr } = readJSONSafe(manifestPath);
  if (!m || typeof m !== "object" || Array.isArray(m)) {
    s.error(`\`portfolio.json\` is not valid JSON${jsonErr ? ` (${jsonErr.message})` : ""}.`);
    return;
  }

  const required =
    m.type === "external"
      ? REQUIRED_FIELDS
      : [...REQUIRED_FIELDS, ...REQUIRED_UNLESS_EXTERNAL].filter((f) => !(m.type === "source" && OPTIONAL_FOR_SOURCE.includes(f)));
  if (m.type === "source" && !m.screenshot) {
    s.note("No screenshot: CI takes one from the built site on deploy.");
  }
  for (const field of required) {
    if (m[field] === undefined || m[field] === null || m[field] === "" ||
        (Array.isArray(m[field]) && m[field].length === 0)) {
      s.error(`\`portfolio.json\` is missing required field \`${field}\`.`);
    }
  }

  for (const field of ["name", "title", "slug", "type", "description", "github", "screenshot"]) {
    if (m[field] !== undefined && typeof m[field] !== "string") s.error(`\`${field}\` must be a string.`);
  }

  if (typeof m.slug === "string" && m.slug && m.slug !== folderName) {
    s.error(`\`slug\` ("${m.slug}") must exactly match the folder name ("${folderName}").`);
  }
  if (m.type && !VALID_TYPES.includes(m.type)) {
    s.error(`\`type\` must be one of ${VALID_TYPES.map((t) => `\`${t}\``).join(", ")} — got "${m.type}".`);
  }
  if (typeof m.title === "string" && m.title.length > MAX_TITLE_CHARS) {
    s.error(`\`title\` is ${m.title.length} characters — keep it under ${MAX_TITLE_CHARS}.`);
  }
  if (typeof m.description === "string" && m.description.length > MAX_DESCRIPTION_CHARS) {
    s.error(`\`description\` is ${m.description.length} characters — keep it under ${MAX_DESCRIPTION_CHARS}.`);
  }
  for (const listField of ["tech", "tags"]) {
    const v = m[listField];
    if (v === undefined) continue;
    if (!Array.isArray(v) || v.some((t) => typeof t !== "string" || !t.trim())) {
      s.error(`\`${listField}\` must be an array of non-empty strings.`);
    }
  }
  if (Array.isArray(m.tags) && m.tags.length > MAX_TAGS) {
    s.error(`Too many \`tags\` (${m.tags.length}) — use at most ${MAX_TAGS}.`);
  }
  if (Array.isArray(m.tags) && m.tags.some((t) => typeof t === "string" && t !== t.toLowerCase())) {
    s.warn("Tags are matched case-insensitively — prefer lowercase (e.g. `dark-mode`).");
  }
  if (m.category !== undefined && !VALID_CATEGORIES.includes(m.category)) {
    s.error(`\`category\` must be one of ${VALID_CATEGORIES.map((c) => `\`${c}\``).join(", ")}.`);
  }

  if (m.github && !usernameFromGithub(m.github)) {
    s.error("`github` must be your profile URL, like `https://github.com/your-username`.");
  }
  if (m.repository !== undefined &&
      !/^https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9._-]+\/?$/.test(String(m.repository))) {
    s.error("`repository` must be a GitHub repo URL, like `https://github.com/your-username/portfolio`.");
  }
  if (m.demo_url && !isHttpsUrl(m.demo_url)) {
    s.error("`demo_url` must be an `https://` URL.");
  }
  if (m.type === "external" && !m.demo_url) {
    s.error('`type` is "external" (link only) but `demo_url` is empty — add the https:// link to your site.');
  }

  // Screenshot
  if (m.type === "external" && !m.screenshot) {
    s.note("Link-only portfolio without a screenshot — the gallery shows a generated title card. Add a `preview.png` any time for a real preview.");
  }
  if (typeof m.screenshot === "string" && m.screenshot) {
    const shot = path.join(folder, m.screenshot);
    const ext = path.extname(m.screenshot).toLowerCase();
    if (m.screenshot.includes("..") || path.isAbsolute(m.screenshot)) {
      s.error("`screenshot` must be a file inside your folder.");
    } else if (!SCREENSHOT_EXTENSIONS.includes(ext)) {
      s.error(`\`screenshot\` must be one of ${SCREENSHOT_EXTENSIONS.join(", ")}.`);
    } else if (!fs.existsSync(shot)) {
      s.error(`Screenshot \`${m.screenshot}\` not found in your folder.`);
    } else {
      const dims = imageSize(shot);
      if (dims && (dims.width < 800 || dims.height < 450)) {
        s.warn(`Screenshot is ${dims.width}×${dims.height}. 1200×750 or larger looks much better on the card.`);
      }
    }
  }

  // Structure by type
  const embedRoot = embedRootFor(m.type);
  if (m.type === "static") {
    if (!fs.existsSync(path.join(folder, "index.html"))) {
      s.error('`type` is "static" but there is no `index.html` at the folder root.');
    }
    if (fs.existsSync(path.join(folder, "package.json"))) {
      s.error(
        '`type` is "static" but a `package.json` is present. Static submissions have zero dependencies — ' +
          'use `type: "prebuilt"` and commit your build output to `dist/` instead.'
      );
    }
  }
  if (m.type === "prebuilt") {
    const dist = path.join(folder, "dist");
    if (!fs.existsSync(dist) || !fs.statSync(dist).isDirectory()) {
      s.error('`type` is "prebuilt" but no `dist/` folder was found. Run your build and commit its output to `dist/`.');
    } else {
      if (!fs.existsSync(path.join(dist, "index.html"))) s.error("`dist/` is missing an `index.html`.");
      if (fs.existsSync(path.join(dist, "package.json"))) {
        s.error("`dist/` must be built output, not source — found a `package.json` inside it. Put source in `source/`.");
      }
    }
  }
  if (m.type === "source") checkSource(folder, m, s);
  if (embedRoot !== null) {
    const entry = path.join(folder, embedRoot, "index.html");
    if (fs.existsSync(entry)) htmlChecks(entry, s);
  }

  // Files: node_modules, symlinks, blocked types, sizes
  const nodeModules = [];
  (function findNodeModules(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || e.isSymbolicLink()) continue;
      const abs = path.join(dir, e.name);
      if (e.name === "node_modules") nodeModules.push(path.relative(folder, abs));
      else if (e.name !== ".git") findNodeModules(abs);
    }
  })(folder);
  if (nodeModules.length) {
    s.error(`\`node_modules/\` must never be committed (found: ${nodeModules.map((n) => `\`${n}\``).join(", ")}).`);
  }

  const { files, symlinks } = walkFolder(folder);
  if (symlinks.length) {
    s.error(`Symbolic links are not allowed: ${symlinks.map((l) => `\`${l}\``).join(", ")}.`);
  }
  for (const f of files) {
    const ext = path.extname(f.rel).toLowerCase();
    const base = path.basename(f.rel);
    if (BLOCKED_EXTENSIONS.has(ext)) s.error(`\`${f.rel}\`: \`${ext}\` files are not allowed in a portfolio.`);
    if (/^\.env(\..*)?$/.test(base)) s.error(`\`${f.rel}\`: never commit .env files.`);
    if (f.size > MAX_FILE_BYTES) {
      s.error(`\`${f.rel}\` is ${(f.size / 1024 / 1024).toFixed(1)} MB — single files must be under ${MAX_FILE_BYTES / 1024 / 1024} MB. Compress images/videos.`);
    }
  }
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_FOLDER_BYTES) {
    s.error(`Folder is ${(total / 1024 / 1024).toFixed(2)} MB — must be under ${MAX_FOLDER_BYTES / 1024 / 1024} MB.`);
  }

  if (fs.existsSync(path.join(folder, "NEEDS_FILES.md"))) {
    s.error("`NEEDS_FILES.md` is still present — add the portfolio files, then delete it.");
  }

  if (!s.failed) {
    s.note(`\`${m.type}\` portfolio · ${files.length} files · ${(total / 1024).toFixed(0)} KB`);
  }
}

for (const folder of [...toValidate].sort()) validateFolder(folder);

// ---------- output ----------
const lines = [];
if (toValidate.size === 0 && errorCount === 0) {
  lines.push(`No portfolio folders changed — nothing to validate.`);
} else {
  for (const s of sections) {
    const icon = s.errors.length ? "❌" : s.warnings.length ? "⚠️" : "✅";
    lines.push(`#### ${icon} ${s.title}`);
    for (const e of s.errors) lines.push(`- ❌ ${e}`);
    for (const w of s.warnings) lines.push(`- ⚠️ ${w}`);
    for (const n of s.notes) lines.push(`- ${n}`);
    lines.push("");
  }
  lines.push(
    errorCount
      ? `**${errorCount} error(s)**, ${warningCount} warning(s).`
      : `**All checks passed**${warningCount ? ` with ${warningCount} warning(s)` : ""}.`
  );
}
const report = lines.join("\n");

console.log(report);
if (opts.report) fs.writeFileSync(opts.report, report + "\n");
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Portfolio validation\n\n${report}\n`);
}

process.exit(errorCount ? 1 : 0);
