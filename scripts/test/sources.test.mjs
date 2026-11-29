// Tests for type "source": validation, the CI builder and path rebasing.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rebaseAbsolutePaths } from "../lib/portfolio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const VALIDATE = path.join(here, "..", "validate.mjs");

function png() {
  const b = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.write("IHDR", 12);
  b.writeUInt32BE(1200, 16);
  b.writeUInt32BE(750, 20);
  return b;
}

function write(root, files) {
  for (const [rel, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), content);
  }
}

function sourceFolder(slug, extra = {}, files = {}) {
  return {
    "portfolio.json": JSON.stringify({
      name: "Jane", title: "Jane's site", slug, type: "source", description: "A site.",
      tech: ["Vite"], github: "https://github.com/janedoe", screenshot: "preview.png", ...extra,
    }),
    "preview.png": png(),
    "source/package.json": JSON.stringify({ name: "x", private: true, scripts: { build: "node build.mjs" } }),
    "source/package-lock.json": JSON.stringify({ name: "x", lockfileVersion: 3, requires: true, packages: { "": { name: "x" } } }),
    "source/build.mjs":
      'import fs from "node:fs"; fs.mkdirSync("dist", { recursive: true });' +
      'fs.writeFileSync("dist/index.html", `<img src="/img/a.png"> base=${process.env.FOLIO_BASE_PATH} token=${process.env.GITHUB_TOKEN || "none"}`);' +
      'fs.mkdirSync("dist/img", { recursive: true }); fs.writeFileSync("dist/img/a.png", "x");',
    ...files,
  };
}

function validate(root) {
  const r = spawnSync(process.execPath, [VALIDATE, "--root", root, "--all"], { encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
}

test("a source portfolio with package.json, lockfile and build script passes", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "folio-src-"));
  write(path.join(root, "Collections", "janedoe-vite"), sourceFolder("janedoe-vite", { build: { script: "build", output: "dist" } }));
  const r = validate(root);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Built by CI: `npm run build`/);
});

test("source needs source/, a lockfile, the script, and a safe output path", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "folio-src-"));
  const f = sourceFolder("janedoe-bad", { build: { script: "deploy", output: "../etc" } });
  delete f["source/package-lock.json"];
  write(path.join(root, "Collections", "janedoe-bad"), f);
  const r = validate(root);
  assert.equal(r.code, 1);
  assert.match(r.out, /build.output/);
  assert.match(r.out, /no `deploy` script/);
  assert.match(r.out, /Commit a lockfile/);
});

test("Next.js source must use a static export", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "folio-src-"));
  write(path.join(root, "Collections", "janedoe-next"), sourceFolder("janedoe-next", {}, {
    "source/package.json": JSON.stringify({ name: "x", scripts: { build: "next build" }, dependencies: { next: "15.0.0" } }),
    "source/next.config.ts": "export default {};",
  }));
  assert.match(validate(root).out, /need a static export/);
});

test("rebaseAbsolutePaths rewrites only paths that exist in the output", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "folio-rb-"));
  write(dir, {
    "index.html": '<img src="/img/a.png"><a href="/about">x</a><script src="/_next/x.js"></script><a href="https://x.dev/img/a.png">',
    "img/a.png": "x",
    "_next/x.js": 'const p="/_next/static/";url("/img/a.png")',
  });
  rebaseAbsolutePaths(dir, "/club/collections/jane");
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  assert.match(html, /src="\/club\/collections\/jane\/img\/a.png"/);
  assert.match(html, /src="\/club\/collections\/jane\/_next\/x.js"/);
  assert.match(html, /href="\/about"/); // a route, not a file: untouched
  assert.match(html, /https:\/\/x.dev\/img\/a.png/); // external: untouched
  assert.match(fs.readFileSync(path.join(dir, "_next/x.js"), "utf8"), /"\/club\/collections\/jane\/_next\/static\/"/);
});

test("build-sources builds a source portfolio with a clean environment", () => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), "folio-repo-"));
  // A throwaway copy of the scripts, so the builder resolves this temp repo as REPO_ROOT.
  fs.cpSync(path.join(here, ".."), path.join(repo, "scripts"), { recursive: true });
  write(path.join(repo, "Collections", "janedoe-vite"), sourceFolder("janedoe-vite"));
  const r = spawnSync(process.execPath, [path.join(repo, "scripts", "build-sources.mjs"), "--all", "--strict"], {
    encoding: "utf8",
    env: { ...process.env, GITHUB_TOKEN: "secret-should-not-leak", NEXT_PUBLIC_BASE_PATH: "/club" },
  });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const html = fs.readFileSync(path.join(repo, ".folio-build", "janedoe-vite", "index.html"), "utf8");
  assert.match(html, /base=\/club\/collections\/janedoe-vite/);
  assert.match(html, /token=none/);
  assert.ok(fs.existsSync(path.join(repo, ".folio-build", "janedoe-vite", "img", "a.png")));
});
