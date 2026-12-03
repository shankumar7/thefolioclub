<div align="center">

# 🗂️ The Folio Club

**An open-source gallery of developer portfolios, built by the community.**
Browse them live, download any one as a ZIP, and add your own with a single pull request.

[![CI](https://github.com/shankumar7/thefolioclub/actions/workflows/ci.yml/badge.svg)](https://github.com/shankumar7/thefolioclub/actions/workflows/ci.yml)
[![Deploy](https://github.com/shankumar7/thefolioclub/actions/workflows/deploy-site.yml/badge.svg)](https://github.com/shankumar7/thefolioclub/actions/workflows/deploy-site.yml)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-c97f0a.svg)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-2f3dcb.svg)](LICENSE)

**[🌐 Open the gallery](https://shankumar7.github.io/thefolioclub/)** · **[➕ Add your portfolio](CONTRIBUTING.md)** · **[📦 JSON API](https://shankumar7.github.io/thefolioclub/api/portfolios.json)**

</div>

---

The Folio Club is a curated collection of personal portfolio sites. If you're
staring at a blank page, start from something real: find a portfolio you like,
preview it live at desktop, tablet and phone widths, then download the whole
folder as a ZIP (or `npx degit` it) and make it yours.

If you've built a portfolio you're proud of, add it. Every contributor gets
their own folder, so **your pull request can never conflict with anyone
else's.**

## ✨ Features

| | |
|---|---|
| 🧩 **Conflict-free contributions** | Each portfolio lives in its own `Collections/<username>-<name>/` folder. There's no shared index file to edit: the gallery is generated at build time. |
| 🖥️ **Live previews** | Static and prebuilt portfolios run in a sandboxed iframe with a desktop / tablet / mobile switcher. |
| 📦 **One-click ZIP downloads** | Every portfolio is packaged as a ZIP on each deploy. The detail page also gives a `degit` command and shows the file tree. |
| 🔍 **Search & filter** | Search by name, tech or tag; filter by type and technology; sort; or hit 🎲 *surprise me*. Filters live in the URL, so they're shareable. |
| 🤖 **Automated review** | A bot validates every PR (structure, size, scope, ownership) and posts one sticky comment with the result. |
| 🔗 **Link-only entries** | Don't want to share your code? One `portfolio.json` with your URL gets you a card. The site has a form that opens a pre-filled pull request for you. |
| 📝 **No-git submissions** | Fill in an issue form, with a ZIP or just a link. After a maintainer approves it, a bot (which also screenshots link-only sites) opens the PR for you. |
| 🔐 **Safe by design** | CI never runs `npm install` or any contributor code. Symlinks, executables, `.env` files and `node_modules` are rejected. |
| 🌗 **Designed, not templated** | An editorial "card catalogue" design system ([docs/DESIGN.md](docs/DESIGN.md)) with light and dark themes, restrained motion that respects reduced-motion, and accessible contrast. |

## 🚀 Add your portfolio in 2 minutes

```bash
# 1. Fork this repo on GitHub, then:
git clone https://github.com/<you>/thefolioclub.git
cd thefolioclub

# 2. Scaffold your folder (asks a few questions)
npm run new

# 3. Drop your site into Collections/<you>-<name>/, then check it
npm run screenshot -- Collections/<you>-<name>   # optional: generates preview.png
npm run validate   -- Collections/<you>-<name>

# 4. Commit only your folder and open a pull request
```

### Don't want to share your code? Just add your link.

A portfolio can be **link only**: a folder with a single `portfolio.json`
that points at your live site. No code and no screenshot are needed. You get an
index card in the gallery, and a real screenshot if you add one or submit
through the form. Three ways to do it:

1. **[The form on the website](https://shankumar7.github.io/thefolioclub/submit/#link)**
   builds the file and opens GitHub's editor with it filled in. GitHub forks
   the repo for you, so it takes about a minute.
2. **[The "Add just my portfolio link" issue form](https://github.com/shankumar7/thefolioclub/issues/new?template=add-link.yml)**:
   once a maintainer approves it, a bot screenshots your site and opens the PR.
3. `npm run new` and choose `external`.

Have code but no git? **[Use the ZIP submission form →](https://github.com/shankumar7/thefolioclub/issues/new?template=portfolio-submission.yml)**

Full rules, the `portfolio.json` schema, and the four submission types
(`static`, `source`, `prebuilt`, `external`) are in **[CONTRIBUTING.md](CONTRIBUTING.md)**.

### Built with a framework? Commit the project, CI builds it.

Put your React / Next.js / Vue / Svelte / Astro project in `source/` with its
lockfile and set `"type": "source"`. The gallery's CI installs it (install
scripts off, no secrets), runs your `build` script with `FOLIO_BASE_PATH` set,
hosts the output and screenshots it for your card. Per-framework config:
[CONTRIBUTING.md → Framework portfolios](CONTRIBUTING.md#framework-portfolios-type-source-how-the-build-works).

## 🎨 Presets: 109 starting points

`presets/` is a small design engine: **10 layouts × 10 styles**, filled from raw
sample data for 20 fictional people, plus **framework presets** (React, Vue and
Svelte on Vite) that CI builds from source. Every preset is an ordinary folder
in `Collections/`, so it previews live and downloads as a ZIP like anything
else, and it's clearly labelled as sample content.

```bash
npm run presets               # regenerate all layout × style presets (+ previews)
npm run presets -- --stacks   # regenerate the framework presets
```

Add a layout in `presets/layouts/`, a style in `presets/styles.mjs`, or a
framework template in `presets/stacks/`, then run the generator.

## 🔗 Listed portfolios

1,547 portfolios are **listed** from the public
[developer-portfolios](https://github.com/emmabostian/developer-portfolios)
collection as link-only cards (name and link only; nothing copied from the
sites). Every link was checked live when imported. Anyone listed can claim
their entry or have it removed with the
[claim form](https://github.com/shankumar7/thefolioclub/issues/new?template=claim-listing.yml).
`scripts/import-list.mjs` imports any list in the same `feed.json` shape.

## 🗺️ How it works

```mermaid
flowchart LR
  A[Contributor] -->|PR touching only<br/>Collections/&lt;you&gt;-&lt;name&gt;/| B(Validate portfolio<br/>workflow)
  A2[Issue form + ZIP] -->|maintainer adds<br/>approved-submission| C(Issue → PR<br/>workflow) --> B
  B -->|sticky comment + labels| D{Maintainer review}
  D -->|merge to main| E(Deploy site<br/>workflow)
  E --> F[build-manifest.mjs<br/>previews · live copies · ZIPs · JSON]
  F --> G[Next.js static export]
  G --> H[(GitHub Pages)]
```

1. **A portfolio is a folder.** `Collections/<github-username>-<short-name>/`
   contains the site plus a `portfolio.json` that describes it.
2. **Pull requests are checked automatically.** [`scripts/validate.mjs`](scripts/validate.mjs)
   is a zero-dependency checker that only reads files. It enforces:
   - **scope**: the PR only changes files inside one portfolio folder;
   - **ownership**: new folders start with the author's username, and only
     the owner named in `portfolio.json` can edit or delete a folder;
   - **structure**: valid manifest, a screenshot, an `index.html` / `dist/`,
     no `node_modules`, symlinks, executables or secrets, and size limits.
3. **The site is generated, not edited.** On every merge,
   [`site/scripts/build-manifest.mjs`](site/scripts/build-manifest.mjs)
   scans `Collections/`, copies screenshots and embeddable files, zips every
   folder, and writes the data the Next.js pages render. The result is a
   static site deployed to GitHub Pages.

## 📁 Repository layout

```
thefolioclub/
├── Collections/                  ← every portfolio lives here (the only folder contributors touch)
│   ├── _template/                ← starting point copied by `npm run new`
│   ├── demo-alex-rivera/         ← example: minimal dark developer site
│   ├── demo-ana-souza-data/      ← example: data-science site with SVG charts
│   ├── demo-mei-lin-editorial/   ← example: editorial photography grid
│   ├── demo-priya-nataraj/       ← example: bold color-blocked designer site
│   └── demo-dapo-ige-terminal/   ← example: interactive terminal
├── scripts/                      ← zero-dependency Node tooling
│   ├── validate.mjs              ← the PR checker (also `npm run validate`)
│   ├── new-portfolio.mjs         ← `npm run new` scaffolder
│   ├── screenshot.mjs            ← `npm run screenshot` (a folder, or `--url` for link-only sites)
│   ├── issue-to-portfolio.mjs    ← turns an issue form into a folder
│   ├── lib/                      ← shared rules + a tiny ZIP writer
│   └── test/                     ← `npm test` (node:test, no deps)
├── site/                         ← the gallery website (Next.js 14, Tailwind, static export)
│   ├── app/                      ← pages: home, gallery, portfolio/[slug], contributors, submit
│   ├── components/
│   └── scripts/build-manifest.mjs
└── .github/
    ├── workflows/                ← CI, validation, deploy, issue→PR, community
    ├── ISSUE_TEMPLATE/
    └── PULL_REQUEST_TEMPLATE.md
```

## ⚙️ GitHub Actions

| Workflow | Trigger | What it does |
|---|---|---|
| [`validate-portfolio.yml`](.github/workflows/validate-portfolio.yml) | PR touching `Collections/**` | Runs the validator with scope and ownership checks, posts or updates a sticky comment, and labels the PR (`new-portfolio` / `portfolio-update`, `ready-for-review` / `needs-changes`). |
| [`ci.yml`](.github/workflows/ci.yml) | Every PR and push to `main` | Runs the unit tests, validates all portfolios, lints the site, and does a full site build. |
| [`deploy-site.yml`](.github/workflows/deploy-site.yml) | Push to `main` | Builds the gallery (previews, ZIPs, JSON API) and deploys it to GitHub Pages. |
| [`issue-to-pr.yml`](.github/workflows/issue-to-pr.yml) | Maintainer adds the `approved-submission` label | Builds a folder from either issue form (ZIP or link only). For link-only entries, a separate read-only job screenshots the site first. Then it validates the folder, opens a PR, and replies on the issue. |
| [`community.yml`](.github/workflows/community.yml) | New issue or PR | Welcomes first-time contributors and explains the next step for form submissions. |

Dependabot keeps the site's npm packages and the actions up to date (monthly, grouped).

## 🧑‍💻 Running the site locally

Requires Node 20+ (22 recommended, see `.nvmrc`).

```bash
npm run setup     # installs site dependencies (site/ only — the root has none)
npm run dev       # http://localhost:3000, rebuilds the manifest first
npm run build     # static export to site/out/
npm test          # validator + zip writer tests
npm run validate:all
```

The site reads the generated `site/data/portfolios.json`. Don't edit it, or
anything under `site/public/{collections,previews,downloads,api}`: they're
rebuilt from `Collections/` on every `dev` and `build`.

## 🛠️ Maintainer setup (one time)

1. **Pages**: *Settings → Pages → Build and deployment → Source: **GitHub Actions***.
2. **Bot PRs**: *Settings → Actions → General → Workflow permissions →* tick
   **Allow GitHub Actions to create and approve pull requests** (used by `issue-to-pr.yml`).
3. **Branch protection** on `main` (recommended): require the **CI** checks and
   **Validate portfolio** to pass, and require one review.
4. Using a custom domain or a fork? Update `REPO_OWNER` / `REPO_NAME` in
   [`site/lib/config.ts`](site/lib/config.ts). The Pages base path is detected automatically.

See [`docs/MAINTAINING.md`](docs/MAINTAINING.md) for the review checklist and
how to handle issue-form submissions.

## 🔌 JSON API

Every deploy publishes [`/api/portfolios.json`](https://shankumar7.github.io/thefolioclub/api/portfolios.json)
with each portfolio's metadata, screenshot URL, live URL and ZIP URL. You're
welcome to build on it.

## ❓ FAQ

<details>
<summary><b>Can I submit a React / Vue / Svelte / Next.js portfolio?</b></summary>

Yes. Either run your own build and commit the output to `dist/` (`type: "prebuilt"`,
optionally with your source in `source/`), or link to where it's already hosted
(`type: "external"`). We never run `npm install` or a build on your code. See
[CONTRIBUTING.md](CONTRIBUTING.md#the-three-submission-types).
</details>

<details>
<summary><b>Why does my folder have to start with my username?</b></summary>

So that two people can never pick the same folder name, which is what makes
merge conflicts impossible. It also records who owns the folder: only you (or
a maintainer) can change it later.
</details>

<details>
<summary><b>Can I reuse a portfolio I downloaded?</b></summary>

Check the `license` on its page. Most examples here are MIT. If no license is
declared, ask the author first. Either way, replace the content with your own
and keep a credit to the original author.
</details>

<details>
<summary><b>How do I update or remove my portfolio?</b></summary>

Open a PR that changes or deletes your own folder. The validator checks that
you're the owner.
</details>

## 🤝 Contributing & conduct

Contributions to the site and tooling are welcome too: open an issue first for
anything big. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## 📄 License

The site and tooling are [MIT](LICENSE). Each portfolio in `Collections/`
belongs to its author and is shared under the license in its `portfolio.json`
(see [NOTICE.md](NOTICE.md)).
