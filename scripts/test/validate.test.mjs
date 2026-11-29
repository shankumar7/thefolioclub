// Run with: npm test   (uses node's built-in test runner — no dependencies)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createZip } from "../lib/zip.mjs";
import { usernameFromGithub, imageSize } from "../lib/portfolio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const VALIDATE = path.join(here, "..", "validate.mjs");

// 1×1 PNG header good enough for imageSize(); dimensions 1200×750.
function png(w = 1200, h = 750) {
  const b = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.writeUInt32BE(13, 8);
  b.write("IHDR", 12);
  b.writeUInt32BE(w, 16);
  b.writeUInt32BE(h, 20);
  return b;
}

function makeRepo(folders) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "folio-"));
  for (const [name, files] of Object.entries(folders)) {
    const dir = path.join(root, "Collections", name);
    fs.mkdirSync(dir, { recursive: true });
    for (const [rel, content] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
      fs.writeFileSync(path.join(dir, rel), content);
    }
  }
  return root;
}

function manifest(slug, extra = {}) {
  return JSON.stringify({
    name: "Jane",
    title: "Jane's site",
    slug,
    type: "static",
    description: "A portfolio.",
    tech: ["HTML"],
    github: "https://github.com/janedoe",
    screenshot: "preview.png",
    ...extra,
  });
}

const goodStatic = (slug, extra) => ({
  "portfolio.json": manifest(slug, extra),
  "index.html": '<meta name="viewport" content="width=device-width"><link href="./style.css">',
  "preview.png": png(),
});

function run(root, args) {
  const r = spawnSync(process.execPath, [VALIDATE, "--root", root, ...args], { encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
}

test("valid static portfolio passes", () => {
  const root = makeRepo({ "janedoe-minimal": goodStatic("janedoe-minimal") });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /All checks passed/);
});

test("slug must match folder name", () => {
  const root = makeRepo({ "janedoe-minimal": goodStatic("something-else") });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /must exactly match the folder name/);
});

test("missing required fields and bad type fail", () => {
  const root = makeRepo({
    "janedoe-x": { "portfolio.json": JSON.stringify({ slug: "janedoe-x", type: "spa" }), "preview.png": png() },
  });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /missing required field `name`/);
  assert.match(r.out, /`type` must be one of/);
});

test("static with package.json and node_modules fails", () => {
  const files = goodStatic("janedoe-npm");
  files["package.json"] = "{}";
  files["node_modules/x/index.js"] = "";
  const root = makeRepo({ "janedoe-npm": files });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /package.json/);
  assert.match(r.out, /node_modules/);
});

test("prebuilt requires dist/index.html", () => {
  const root = makeRepo({
    "janedoe-react": { "portfolio.json": manifest("janedoe-react", { type: "prebuilt" }), "preview.png": png() },
  });
  assert.match(run(root, ["--all"]).out, /no `dist\/` folder/);

  const ok = makeRepo({
    "janedoe-react": {
      "portfolio.json": manifest("janedoe-react", { type: "prebuilt" }),
      "preview.png": png(),
      "dist/index.html": '<meta name="viewport" content="x">',
      "source/src/App.jsx": "export default () => null",
      "source/package.json": "{}",
    },
  });
  const r = run(ok, ["--all"]);
  assert.equal(r.code, 0, r.out);
});

test("external requires an https demo_url", () => {
  const root = makeRepo({
    "janedoe-ext": {
      "portfolio.json": manifest("janedoe-ext", { type: "external", demo_url: "http://insecure.example" }),
      "preview.png": png(),
    },
  });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /https/);
});

test("link-only: external with just portfolio.json passes (no tech, no screenshot)", () => {
  const root = makeRepo({
    "janedoe-site": {
      "portfolio.json": JSON.stringify({
        name: "Jane",
        title: "Jane's site",
        slug: "janedoe-site",
        type: "external",
        description: "My site.",
        github: "https://github.com/janedoe",
        demo_url: "https://janedoe.dev",
      }),
    },
  });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /generated title card/);
});

test("non-external still requires tech and screenshot", () => {
  const root = makeRepo({
    "janedoe-x": {
      "portfolio.json": JSON.stringify({
        name: "J", title: "T", slug: "janedoe-x", type: "static", description: "d",
        github: "https://github.com/janedoe",
      }),
      "index.html": "<meta name=viewport>",
    },
  });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /missing required field `tech`/);
  assert.match(r.out, /missing required field `screenshot`/);
});

test("blocked file types and symlinks fail", () => {
  const files = goodStatic("janedoe-bad");
  files["tool.exe"] = "MZ";
  const root = makeRepo({ "janedoe-bad": files });
  fs.symlinkSync("/etc/hosts", path.join(root, "Collections", "janedoe-bad", "hosts"));
  const r = run(root, ["--all"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /\.exe/);
  assert.match(r.out, /Symbolic links/);
});

test("warns on root-absolute asset paths and small screenshots", () => {
  const files = goodStatic("janedoe-warn");
  files["index.html"] = '<meta name="viewport" content="x"><link href="/style.css">';
  files["preview.png"] = png(400, 300);
  const root = makeRepo({ "janedoe-warn": files });
  const r = run(root, ["--all"]);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /root-absolute/);
  assert.match(r.out, /400×300/);
});

