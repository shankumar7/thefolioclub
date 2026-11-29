#!/usr/bin/env node
// Turns an issue created from .github/ISSUE_TEMPLATE/portfolio-submission.yml
// into a Collections/<author>-<short-name>/ folder.
//
// Run by .github/workflows/issue-to-pr.yml, which only fires after a
// maintainer applies the `approved-submission` label.
//
// Env:
//   ISSUE_BODY    rendered issue body
//   ISSUE_NUMBER  issue number
//   ISSUE_AUTHOR  login of the person who opened the issue (owns the folder)
//
// Prints `slug=<slug>` as its last line for the workflow to pick up.
//
// Safety: no shell. Downloads go through execFileSync with fixed argv, are
// restricted to GitHub-hosted attachment URLs, size-capped, and extracted
// with `unzip` (which refuses ../ paths). Symlinks are deleted afterwards and
// the validator runs on the result before anything is pushed.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { COLLECTIONS_DIR, COLLECTIONS_DIRNAME, VALID_CATEGORIES, walkFolder } from "./lib/portfolio.mjs";

const body = process.env.ISSUE_BODY || "";
const issueNumber = process.env.ISSUE_NUMBER || "0";
const author = (process.env.ISSUE_AUTHOR || "").toLowerCase();

if (!/^[a-z0-9-]{1,39}$/.test(author)) {
  console.error(`Invalid or missing ISSUE_AUTHOR: "${author}"`);
  process.exit(1);
}

/** "### Label\n\nvalue" blocks → { Label: value } */
function parseIssueForm(text) {
  const fields = {};
  for (const block of text.split(/^###\s+/m).slice(1)) {
    const nl = block.indexOf("\n");
    const heading = (nl === -1 ? block : block.slice(0, nl)).trim();
    const value = nl === -1 ? "" : block.slice(nl + 1).trim();
    fields[heading] = value === "_No response_" ? "" : value;
  }
  return fields;
}

const slugify = (s) =>
  String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const csv = (v) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);

// Labels must match the `label:` values in the issue templates exactly:
// portfolio-submission.yml (full) and add-link.yml (link only).
const f = parseIssueForm(body);
const isLinkForm = "Website URL" in f;
const linkUrl = isLinkForm ? findUrls(f["Website URL"])[0] || "" : "";

// `--print-url`: print the https URL to screenshot (link submissions) and exit.
if (process.argv.includes("--print-url")) {
  const url = linkUrl || findUrls(f["Live demo URL"] || "")[0] || "";
  console.log(/^https:\/\/[^\s"'`$\\]+$/.test(url) ? url : "");
  process.exit(0);
}

function hostSlug(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return slugify(host.replace(/\.(com|dev|io|me|net|org|app|site|xyz|co|page|vercel\.app|netlify\.app|github\.io)$/, ""));
  } catch {
    return "";
  }
}
const shortName =
  slugify(f["Short name for your portfolio"]) ||
  (isLinkForm ? (hostSlug(linkUrl) && hostSlug(linkUrl) !== author ? hostSlug(linkUrl) : "site") : "") ||
  `submission-${issueNumber}`;
const slug = `${author}-${shortName}`.slice(0, 60).replace(/-+$/, "");
const typeRaw = isLinkForm ? "external" : f["Submission type"] || "";
const type = typeRaw.startsWith("static") ? "static" : typeRaw.startsWith("prebuilt") ? "prebuilt" : "external";
const categoryRaw = slugify(f["Category"]);
const category = VALID_CATEGORIES.includes(categoryRaw) ? categoryRaw : "other";

const folder = path.join(COLLECTIONS_DIR, slug);
if (fs.existsSync(folder)) {
  console.error(`${COLLECTIONS_DIRNAME}/${slug} already exists — ask the submitter for a different short name.`);
  process.exit(1);
}
fs.mkdirSync(folder, { recursive: true });

// --- downloads (GitHub-hosted attachments only) ---
const ALLOWED_URL =
  /^https:\/\/(?:github\.com\/user-attachments\/(?:files|assets)\/[\w./-]+|github\.com\/[\w.-]+\/[\w.-]+\/files\/\d+\/[\w.%-]+|user-images\.githubusercontent\.com\/[\w./%-]+|private-user-images\.githubusercontent\.com\/[\w./%?=&-]+)$/;

function findUrls(text) {
  return [...(text || "").matchAll(/https:\/\/[^\s)<>"\]]+/g)].map((m) => m[0]);
}

function download(url, dest) {
  if (!ALLOWED_URL.test(url)) {
    console.warn(`Not downloading ${url} — only files attached to the issue are fetched automatically.`);
    return false;
  }
  try {
    execFileSync(
      "curl",
      ["--fail", "--location", "--silent", "--show-error", "--max-filesize", "26214400", "--max-time", "60",
       "--proto", "=https", "--output", dest, url],
      { stdio: "inherit" }
    );
    return true;
  } catch (err) {
    console.warn(`Download failed for ${url}: ${err.message}`);
    return false;
  }
}

let extracted = false;
const filesField = f["Your files"] || "";
if (type !== "external") {
  const zipUrl = findUrls(filesField).find((u) => /\.zip($|\?)/i.test(u) || u.includes("/user-attachments/files/"));
  if (zipUrl) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "folio-"));
    const zip = path.join(tmp, "upload.zip");
    const out = path.join(tmp, "out");
    if (download(zipUrl, zip)) {
      try {
        execFileSync("unzip", ["-q", "-o", zip, "-d", out], { stdio: "inherit" });
        // Drop macOS junk; if the zip wraps everything in one folder, unwrap it.
        fs.rmSync(path.join(out, "__MACOSX"), { recursive: true, force: true });
        let src = out;
        const top = fs.readdirSync(out).filter((n) => !n.startsWith("."));
        if (top.length === 1 && fs.statSync(path.join(out, top[0])).isDirectory()) src = path.join(out, top[0]);
        // Prebuilt zips are expected to be the build output → put under dist/.
        const target = type === "prebuilt" && !fs.existsSync(path.join(src, "dist")) ? path.join(folder, "dist") : folder;
        fs.cpSync(src, target, { recursive: true, verbatimSymlinks: true });
        extracted = true;
      } catch (err) {
        console.warn(`Could not extract the zip: ${err.message}`);
      }
    }
  }
}

