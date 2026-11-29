import Breadcrumb from "@/components/Breadcrumb";
import CodeBlock from "@/components/CodeBlock";
import Icon from "@/components/Icon";
import LinkForm from "@/components/LinkForm";
import { COLLECTIONS_DIR, REPO_NAME, REPO_URL, newIssueUrl } from "@/lib/config";

export const metadata = {
  title: "Add your portfolio",
  description: "Add your portfolio to The Folio Club: just a link, your code, or a ZIP through a form.",
};

const linkIssueUrl = `${REPO_URL}/issues/new?template=add-link.yml`;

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

const CHECKS = [
  "The pull request changes only one folder in Collections/",
  "A new folder starts with your GitHub username",
  "Only the owner can edit or delete a folder",
  "portfolio.json is valid, and its slug matches the folder name",
  "Code entries include a screenshot and an index.html (or dist/)",
  "No node_modules, symlinks, executables or .env files",
  "Each file is under 5 MB; the folder is under 15 MB",
];

const TYPES = [
  { type: "external", label: "Just a link", body: "Only portfolio.json with your demo_url. A screenshot is optional." },
  { type: "static", label: "Your code", body: "HTML, CSS and JavaScript with no build step. Runs live in the gallery." },
  { type: "source", label: "Your framework project", body: "React, Next, Vue, Svelte or Astro in source/. CI installs and builds it for you." },
  { type: "prebuilt", label: "Your build", body: "Your own build output in dist/, plus your source in source/ if you like." },
];

function SectionHead({ id, title, children }: { id: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="font-display text-h1 text-ink">{title}</h2>
      <p className="mt-4 max-w-prose text-ink-soft">{children}</p>
    </div>
  );
}

export default function SubmitPage() {
  const terminal = `git clone ${REPO_URL}.git\ncd ${REPO_NAME}\nnpm run new        # creates ${COLLECTIONS_DIR}/<you>-<name>/\nnpm run validate   # the same checks the bot runs\nnpm run dev        # preview it at localhost:3000`;

  return (
    <div className="wrap pb-24 pt-10">
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Submit" }]} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <h1 className="font-display text-display font-normal text-ink">
          Add your portfolio
        </h1>
        <nav aria-label="On this page" className="flex flex-wrap gap-2 lg:pb-3">
          <a href="#link" className="btn-secondary btn-sm">Just a link</a>
          <a href="#code" className="btn-secondary btn-sm">Your code</a>
          <a href="#form" className="btn-secondary btn-sm">No git</a>
        </nav>
      </div>
      <p className="mt-6 max-w-prose text-[1.125rem] leading-relaxed text-ink-soft">
        Each entry is one folder named after you, so your pull request never conflicts with anyone else&apos;s. Share
        your whole code base, or just the address of your site.
      </p>

      {/* 1. Link only */}
      <section className="mt-20 border-t border-line pt-14">
        <SectionHead id="link" title={<>Just a link <span className="text-ink-soft">· 1 minute</span></>}>
          You don&apos;t have to share your code. Fill this in and GitHub opens a one-file pull request for you, with no
          cloning and no setup. You get an index card in the gallery that links to your site.
        </SectionHead>
        <div className="mt-10">
          <LinkForm />
        </div>
        <p className="mt-8 max-w-prose text-small text-ink-soft">
          Rather not use GitHub&apos;s editor?{" "}
          <a href={linkIssueUrl} target="_blank" rel="noopener noreferrer" className="text-link text-ink">
            Send the link through an issue form
          </a>
          . Once a maintainer approves it, a bot takes a screenshot of your site and opens the pull request.
        </p>
      </section>

      {/* 2. Code via PR */}
      <section className="mt-20 border-t border-line pt-14">
        <SectionHead id="code" title={<>Your code <span className="text-ink-soft">· 5 minutes</span></>}>
          Share the source so people can try it live and download it. Fork the repo, add your folder, and open a pull
          request. A bot comments within a minute with anything to fix.
        </SectionHead>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <ol className="space-y-5">
            {[
              <>
                <a href={`${REPO_URL}/fork`} target="_blank" rel="noopener noreferrer" className="text-link text-ink">Fork the repository</a>{" "}
                and clone your fork.
              </>,
              <>
                Run <code className="chip">npm run new</code>, or copy <code className="chip">{COLLECTIONS_DIR}/_template/</code> to{" "}
                <code className="chip">{COLLECTIONS_DIR}/&lt;username&gt;-&lt;name&gt;/</code>.
              </>,
              <>Put your site in the folder, add a 1200×750 <code className="chip">preview.png</code>, and fill in <code className="chip">portfolio.json</code>.</>,
              <>Commit only your folder and open a pull request.</>,
            ].map((step, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] gap-3 text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line font-mono text-micro text-ink-soft">{i + 1}</span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <CodeBlock label="Terminal" copy={terminal}>
            {terminal}
          </CodeBlock>
        </div>
      </section>

      {/* 3. Issue form with ZIP */}
      <section className="mt-20 border-t border-line pt-14">
        <SectionHead id="form" title={<>Code, but no git</>}>
          Fill in a form and attach a ZIP of your site. A maintainer approves it, and a bot builds your folder and opens
          the pull request in your name.
        </SectionHead>
        <a href={newIssueUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 !h-11 !px-5">
          Open the submission form
          <Icon name="arrow-up-right" size={16} />
        </a>
      </section>

      {/* Reference */}
      <section className="mt-20 border-t border-line pt-14">
        <SectionHead id="reference" title="The rules">
          Every folder has a <code className="chip">portfolio.json</code>, and its <code className="chip">type</code> decides how
          the folder is shown. The bot checks the rest.
        </SectionHead>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <CodeBlock label="portfolio.json" copy={schema}>
            {schema}
          </CodeBlock>
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {TYPES.map((t) => (
                <div key={t.type} className="grid grid-cols-[6.5rem_1fr] gap-3 py-4">
                  <dt className="font-mono text-micro text-ink">&quot;{t.type}&quot;</dt>
                  <dd>
                    <span className="text-small font-medium text-ink">{t.label}.</span>{" "}
                    <span className="text-small text-ink-soft">{t.body}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-title font-medium text-ink">What the bot checks</h3>
            <ul className="mt-4 space-y-2.5">
              {CHECKS.map((c) => (
                <li key={c} className="flex gap-2.5 text-small text-ink-soft">
                  <Icon name="check" size={16} className="mt-0.5 text-accent" />
                  {c}
                </li>
              ))}
            </ul>
            <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer" className="text-link mt-8 inline-flex items-center gap-1 text-small text-ink">
              Read the full contributing guide
              <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