test("PR scope: changes outside Collections/<folder>/ are rejected", () => {
  const root = makeRepo({ "janedoe-minimal": goodStatic("janedoe-minimal") });
  const list = path.join(root, "changed.txt");
  fs.writeFileSync(list, "Collections/janedoe-minimal/index.html\nREADME.md\n");
  const r = run(root, ["--changed-files", list, "--author", "janedoe"]);
  assert.equal(r.code, 1);
  assert.match(r.out, /only change files inside your own/);

  const priv = run(root, ["--changed-files", list, "--author", "janedoe", "--privileged"]);
  assert.equal(priv.code, 0, priv.out);
});

test("PR scope: one portfolio per PR", () => {
  const root = makeRepo({ "janedoe-a": goodStatic("janedoe-a"), "janedoe-b": goodStatic("janedoe-b") });
  const list = path.join(root, "changed.txt");
  fs.writeFileSync(list, "Collections/janedoe-a/index.html\nCollections/janedoe-b/index.html\n");
  assert.match(run(root, ["--changed-files", list, "--author", "janedoe"]).out, /one portfolio per pull request/);
});

test("ownership: new folders must be prefixed with the author's username", () => {
  const root = makeRepo({ "cool-site": goodStatic("cool-site") });
  const base = makeRepo({});
  const list = path.join(root, "changed.txt");
  fs.writeFileSync(list, "Collections/cool-site/index.html\n");
  const r = run(root, ["--changed-files", list, "--author", "janedoe", "--base-root", base]);
  assert.equal(r.code, 1);
  assert.match(r.out, /must start with your GitHub username/);
});

test("ownership: only the owner can edit an existing folder", () => {
  const base = makeRepo({ "janedoe-minimal": goodStatic("janedoe-minimal") });
  const root = makeRepo({ "janedoe-minimal": goodStatic("janedoe-minimal") });
  const list = path.join(root, "changed.txt");
  fs.writeFileSync(list, "Collections/janedoe-minimal/index.html\n");

  const intruder = run(root, ["--changed-files", list, "--author", "mallory", "--base-root", base]);
  assert.equal(intruder.code, 1);
  assert.match(intruder.out, /belongs to @janedoe/);

  const owner = run(root, ["--changed-files", list, "--author", "JaneDoe", "--base-root", base]);
  assert.equal(owner.code, 0, owner.out);
});

test("ownership: only the owner can delete a folder", () => {
  const base = makeRepo({ "janedoe-minimal": goodStatic("janedoe-minimal") });
  const root = makeRepo({});
  const list = path.join(root, "changed.txt");
  fs.writeFileSync(list, "Collections/janedoe-minimal/index.html\n");
  const r = run(root, ["--changed-files", list, "--author", "mallory", "--base-root", base]);
  assert.equal(r.code, 1);
  assert.match(r.out, /Only @janedoe or a maintainer can remove/);
});

test("repository must be a GitHub repo URL", () => {
  const bad = makeRepo({ "janedoe-r": goodStatic("janedoe-r", { repository: "https://gitlab.com/janedoe/site" }) });
  assert.match(run(bad, ["--all"]).out, /`repository` must be a GitHub repo URL/);
  const ok = makeRepo({ "janedoe-r": goodStatic("janedoe-r", { repository: "https://github.com/janedoe/portfolio" }) });
  assert.equal(run(ok, ["--all"]).code, 0);
});

test("usernameFromGithub", () => {
  assert.equal(usernameFromGithub("https://github.com/JaneDoe"), "janedoe");
  assert.equal(usernameFromGithub("https://github.com/janedoe/"), "janedoe");
  assert.equal(usernameFromGithub("https://github.com/janedoe/repo"), "");
  assert.equal(usernameFromGithub("https://gitlab.com/janedoe"), "");
});

test("imageSize reads PNG dimensions", () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "img-")), "a.png");
  fs.writeFileSync(f, png(1200, 750));
  assert.deepEqual(imageSize(f), { width: 1200, height: 750 });
});

test("createZip produces a readable archive", () => {
  const text = Buffer.from("hello ".repeat(200));
  const zip = createZip([
    { name: "x/a.txt", data: text },
    { name: "x/b.bin", data: Buffer.from([1, 2, 3]) },
  ]);
  assert.equal(zip.readUInt32LE(0), 0x04034b50);
  assert.equal(zip.readUInt32LE(zip.length - 22), 0x06054b50);
  assert.equal(zip.readUInt16LE(zip.length - 22 + 10), 2);
  // First entry is deflated: inflate it back.
  const nameLen = zip.readUInt16LE(26);
  const compSize = zip.readUInt32LE(18);
  const body = zip.subarray(30 + nameLen, 30 + nameLen + compSize);
  assert.equal(zip.readUInt16LE(8), 8);
  assert.deepEqual(zlib.inflateRawSync(body), text);
});
