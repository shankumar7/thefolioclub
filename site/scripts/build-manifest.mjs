#!/usr/bin/env node
// Reads ../Collections and produces everything the site needs:
//
//   data/portfolios.json            -> read by the Next.js pages at build time
//   public/api/portfolios.json      -> the same data, published as a public JSON API
//   public/collections/<slug>/...   -> live, embeddable copy (static / prebuilt only)
//   public/previews/<slug>.<ext>    -> card screenshot
//   public/downloads/<slug>.zip     -> the whole folder, ready to download
//
// This is the only part of the site that touches contributor folders. It
// copies files and parses portfolio.json — it never installs or executes
// anything found inside them, and it skips symlinks entirely.
//
// Runs automatically before `npm run dev` and `npm run build`.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  COLLECTIONS_DIR,
  COLLECTIONS_DIRNAME,
  META_FILES,
  REPO_ROOT,
  VALID_CATEGORIES,
  VALID_TYPES,
  embedRootFor,
  listPortfolioFolders,
  readJSONSafe,
  usernameFromGithub,
  walkFolder,
  BUILD_CACHE_DIR,
  rebaseAbsolutePaths,
  servedBase,
} from "../../scripts/lib/portfolio.mjs";
import { createZip } from "../../scripts/lib/zip.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(SITE_ROOT, "public");
const OUT = {
  collections: path.join(PUBLIC_DIR, "collections"),
  previews: path.join(PUBLIC_DIR, "previews"),
  downloads: path.join(PUBLIC_DIR, "downloads"),
  api: path.join(PUBLIC_DIR, "api"),
  data: path.join(SITE_ROOT, "data", "portfolios.json"),
};
const MAX_LISTED_FILES = 300;

/** One `git log` for the whole folder → first/last commit date per portfolio. */
function gitDates() {
  const dates = new Map(); // folder -> { added, updated }
  let out = "";
  try {
    out = execFileSync(
      "git",
      ["log", "--format=@@%aI", "--name-only", "--", `${COLLECTIONS_DIRNAME}/`],
      { cwd: REPO_ROOT, stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 }
    ).toString();
  } catch {
    return dates; // not a git checkout — fine
  }
  let current = null;
  for (const line of out.split("\n")) {
    if (line.startsWith("@@")) {
      current = line.slice(2).trim();
      continue;
    }
    const parts = line.trim().split("/");
    if (parts[0] !== COLLECTIONS_DIRNAME || parts.length < 3 || !current) continue;
    const folder = parts[1];
    const d = dates.get(folder) || { added: current, updated: current };
    // git log is newest-first: keep the first seen as `updated`, last seen as `added`.
    d.added = current;
    dates.set(folder, d);
  }
  return dates;
}

function copyFiles(files, fromRel, destDir) {
  for (const f of files) {
    if (fromRel && !f.rel.startsWith(`${fromRel}/`)) continue;
    const relInside = fromRel ? f.rel.slice(fromRel.length + 1) : f.rel;
    if (!fromRel && (f.rel.startsWith("source/") || f.rel === "portfolio.json")) continue;
    const dest = path.join(destDir, relInside);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(f.abs, dest);
  }
}

