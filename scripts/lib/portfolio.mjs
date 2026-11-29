// Shared rules for everything that reads a contributor folder:
//   - scripts/validate.mjs        (CI check on pull requests)
//   - scripts/new-portfolio.mjs   (local scaffolder)
//   - site/scripts/build-manifest.mjs (site build + ZIP generation)
//
// Zero npm dependencies on purpose. Nothing in this repo ever runs
// `npm install` or executes code from inside Collections/<folder>/ — these
// helpers only *read* files.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = path.resolve(__dirname, "..", "..");
export const COLLECTIONS_DIRNAME = "Collections";
export const COLLECTIONS_DIR = path.join(REPO_ROOT, COLLECTIONS_DIRNAME);

export const REQUIRED_FIELDS = ["name", "title", "slug", "type", "description", "github"];
/** Required unless `type` is "external" (a link-only submission). */
export const REQUIRED_UNLESS_EXTERNAL = ["tech", "screenshot"];
/** Required for "static" and "prebuilt"; "source" gets a screenshot from CI when it has none. */
export const OPTIONAL_FOR_SOURCE = ["screenshot"];
/** Files that describe a folder rather than being part of the portfolio's code. */
export const META_FILES = new Set(["portfolio.json", "README.md", "NEEDS_FILES.md"]);
export const VALID_TYPES = ["static", "prebuilt", "source", "external"];
export const VALID_CATEGORIES = ["developer", "designer", "student", "creative", "data", "other"];
export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const MAX_SLUG_CHARS = 60;
export const MAX_TITLE_CHARS = 80;
export const MAX_DESCRIPTION_CHARS = 200;
export const MAX_TAGS = 8;
export const MAX_FOLDER_BYTES = 15 * 1024 * 1024; // 15 MB
export const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB per file
export const SCREENSHOT_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"];

/** Never copied to the site, never included in a download. */
export const IGNORED_NAMES = new Set([
  "node_modules",
  ".git",
  ".DS_Store",
  "Thumbs.db",
  ".env",
  ".env.local",
  ".vercel",
  ".netlify",
  ".next",
  ".cache",
]);

/** File types a portfolio has no reason to contain. */
export const BLOCKED_EXTENSIONS = new Set([
  ".exe", ".dll", ".so", ".dylib", ".bin", ".msi", ".dmg", ".app", ".apk",
  ".bat", ".cmd", ".com", ".ps1", ".vbs", ".scr", ".jar", ".deb", ".rpm",
  ".pem", ".key", ".p12", ".pfx",
]);

export function readJSONSafe(filePath) {
  try {
    return { value: JSON.parse(fs.readFileSync(filePath, "utf8")), error: null };
  } catch (err) {
    return { value: null, error: err };
  }
}

/** "https://github.com/JaneDoe/" -> "janedoe" (lowercased), or "" if not a profile URL. */
export function usernameFromGithub(url) {
  if (typeof url !== "string") return "";
  const m = url.trim().match(/^https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9-]{1,39})\/?$/);
  return m ? m[1].toLowerCase() : "";
}

export function isHttpsUrl(value) {
  if (typeof value !== "string" || !value) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Walk a folder and list every regular file, skipping IGNORED_NAMES.
 * Symlinks are reported separately and never followed.
 * @returns {{ files: { rel: string, abs: string, size: number }[], symlinks: string[] }}
 */
export function walkFolder(root) {
  const files = [];
  const symlinks = [];
  function visit(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (IGNORED_NAMES.has(entry.name)) continue;
      const abs = path.join(dir, entry.name);
      const rel = path.relative(root, abs).split(path.sep).join("/");
      if (entry.isSymbolicLink()) {
        symlinks.push(rel);
      } else if (entry.isDirectory()) {
        visit(abs);
      } else if (entry.isFile()) {
        files.push({ rel, abs, size: fs.statSync(abs).size });
      }
    }
  }
  visit(root);
  return { files, symlinks };
}

/** Folders that are real submissions (skips `_template`, dot-folders, stray files). */
export function listPortfolioFolders(collectionsDir = COLLECTIONS_DIR) {
  if (!fs.existsSync(collectionsDir)) return [];
  return fs
    .readdirSync(collectionsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("_") && !e.name.startsWith("."))
    .map((e) => e.name)
    .sort();
}

/** Read width/height from a PNG, JPEG or GIF header. Returns null if unknown. */
export function imageSize(filePath) {
  let buf;
  try {
    const fd = fs.openSync(filePath, "r");
    buf = Buffer.alloc(64 * 1024);
    const read = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    buf = buf.subarray(0, read);
  } catch {
    return null;
  }
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length > 10 && buf.toString("ascii", 0, 3) === "GIF") {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  }
  return null;
}

/** Where the embeddable HTML lives for a given manifest type, relative to the folder. */
export function embedRootFor(type) {
  if (type === "static") return "";
  if (type === "prebuilt") return "dist";
  return null; // "source" is built by CI into BUILD_CACHE_DIR; "external" is a link
}

// ---------- type "source": framework projects built by CI ----------

/** Where scripts/build-sources.mjs puts each source portfolio's built site. */
export const BUILD_CACHE_DIR = path.join(REPO_ROOT, ".folio-build");
export const SOURCE_DIRNAME = "source";
/** Lockfile → package manager. A source portfolio must commit exactly one. */
export const LOCKFILES = {
  "package-lock.json": "npm",
  "pnpm-lock.yaml": "pnpm",
  "yarn.lock": "yarn",
};
export const BUILD_SCRIPT_PATTERN = /^[a-z0-9][a-z0-9:_-]{0,39}$/;
export const BUILD_OUTPUT_PATTERN = /^[A-Za-z0-9_-][A-Za-z0-9._-]*(\/[A-Za-z0-9_-][A-Za-z0-9._-]*)*$/;

/** The build spec of a source portfolio, with defaults filled in. */
export function buildSpec(manifest) {
  const b = manifest && typeof manifest.build === "object" && manifest.build ? manifest.build : {};
  return {
    script: typeof b.script === "string" ? b.script : "build",
    output: typeof b.output === "string" ? b.output.replace(/^\.\//, "").replace(/\/+$/, "") : "dist",
  };
}

/** The sub-path a portfolio is served from on the gallery, e.g. "/thefolioclub/collections/janedoe-site". */
export function servedBase(slug, siteBase = process.env.NEXT_PUBLIC_BASE_PATH || "") {
  return `${siteBase.replace(/\/+$/, "")}/collections/${slug}`;
}

/**
 * Point root-absolute asset paths at the folder a portfolio is served from.
 * A quoted or url() path like "/img/me.png" is rewritten to "<base>/img/me.png"
 * only when its first segment exists in the output folder, so routes, external
 * URLs and paths that already include the base are left alone.
 */
export function rebaseAbsolutePaths(dir, base) {
  if (!base) return 0;
  const top = new Set(fs.readdirSync(dir));
  const re = /(["'`(=]\s*)\/(?!\/)([A-Za-z0-9_@][A-Za-z0-9._@-]*)(?=[/"'`)?#\s]|$)/g;
  let changed = 0;
  const { files } = walkFolder(dir);
  for (const f of files) {
    if (!/\.(html?|css|m?js|json|webmanifest|svg)$/i.test(f.rel)) continue;
    const text = fs.readFileSync(f.abs, "utf8");
    const out = text.replace(re, (m, lead, seg) => (top.has(seg) ? `${lead}${base}/${seg}` : m));
    if (out !== text) {
      fs.writeFileSync(f.abs, out);
      changed++;
    }
  }
  return changed;
}
