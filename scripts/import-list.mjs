#!/usr/bin/env node
// Imports a public list of portfolio links as link-only ("external") entries.
// Each link becomes Collections/listed-<name>/portfolio.json, credited to the
// list it came from, with no code or content copied from the site itself.
//
//   node scripts/import-list.mjs --feed path/to/feed.json \
//     --source-name developer-portfolios \
//     --source-url https://github.com/emmabostian/developer-portfolios [--check] [--limit N]
//
// feed.json: [{ "name": "...", "url": "https://...", "tagline": "optional role" }]
//
// --check  visits each link (GET, 12s timeout, 24 at a time) and keeps only
//          sites that answer; plain http:// links are tried as https://.
//          Bot-protected sites that answer 401/403/429 count as live.
// Listed entries belong to the maintainers until their owner claims them
// (.github/ISSUE_TEMPLATE/claim-listing.yml), and anyone can ask for removal.

import fs from "node:fs";
import path from "node:path";
import { COLLECTIONS_DIR, listPortfolioFolders, readJSONSafe } from "./lib/portfolio.mjs";

const args = process.argv.slice(2);
const flag = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const FEED = flag("--feed");
const SOURCE_NAME = flag("--source-name") || "a public list";
const SOURCE_URL = flag("--source-url") || "";
const CHECK = args.includes("--check");
const LIMIT = Number(flag("--limit") || Infinity);
if (!FEED) {
  console.error("Usage: node scripts/import-list.mjs --feed feed.json --source-name NAME --source-url URL [--check]");
  process.exit(2);
}

const ascii = (s) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "");
const slugify = (s) => ascii(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const clean = (s, max) => String(s || "").replace(/\s+/g, " ").trim().slice(0, max);

const feed = JSON.parse(fs.readFileSync(FEED, "utf8")).slice(0, LIMIT);

// Existing listed entries, by URL, so re-running updates instead of duplicating.
const byUrl = new Map();
const taken = new Set(listPortfolioFolders());
for (const f of taken) {
  if (!f.startsWith("listed-")) continue;
  const { value } = readJSONSafe(path.join(COLLECTIONS_DIR, f, "portfolio.json"));
  if (value?.demo_url) byUrl.set(value.demo_url.replace(/\/+$/, "").toLowerCase(), f);
}

async function live(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch(url, { redirect: "follow", signal: ctrl.signal, headers: { "user-agent": "thefolioclub-link-check/1.0", accept: "text/html" } });
    r.body?.cancel().catch(() => {});
    return r.status < 400 || [401, 403, 429].includes(r.status) ? r.status : false;
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

async function resolve(entry) {
  let url = String(entry.url || "").trim();
  if (!/^https?:\/\//i.test(url)) return { skip: "not a web link" };
  if (url.startsWith("http://")) url = "https://" + url.slice(7);
  try {
    url = new URL(url).href;
  } catch {
    return { skip: "invalid URL" };
  }
  if (!CHECK) return { url };
  const ok = await live(url);
  return ok ? { url } : { skip: "did not answer over https" };
}

// Check links with bounded concurrency.
const results = new Array(feed.length);
let next = 0;
let done = 0;
await Promise.all(
  Array.from({ length: CHECK ? 24 : 1 }, async () => {
    while (next < feed.length) {
      const i = next++;
      results[i] = await resolve(feed[i]);
      if (CHECK && ++done % 200 === 0) console.log(`  checked ${done}/${feed.length}`);
    }
  })
);

let written = 0;
const skipped = [];
feed.forEach((entry, i) => {
  const r = results[i];
  const name = clean(entry.name, 80);
  if (!name) return skipped.push({ entry, why: "no name" });
  if (r.skip) return skipped.push({ entry, why: r.skip });

  const key = r.url.replace(/\/+$/, "").toLowerCase();
  let slug = byUrl.get(key);
  if (!slug) {
    const base = `listed-${slugify(name) || "portfolio"}`.slice(0, 56).replace(/-+$/, "");
    slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    taken.add(slug);
    byUrl.set(key, slug);
  }

  const role = clean(entry.tagline, 60);
  const manifest = {
    name,
    title: role && `${name}, ${role}`.length <= 80 ? `${name}, ${role}` : `${name}'s portfolio`.slice(0, 80),
    slug,
    type: "external",
    category: "developer",
    description: clean(`${role ? `${role}. ` : ""}A personal portfolio listed in the ${SOURCE_NAME} collection.`, 200),
    tags: ["listed"],
    github: "https://github.com/shankumar7",
    demo_url: r.url,
    listed: { from: SOURCE_NAME, source: SOURCE_URL },
  };
  const dir = path.join(COLLECTIONS_DIR, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "portfolio.json"), JSON.stringify(manifest, null, 2) + "\n");
  written++;
});

console.log(`\nImported ${written} link(s) from ${SOURCE_NAME}; skipped ${skipped.length}.`);
const reasons = {};
for (const s of skipped) reasons[s.why] = (reasons[s.why] || 0) + 1;
for (const [why, n] of Object.entries(reasons)) console.log(`  ${n} × ${why}`);
if (flag("--skipped")) fs.writeFileSync(flag("--skipped"), JSON.stringify(skipped, null, 2) + "\n");
