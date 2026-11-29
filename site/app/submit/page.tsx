import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import CodeBlock from "@/components/CodeBlock";
import { COLLECTIONS_DIR, REPO_NAME, REPO_URL, newIssueUrl } from "@/lib/config";

export const metadata = {
  title: "Add your portfolio",
  description: "Two ways to contribute: a pull request, or a no-git issue form.",
};

const schema = `{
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
}`;

const checks = [
  "Your PR only changes files inside one Collections/<folder>/",
  "New folders start with your GitHub username (janedoe-…)",
  "Only the owner can edit or delete an existing folder",
  "portfolio.json is valid, complete, and slug = folder name",
  "Screenshot exists; index.html exists for static / dist/ for prebuilt",
  "No node_modules, symlinks, executables or .env files",
  "Each file < 5 MB, whole folder < 15 MB",
];

export default function SubmitPage() {
  const clone = `git clone ${REPO_URL}.git\ncd ${REPO_NAME}\nnpm run new          # interactive: creates ${COLLECTIONS_DIR}/<you>-<name>/\nnpm run validate     # same checks CI runs\nnpm run dev          # preview it in the gallery at localhost:3000`;
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
      <Breadcrumb trail={[{ label: "thefolioclub", href: "/" }, { label: "submit" }]} />
      <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">Add your portfolio</h1>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
        Two ways in. Both end as a pull request that a bot validates and a maintainer merges. You only ever touch
        your own folder, so your PR can&apos;t conflict with anybody else&apos;s.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-6">
        <div className="folder-tab rounded-lg border border-line bg-card p-6">
          <p className="font-mono text-xs text-amber">path a · recommended</p>
          <h2 className="mt-1 font-display text-lg font-medium text-ink">Pull request</h2>
          <p className="mt-1 text-sm text-ink-soft">For anyone comfortable with git.</p>
          <ol className="mt-5 space-y-3 text-sm text-ink">
            <li>
              <span className="font-mono text-amber">1.</span>{" "}
              <a href={`${REPO_URL}/fork`} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
                Fork the repo
              </a>{" "}
              and clone your fork.
            </li>
            <li>
              <span className="font-mono text-amber">2.</span> Run <code className="chip">npm run new</code> — or copy{" "}
              <code className="chip">{COLLECTIONS_DIR}/_template/</code> to{" "}
              <code className="chip">{COLLECTIONS_DIR}/&lt;username&gt;-&lt;name&gt;/</code>.
            </li>
            <li>
              <span className="font-mono text-amber">3.</span> Add your files, a <code className="chip">preview.png</code>, and
              fill in <code className="chip">portfolio.json</code>.
            </li>
            <li>
              <span className="font-mono text-amber">4.</span> Open a PR. The validator comments within a minute.
            </li>
          </ol>
          <div className="mt-5">
            <CodeBlock label="terminal" copy={clone}>
              {clone}
            </CodeBlock>
          </div>
        </div>

        <div className="folder-tab rounded-lg border border-line bg-card p-6">
          <p className="font-mono text-xs text-amber">path b · no git</p>
          <h2 className="mt-1 font-display text-lg font-medium text-ink">Issue form</h2>
          <p className="mt-1 text-sm text-ink-soft">Fill in a form, attach a ZIP. We do the rest.</p>
          <ol className="mt-5 space-y-3 text-sm text-ink">
            <li><span className="font-mono text-amber">1.</span> Open the <span className="font-mono text-xs">Portfolio submission</span> issue form.</li>
            <li><span className="font-mono text-amber">2.</span> Fill in name, tech, description and links.</li>
            <li><span className="font-mono text-amber">3.</span> Drag your zipped site (and screenshot) into the form.</li>
            <li><span className="font-mono text-amber">4.</span> A maintainer approves it and a bot opens the PR for you.</li>
          </ol>
          <a href={newIssueUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
            Open the issue form ↗
          </a>
        </div>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="font-display text-lg font-medium text-ink">portfolio.json</h2>
          <p className="mt-1.5 max-w-lg text-sm text-ink-soft">
            Every folder has one. <code className="chip">type</code> decides how it&apos;s shown.
          </p>
          <div className="mt-4">
            <CodeBlock label="portfolio.json" copy={schema}>
              {schema}
            </CodeBlock>
          </div>
        </div>
        <div>
          <h2 className="font-display text-lg font-medium text-ink">What the bot checks</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {checks.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="text-amber">✓</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            {[
              { type: "static", body: "Plain HTML/CSS/JS, no build step. Runs live in the gallery. Easiest." },
              { type: "prebuilt", body: "React/Vue/Svelte/etc. Commit your build output to dist/, source optionally to source/." },
              { type: "external", body: "Already hosted? Submit metadata + screenshot and link out via demo_url." },
            ].map((t) => (
              <div key={t.type} className="rounded-lg border border-line bg-card p-3">
                <p className="font-mono text-sm text-amber">{t.type}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 text-sm text-ink-soft">
        Full rules and the reasoning behind them:{" "}
        <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
          CONTRIBUTING.md
        </a>
        . Want to see a finished submission first?{" "}
        <Link href="/gallery/" className="text-signal hover:underline">
          Browse the gallery
        </Link>
        .
      </p>
    </div>
  );
}
