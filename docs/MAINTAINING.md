# Maintainer guide

## Reviewing a portfolio PR

The **Validate portfolio** check has already confirmed structure, scope and
ownership. Your job is the human part:

1. **Open the diff.** Skim the HTML and JS for anything that doesn't belong:
   - analytics or tracking snippets, crypto miners, ad scripts;
   - obfuscated / minified JS in a `static` submission (prebuilt `dist/` is expected to be minified);
   - forms that post to third-party endpoints;
   - links to malware, adult content, or anything against the Code of Conduct.
2. **Check it's real and theirs.** It shouldn't be a copy of someone else's site
   with the name swapped, or a near-empty template.
3. **Preview it.** Download the PR branch and run `npm run dev`, or wait for the
   merge and use the gallery. The CI job **Build site** proves it builds.
4. **Merge** (squash is fine). `deploy-site.yml` publishes it in a few minutes.

Labels added automatically: `portfolio`, `new-portfolio` / `portfolio-update`,
`ready-for-review` / `needs-changes`.

## Handling issue-form submissions

1. A new issue arrives labelled `portfolio-submission` (plus `link-only` for
   the link form).
2. Check the form: is there a ZIP (static/prebuilt) or a `https://` demo URL
   (external)? Is the content appropriate?
3. Add the **`approved-submission`** label. `issue-to-pr.yml` then:
   - for a link (or external) submission, opens the site in headless Chromium
     in a **separate read-only job** and saves `preview.png`;
   - downloads the attachment (GitHub-hosted attachments only, ≤ 25 MB);
   - unpacks it into `Collections/<issue-author>-<short-name>/`, removing
     symlinks, `node_modules` and `.git`;
   - writes `portfolio.json`, runs the validator, and opens a PR (a draft
     if validation failed) that closes the issue on merge.
4. PRs created by the bot don't trigger other workflows (a GitHub rule for
   `GITHUB_TOKEN`), so the validation result is put in the PR body instead.
   To run **CI** on it anyway, close and reopen the PR, or push a commit.

## Overrides

Maintainers (repo `OWNER`, `MEMBER`, `COLLABORATOR`) are exempt from the scope
and ownership checks, so you can fix typos across folders or move a
portfolio. The structural checks still apply.

To remove a portfolio (DMCA, abuse, author request), delete its folder in a
PR. The site drops it on the next deploy.

Link-only PRs opened from the website's form come from the contributor's own
fork and are validated like any other PR. Check that the URL really is their
site.

## Changing the design

The site's tokens, type, motion and icon rules are in [`DESIGN.md`](DESIGN.md).
Change the tokens there and in `site/app/globals.css` together.

## Changing the rules

All limits and allowed values live in [`scripts/lib/portfolio.mjs`](../scripts/lib/portfolio.mjs),
shared by the validator, the scaffolder and the site build. Update
[`CONTRIBUTING.md`](../CONTRIBUTING.md) and add a test in `scripts/test/` when you change one.

## Security model, in one paragraph

Contributor content is treated as untrusted data. `validate-portfolio.yml`
uses `pull_request_target` (so it can comment on forks) but checks the PR
out into `./pr` only to read it. The validator comes from the base branch and
has no dependencies. The site build copies files but never executes them, skips
symlinks, and the gallery embeds portfolios in an iframe **without**
`allow-same-origin`, so their scripts run in an opaque origin.