// Remove anything we never want: symlinks, node_modules, portfolio.json from the zip (we write our own).
(function scrub(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name);
    if (e.isSymbolicLink() || e.name === "node_modules" || e.name === ".git") {
      fs.rmSync(abs, { recursive: true, force: true });
    } else if (e.isDirectory()) scrub(abs);
  }
})(folder);

// --- screenshot ---
// The workflow may have captured the live site already (SCREENSHOT_FILE).
if (process.env.SCREENSHOT_FILE && fs.existsSync(process.env.SCREENSHOT_FILE)) {
  fs.copyFileSync(process.env.SCREENSHOT_FILE, path.join(folder, "preview.png"));
}
let screenshot = ["preview.png", "preview.jpg", "preview.jpeg", "preview.webp"].find((n) =>
  fs.existsSync(path.join(folder, n))
);
if (!screenshot) {
  const img = findUrls(f["Screenshot"] || "")[0];
  if (img) {
    const ext = (img.match(/\.(png|jpe?g|webp|gif)(?:$|\?)/i)?.[1] || "png").toLowerCase();
    const name = `preview.${ext === "jpeg" ? "jpg" : ext}`;
    if (download(img, path.join(folder, name))) screenshot = name;
  }
}
if (!screenshot && type !== "external") {
  screenshot = "preview.svg";
  fs.writeFileSync(
    path.join(folder, screenshot),
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750"><rect width="100%" height="100%" fill="#EEF0E8"/>' +
      '<text x="50%" y="50%" font-family="monospace" font-size="28" fill="#5C5F52" text-anchor="middle">preview pending</text></svg>\n'
  );
}

if (!extracted && type !== "external") {
  fs.writeFileSync(
    path.join(folder, "NEEDS_FILES.md"),
    `Scaffolded automatically from issue #${issueNumber}, but no files could be extracted.\n\n` +
      `Push the portfolio files to this branch, then delete this file.\n\n` +
      `What the submitter provided:\n\n${filesField || "(nothing)"}\n`
  );
}

const manifest = {
  name: (f["Your name"] || author).slice(0, 80),
  title: (f["Portfolio title"] || (isLinkForm ? `${f["Your name"] || author}'s portfolio` : "Untitled portfolio")).slice(0, 80),
  slug,
  type,
  category,
  description: (f["Description"] || "Description pending.").replace(/\s+/g, " ").slice(0, 200),
  tech: csv(f["Technologies used"] || f["Built with (optional)"]).slice(0, 12),
  tags: csv(f["Style tags (optional)"]).map((t) => slugify(t)).filter(Boolean).slice(0, 8),
  github: `https://github.com/${author}`,
  demo_url: linkUrl || findUrls(f["Live demo URL"] || "")[0] || "",
  screenshot: screenshot || undefined,
  license: (f["License"] || "").trim().slice(0, 40) || undefined,
};
if (!manifest.tech.length && type !== "external") manifest.tech = ["HTML", "CSS"];
fs.writeFileSync(path.join(folder, "portfolio.json"), JSON.stringify(manifest, null, 2) + "\n");

const { files } = walkFolder(folder);
console.log(`Scaffolded ${COLLECTIONS_DIRNAME}/${slug} (${type}, ${files.length} files, extracted=${extracted})`);
console.log(`slug=${slug}`);
