# Contributing a portfolio

Thanks for adding your work to The Folio Club! There are two ways in:

| Path | Best for | Time |
|---|---|---|
| **Just a link** | You don't want to share your code | ~1 min |
| **A. Pull request** | Sharing your code, comfortable with git | ~5 min |
| **B. Issue form** | Sharing your code without git | ~3 min + maintainer review |

## Just a link (no code needed)

Your portfolio can live anywhere (Vercel, Netlify, your own domain). You only
add **one file**, `Collections/<username>-site/portfolio.json`:

```json
{
  "name": "Jane Doe",
  "title": "Product designer in Lisbon",
  "slug": "janedoe-site",
  "type": "external",
  "category": "designer",
  "description": "I design calm interfaces for developer tools.",
  "github": "https://github.com/janedoe",
  "demo_url": "https://janedoe.dev"
}
```

`tech`, `tags` and `screenshot` are optional for link-only entries. Without a
screenshot, the gallery shows a generated index card with your domain.

- **Easiest:** the [form on the website](https://shankumar7.github.io/thefolioclub/submit/#link)
  writes this file and opens GitHub's editor with it filled in. Press
  *Commit changes* and then *Create pull request*. GitHub forks the repo for you.
- **Or** use the [link issue form](https://github.com/shankumar7/thefolioclub/issues/new?template=add-link.yml).
  After approval, a bot screenshots your site and opens the PR.
- **Or** run `npm run new` and choose `external`. To add a screenshot:
  `npm run screenshot -- --url https://janedoe.dev --out Collections/janedoe-site/preview.png`.

Both end as a pull request that a bot validates and a maintainer merges.
After the merge your portfolio goes live in the gallery with a preview and a
downloadable ZIP within a few minutes.

---

## The one rule that makes this work

> **Your pull request only touches your own folder:
> `Collections/<your-github-username>-<short-name>/`.**

There is no shared registry, list or JSON file to edit. The gallery is built
from the folders themselves, so two contributors can never conflict, even if
a hundred PRs are open at once. The bot enforces this:

- A portfolio PR may change files in **one** folder under `Collections/`, and
  nothing else (no README edits, no site changes; send those as a separate PR).
- A **new** folder must start with **your GitHub username** (`janedoe-…`).
- An **existing** folder can only be changed or deleted by its **owner**, the
  user in its `portfolio.json` → `github` field (or by a maintainer).

---

## The four submission types

| `type` | What you commit | How it's shown |
|---|---|---|
| **`static`** *(easiest)* | Plain HTML/CSS/JS with `index.html` at the folder root. No `package.json`. | Runs live in the gallery (sandboxed iframe). |
| **`source`** *(any framework)* | Your React / Next.js / Vue / Svelte / Astro project in `source/`, with its lockfile. **CI builds it for you.** | Runs live from the build CI makes on every deploy. The ZIP holds your source. |
| **`prebuilt`** | Your own build output in `dist/` (with `dist/index.html`), source optional in `source/`. | Runs live from `dist/`. |
| **`external`** | Just `portfolio.json`: a link only. | A card that links to your `demo_url`. |

Not sure? Plain HTML → `static`. A framework project → `source`. Already
hosted and don't want to share code → `external`.

---

## Framework portfolios (`type: "source"`): how the build works

You commit your project; the gallery builds it. No `dist/` to commit, no
deploy to set up.

```
Collections/janedoe-portfolio/
├── portfolio.json        ← "type": "source", "build": { "script": "build", "output": "dist" }
├── preview.png           ← optional: CI screenshots the built site if you leave it out
└── source/               ← your project, exactly as in your own repo
    ├── package.json      ← must have the script named in build.script
    ├── package-lock.json ← or pnpm-lock.yaml / yarn.lock (exactly one)
    ├── vite.config.ts    ← (or next.config.ts, astro.config.mjs …)
    └── src/ …
```

**What CI does** (`scripts/build-sources.mjs`, in its own GitHub Actions job):

1. Copies `source/` to a throwaway folder (never `node_modules`, `.git` or symlinks).
2. Installs **exactly your lockfile** with the package manager it belongs to,
   with install scripts turned off (`npm ci --ignore-scripts`).
3. Runs **one** script: `npm run <build.script>` (default `build`), with a
   10-minute limit, `CI=true`, no tokens or secrets in the environment, and
   **`FOLIO_BASE_PATH`** set to the sub-path your site is served from, such as
   `/thefolioclub/collections/janedoe-portfolio`.
4. Keeps only `build.output` (default `dist`), which must contain `index.html`.
5. Screenshots it for your card if you didn't commit a `preview.png`.

On a pull request, the **CI → Build changed framework portfolios** check runs
the same build and fails if yours doesn't build, so you'll know before it's
merged. On deploy, a portfolio that fails to build is skipped (its card shows
the source) instead of stopping everyone else's.

### Config for your framework

The gallery serves your site from a sub-folder, so tell your framework where
it lives. Root-absolute paths to files in your output (`/images/me.png`) are
also rewritten for you, but a base setting is more reliable.

**Next.js** (static export; `output: "out"`):

```ts
// next.config.ts
const nextConfig = {
  output: "export",
  basePath: process.env.FOLIO_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
```

**Vite** — React, Vue, Svelte, Solid, Preact (`output: "dist"`):

```ts
// vite.config.ts
export default defineConfig({
  base: process.env.FOLIO_BASE_PATH ? `${process.env.FOLIO_BASE_PATH}/` : "/",
  plugins: [/* react(), vue(), svelte() … */],
});
```

**Astro** (`output: "dist"`):

```js
// astro.config.mjs
export default defineConfig({ base: process.env.FOLIO_BASE_PATH || "/" });
```

**SvelteKit** (with `@sveltejs/adapter-static`; `output: "build"`):

```js
// svelte.config.js
kit: { adapter: adapter(), paths: { base: process.env.FOLIO_BASE_PATH || "" } }
```

**Create React App** (`output: "build"`): nothing to add. CI sets `PUBLIC_URL`.

**Gatsby** (`output: "public"`): `pathPrefix: process.env.FOLIO_BASE_PATH`, and
`"build": "gatsby build --prefix-paths"` in package.json.

Things that won't work in a static gallery: server routes, API endpoints,
server-side rendering at request time, and builds that need secret keys. Client
apps, static generation and calls to public APIs are all fine.

---

## Path A: pull request

```bash
# 1. Fork https://github.com/shankumar7/thefolioclub, then clone your fork
git clone https://github.com/<you>/thefolioclub.git
cd thefolioclub
git checkout -b add-<you>-<name>

# 2. Create your folder (interactive; asks for username, name, type…)
npm run new
#    or by hand:  cp -r Collections/_template Collections/<you>-<name>

# 3. Put your site in the folder, edit portfolio.json, add preview.png

# 4. Check it the same way CI will
npm run validate -- Collections/<you>-<name>

# 5. (optional) See it inside the gallery
npm run setup && npm run dev     # → http://localhost:3000/portfolio/<you>-<name>/

# 6. Commit only your folder and open a PR
git add Collections/<you>-<name>
git commit -m "Add <you>-<name>"
git push -u origin add-<you>-<name>
```

Within a minute the **Validate portfolio** bot comments on your PR. If
something fails, push a fix to the **same branch** and the comment updates
itself. There's no need to open a new PR.

### Screenshot

Add a `preview.png` (or `.jpg` / `.webp` / `.svg`), ideally **1200×750**.
If you have [Playwright](https://playwright.dev) installed, this generates it:

```bash
npm run screenshot -- Collections/<you>-<name>
```

## Path B: issue form (no git)

1. Open the **[Portfolio submission form](https://github.com/shankumar7/thefolioclub/issues/new?template=portfolio-submission.yml)**.
2. Fill in your details, **drag in a `.zip`** of your site (skip for external), and drag in a screenshot.
3. A maintainer reviews the form and adds the `approved-submission` label.
4. A bot unpacks your ZIP into `Collections/<your-username>-<short-name>/`,
   validates it, opens the PR (crediting you as co-author), and replies on your issue.

---

## `portfolio.json` reference

```json
{
  "name": "Jane Doe",
  "title": "Minimalist developer portfolio",
  "slug": "janedoe-minimal",
  "type": "static",
  "category": "developer",
  "description": "A clean one-page portfolio with a dark mode toggle.",
  "tech": ["HTML", "CSS", "JavaScript"],
  "tags": ["minimalist", "dark-mode"],
  "github": "https://github.com/janedoe",
  "demo_url": "",
  "screenshot": "preview.png",
  "license": "MIT"
}
```

| Field | Required | Rules |
|---|---|---|
| `name` | ✅ | Your display name. |
| `title` | ✅ | Card headline, ≤ 80 characters. |
| `slug` | ✅ | Must **exactly** equal the folder name. Lowercase, hyphen-separated, ≤ 60 chars. |
| `type` | ✅ | `static`, `source`, `prebuilt` or `external`. |
| `description` | ✅ | 1–2 sentences, ≤ 200 characters. |
| `tech` | ✅ (optional for `external`) | Array of strings, e.g. `["React", "Tailwind"]`. |
| `github` | ✅ | Your profile URL `https://github.com/<username>`. **This decides who owns the folder.** |
| `screenshot` | ✅ (optional for `external`) | Image file in your folder (`.png .jpg .jpeg .webp .svg .gif`). |
| `demo_url` | for `external` | `https://` URL of your live site. Optional otherwise. |
| `category` | – | `developer`, `designer`, `student`, `creative`, `data` or `other`. |
| `tags` | – | Up to 8 lowercase style tags for filtering (`dark-mode`, `minimalist`, …). |
| `build` | `source` only | `{ "script": "build", "output": "dist" }`: the package.json script CI runs and the folder it writes. Defaults shown. |
| `repository` | – | Your own GitHub repo for this portfolio, if it has one. Shown as "Original repo". |
| `license` | – | SPDX id like `MIT`. Tells people whether they may reuse your code. Leave out for "ask me first". |

---

## Everything the bot checks

**Errors** (must fix):

- PR changes files outside your folder, or more than one portfolio folder
- New folder doesn't start with your username / you're not the owner of an existing folder
- Folder name isn't lowercase-hyphenated, or `slug` ≠ folder name
- `portfolio.json` missing, invalid JSON, or missing/invalid required fields
- Screenshot missing (code entries only)
- `external` without an `https://` `demo_url`
- `static` without `index.html` at the root, or with a `package.json`
- `prebuilt` without `dist/index.html`, or with `dist/package.json`
- `node_modules/` anywhere, symlinks, `.env` files, executables and keys (`.exe .dll .bat .ps1 .jar .pem .key` …)
- Any single file > 5 MB, or the folder > 15 MB
- A leftover `NEEDS_FILES.md`

**Warnings** (fine to merge, but worth fixing):

- Root-absolute asset paths like `src="/app.js"` (break under the gallery's sub-path)
- No `<meta name="viewport">` (looks broken on phones)
- Screenshot smaller than 800×450
- Uppercase tags

The bot does **not** judge design, code quality or originality. That's the
human review.

---

## Quality bar for review

Maintainers merge portfolios that:

- are your own work (or used with permission), and the person in it is you;
- are reasonably complete, so there's no lorem ipsum in the main sections;
- don't include tracking/analytics you don't own, crypto miners, ads, or anything harmful;
- don't load huge assets (compress images; prefer `.webp`).

## Updating or removing your portfolio

Open a PR that changes or deletes your folder. Ownership is checked against
`github` in the **current** `portfolio.json` on `main`.

## Contributing to the site or tooling

Very welcome! Open an issue first for anything sizeable. Keep those PRs
separate from portfolio PRs. Before pushing:

```bash
npm test && npm run validate:all
npm --prefix site run lint && npm run build
```

By contributing you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
