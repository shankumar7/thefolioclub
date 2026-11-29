#!/usr/bin/env node
// Builds every `type: "source"` portfolio (a framework project in
// Collections/<slug>/source/) into .folio-build/<slug>/, where the site build
// picks it up as the portfolio's live preview.
//
//   node scripts/build-sources.mjs --all
//   node scripts/build-sources.mjs Collections/janedoe-next [...]
//
// Options:
//   --out <dir>      output folder (default .folio-build)
//   --report <file>  also write a JSON report
//   --strict         exit 1 if any build fails (CI's PR check); otherwise a
//                    failed portfolio is skipped so one bad build can't stop a deploy
//
// Each build runs on a throwaway copy of the project with:
//   - the package manager the lockfile names, installing exactly the lockfile
//     with lifecycle scripts disabled (--ignore-scripts),
//   - one named package.json script (build.script, default "build"),
//   - a clean environment: no tokens or secrets, CI=true, and FOLIO_BASE_PATH
//     set to the sub-path the portfolio is served from,
//   - a time limit (10 minutes by default).
// Only the declared output folder is kept; symlinks in it are dropped.
// In GitHub Actions this runs in its own job with a read-only token
// (.github/workflows/deploy-site.yml, ci.yml).

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import {
  BUILD_CACHE_DIR,
  COLLECTIONS_DIR,
  COLLECTIONS_DIRNAME,
  LOCKFILES,
  SOURCE_DIRNAME,
  buildSpec,
  listPortfolioFolders,
  readJSONSafe,
  servedBase,
  walkFolder,
} from "./lib/portfolio.mjs";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const OUT = path.resolve(flag("--out") || BUILD_CACHE_DIR);
const REPORT = flag("--report");
const STRICT = args.includes("--strict");
const TIMEOUT_MS = Number(process.env.FOLIO_BUILD_TIMEOUT_MS || 10 * 60 * 1000);
const SITE_BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

const skipValues = new Set(["--out", "--report", flag("--out"), flag("--report")]);
const requested = args.filter((a) => !a.startsWith("--") && !skipValues.has(a));
const folders = args.includes("--all")
  ? listPortfolioFolders()
  : requested.map((a) => path.basename(a.replace(/\/+$/, "")));

const sources = folders
  .map((slug) => ({ slug, m: readJSONSafe(path.join(COLLECTIONS_DIR, slug, "portfolio.json")).value }))
  .filter(({ m }) => m && m.type === "source");

if (!sources.length) {
  console.log("No source portfolios to build.");
  process.exit(0);
}

/** A minimal environment: nothing from the CI runner's secrets or tokens. */
function cleanEnv(home, base) {
  const keep = ["PATH", "LANG", "TERM", "TMPDIR", "COREPACK_HOME", "npm_config_cache", "HTTPS_PROXY", "HTTP_PROXY", "NO_PROXY", "NODE_EXTRA_CA_CERTS", "SSL_CERT_FILE"];
  const env = {};
  for (const k of keep) if (process.env[k]) env[k] = process.env[k];
  return {
    ...env,
    HOME: home,
    CI: "true",
    NODE_ENV: "production",
    FOLIO_BASE_PATH: base,
    PUBLIC_URL: base, // Create React App
    NEXT_TELEMETRY_DISABLED: "1",
    ASTRO_TELEMETRY_DISABLED: "1",
    GATSBY_TELEMETRY_DISABLED: "1",
    npm_config_audit: "false",
    npm_config_fund: "false",
  };
}

function run(cmd, cmdArgs, cwd, env, log) {
  const started = Date.now();
  const r = spawnSync(cmd, cmdArgs, { cwd, env, encoding: "utf8", timeout: TIMEOUT_MS, maxBuffer: 64 * 1024 * 1024 });
  log.push(`$ ${cmd} ${cmdArgs.join(" ")}  (${((Date.now() - started) / 1000).toFixed(1)}s)`);
  const out = `${r.stdout || ""}${r.stderr || ""}`.trim().split("\n").slice(-25).join("\n");
  if (out) log.push(out);
  if (r.error) throw new Error(r.error.code === "ETIMEDOUT" ? `timed out after ${TIMEOUT_MS / 1000}s` : r.error.message);
  if (r.status !== 0) throw new Error(`${cmd} ${cmdArgs[0]} exited with ${r.status}`);
}

function installCommand(pm) {
  if (pm === "pnpm") return ["corepack", ["pnpm", "install", "--frozen-lockfile", "--ignore-scripts"]];
  if (pm === "yarn") return ["corepack", ["yarn", "install", "--frozen-lockfile", "--ignore-scripts"]];
  return ["npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund", "--loglevel=error"]];
}

function runCommand(pm, script) {
  if (pm === "pnpm" || pm === "yarn") return ["corepack", [pm, "run", script]];
  return ["npm", ["run", script, "--silent"]];
}

fs.mkdirSync(OUT, { recursive: true });
const results = [];

for (const { slug, m } of sources) {
  const spec = buildSpec(m);
  const src = path.join(COLLECTIONS_DIR, slug, SOURCE_DIRNAME);
  const dest = path.join(OUT, slug);
  const base = servedBase(slug, SITE_BASE);
  const log = [];
  const started = Date.now();
  const work = fs.mkdtempSync(path.join(os.tmpdir(), `folio-${slug}-`));
  const proj = path.join(work, "project");
  const home = path.join(work, "home");
  fs.mkdirSync(home);

  try {
    if (!fs.existsSync(path.join(src, "package.json"))) throw new Error("source/package.json not found");
    const lock = Object.keys(LOCKFILES).find((f) => fs.existsSync(path.join(src, f)));
    if (!lock) throw new Error("no lockfile in source/");
    const pm = LOCKFILES[lock];

    // Copy the project (never node_modules, .git or symlinks).
    const { files } = walkFolder(src);
    for (const f of files) {
      const to = path.join(proj, f.rel);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(f.abs, to);
    }

    const env = cleanEnv(home, base);
    run(...installCommand(pm), proj, env, log);
    run(...runCommand(pm, spec.script), proj, env, log);

    const built = path.join(proj, spec.output);
    if (!fs.existsSync(path.join(built, "index.html"))) {
      throw new Error(`the build finished but ${spec.output}/index.html was not created`);
    }
    fs.rmSync(dest, { recursive: true, force: true });
    const out = walkFolder(built);
    for (const f of out.files) {
      const to = path.join(dest, f.rel);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(f.abs, to);
    }
    results.push({ slug, ok: true, seconds: Math.round((Date.now() - started) / 1000), files: out.files.length });
    console.log(`✔ ${COLLECTIONS_DIRNAME}/${slug}: built ${out.files.length} files in ${Math.round((Date.now() - started) / 1000)}s`);
  } catch (err) {
    fs.rmSync(dest, { recursive: true, force: true });
    results.push({ slug, ok: false, error: err.message, log: log.join("\n") });
    console.log(`✖ ${COLLECTIONS_DIRNAME}/${slug}: ${err.message}\n${log.join("\n")}\n`);
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

const failed = results.filter((r) => !r.ok);
const summary = [
  "## Framework portfolio builds",
  "",
  "| Portfolio | Result |",
  "|---|---|",
  ...results.map((r) => `| \`${r.slug}\` | ${r.ok ? `✅ ${r.files} files, ${r.seconds}s` : `❌ ${r.error}`} |`),
  "",
].join("\n");
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
if (REPORT) fs.writeFileSync(REPORT, JSON.stringify(results, null, 2) + "\n");
console.log(`\n${results.length - failed.length} built, ${failed.length} failed.`);
process.exit(STRICT && failed.length ? 1 : 0);