function clean() {
  for (const dir of [OUT.collections, OUT.previews, OUT.downloads, OUT.api]) {
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.mkdirSync(path.dirname(OUT.data), { recursive: true });
}

function main() {
  clean();
  const folders = listPortfolioFolders();
  if (!folders.length) console.warn(`No portfolios found in ${COLLECTIONS_DIR}.`);

  const dates = gitDates();
  const entries = [];

  for (const folderName of folders) {
    const folderPath = path.join(COLLECTIONS_DIR, folderName);
    const { value: m } = readJSONSafe(path.join(folderPath, "portfolio.json"));
    const skip = (why) => console.warn(`Skipping ${COLLECTIONS_DIRNAME}/${folderName} — ${why}`);

    if (!m || typeof m !== "object") { skip("missing or invalid portfolio.json"); continue; }
    if (m.slug !== folderName) { skip("slug doesn't match folder name"); continue; }
    if (!VALID_TYPES.includes(m.type)) { skip(`unknown type "${m.type}"`); continue; }

    const { files, symlinks } = walkFolder(folderPath);
    if (symlinks.length) console.warn(`  ignoring symlinks in ${folderName}: ${symlinks.join(", ")}`);

    // Screenshot -> public/previews/<slug><ext>
    let screenshotUrl = null;
    const shotFile = files.find((f) => f.rel === m.screenshot);
    if (shotFile) {
      const ext = path.extname(shotFile.rel).toLowerCase();
      fs.copyFileSync(shotFile.abs, path.join(OUT.previews, `${folderName}${ext}`));
      screenshotUrl = `/previews/${folderName}${ext}`;
    } else if (fs.existsSync(path.join(BUILD_CACHE_DIR, `${folderName}.preview.png`))) {
      // A source portfolio without a screenshot: CI captured one from its build.
      fs.copyFileSync(path.join(BUILD_CACHE_DIR, `${folderName}.preview.png`), path.join(OUT.previews, `${folderName}.png`));
      screenshotUrl = `/previews/${folderName}.png`;
    }

    // Live copy: static/prebuilt from the folder, source from CI's build
    // (.folio-build/<slug>, made by scripts/build-sources.mjs).
    const embedRoot = embedRootFor(m.type);
    let embedUrl = null;
    let buildState = null; // "built" | "missing" for source portfolios
    const dest = path.join(OUT.collections, folderName);
    if (embedRoot !== null) {
      const entry = files.find((f) => f.rel === (embedRoot ? `${embedRoot}/index.html` : "index.html"));
      if (entry) {
        copyFiles(files, embedRoot, dest);
        embedUrl = `/collections/${folderName}/index.html`;
      }
    } else if (m.type === "source") {
      const built = path.join(BUILD_CACHE_DIR, folderName);
      if (fs.existsSync(path.join(built, "index.html"))) {
        copyFiles(walkFolder(built).files, "", dest);
        embedUrl = `/collections/${folderName}/index.html`;
        buildState = "built";
      } else {
        buildState = "missing";
        console.warn(`  ${folderName}: no build in .folio-build/ (run npm run build:sources) — showing its screenshot`);
      }
    }
    if (embedUrl) rebaseAbsolutePaths(dest, servedBase(folderName));

    const d = dates.get(folderName);
    const addedAt = d?.added || new Date(0).toISOString();
    const updatedAt = d?.updated || addedAt;

    // Download: the whole folder, nested under <slug>/ — only when there is
    // code to download. A link-only entry (just portfolio.json + screenshot)
    // gets no ZIP; its card links out instead.
    const codeFiles = files.filter((f) => !META_FILES.has(f.rel) && f.rel !== m.screenshot);
    const hasCode = codeFiles.length > 0;
    let zipUrl = null;
    let zipBytes = 0;
    if (hasCode) {
      const mtime = new Date(updatedAt);
      const zip = createZip(
        files.map((f) => ({ name: `${folderName}/${f.rel}`, data: fs.readFileSync(f.abs), mtime }))
      );
      fs.writeFileSync(path.join(OUT.downloads, `${folderName}.zip`), zip);
      zipUrl = `/downloads/${folderName}.zip`;
      zipBytes = zip.length;
    }

    let host = "";
    try {
      host = m.demo_url ? new URL(m.demo_url).hostname.replace(/^www\./, "") : "";
    } catch {
      /* invalid URL — validator reports it */
    }

    const author = usernameFromGithub(m.github);
    const totalBytes = files.reduce((n, f) => n + f.size, 0);

    entries.push({
      slug: folderName,
      name: String(m.name || folderName),
      title: String(m.title || folderName),
      description: String(m.description || ""),
      type: m.type,
      category: VALID_CATEGORIES.includes(m.category) ? m.category : "other",
      tech: Array.isArray(m.tech) ? m.tech.map(String) : [],
      tags: Array.isArray(m.tags) ? m.tags.map((t) => String(t).toLowerCase()) : [],
      github: m.github || "",
      author,
      avatarUrl: author ? `https://github.com/${author}.png?size=96` : null,
      demoUrl: m.demo_url || "",
      repository: typeof m.repository === "string" ? m.repository : "",
      listed:
        m.listed && typeof m.listed === "object"
          ? { from: String(m.listed.from || ""), source: String(m.listed.source || "") }
          : null,
      preset:
        m.preset && typeof m.preset === "object"
          ? { layout: String(m.preset.layout || ""), style: String(m.preset.style || ""), person: String(m.preset.person || "") }
          : null,
      host,
      license: typeof m.license === "string" && m.license ? m.license : null,
      screenshotUrl,
      embeddable: Boolean(embedUrl),
      buildState,
      embedUrl,
      hasCode,
      zipUrl,
      zipBytes,
      totalBytes,
      fileCount: files.length,
      files: files.slice(0, MAX_LISTED_FILES).map((f) => ({ path: f.rel, size: f.size })),
      sourcePath: `${COLLECTIONS_DIRNAME}/${folderName}`,
      addedAt,
      updatedAt,
    });
  }

  // Accession number = order of first commit (ties broken by slug).
  entries.sort((a, b) => a.addedAt.localeCompare(b.addedAt) || a.slug.localeCompare(b.slug));
  // Zero-padded so the numbers also sort as text, however many there are.
  const width = Math.max(3, String(entries.length).length);
  entries.forEach((e, i) => (e.accession = String(i + 1).padStart(width, "0")));

  fs.writeFileSync(OUT.data, JSON.stringify(entries, null, 2) + "\n");

  const publicApi = {
    generatedAt: new Date().toISOString(),
    count: entries.length,
    portfolios: entries.map(({ files, ...rest }) => rest),
  };
  fs.writeFileSync(path.join(OUT.api, "portfolios.json"), JSON.stringify(publicApi, null, 2) + "\n");

  // What the gallery's client needs, newest first and compact: it fetches this
  // once instead of every card being embedded in the page.
  const CARD_FIELDS = ["slug", "title", "name", "author", "host", "description", "type", "category", "tech", "tags", "screenshotUrl", "zipUrl", "zipBytes", "demoUrl", "accession", "updatedAt", "embeddable", "repository", "preset", "listed"];
  const cards = [...entries]
    .sort((a, b) => b.accession.localeCompare(a.accession))
    .map((e) => Object.fromEntries(CARD_FIELDS.map((k) => [k, e[k]])));
  fs.writeFileSync(path.join(OUT.api, "gallery.json"), JSON.stringify(cards));

  console.log(`Built ${entries.length} portfolio(s): manifest, previews, live copies and ZIP downloads.`);
}

main();
