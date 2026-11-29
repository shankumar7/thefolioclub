import Link from "next/link";
import { getAllPortfolios, getStats } from "@/lib/portfolios";
import PortfolioCard from "@/components/PortfolioCard";
import CodeBlock from "@/components/CodeBlock";
import { COLLECTIONS_DIR, REPO_NAME, REPO_URL, SITE_TAGLINE } from "@/lib/config";

export default function HomePage() {
  const portfolios = getAllPortfolios();
  const stats = getStats();
  const preview = portfolios.slice(0, 6);
  const remaining = Math.max(portfolios.length - preview.length, 0);

  const steps = [
    { n: "01", title: "Make your folder", body: `Run npm run new, or copy ${COLLECTIONS_DIR}/_template/ to a folder named after you.` },
    { n: "02", title: "Drop in your site", body: "Plain HTML, a framework's build output, or just a link to where it's hosted." },
    { n: "03", title: "Open a pull request", body: "A bot validates structure, size, ownership and scope — and comments the result." },
    { n: "04", title: "Live after merge", body: "The site rebuilds: live preview, gallery card and a downloadable ZIP." },
  ];

  const features = [
    { k: "zero conflicts", v: "You only ever touch your own folder. The gallery index is generated at build time — there is no shared file to fight over." },
    { k: "live previews", v: "Static and prebuilt portfolios run inside a sandboxed frame, with desktop / tablet / mobile widths." },
    { k: "one-click zip", v: "Every portfolio downloads as a complete ZIP — or clone it straight from the terminal with degit." },
    { k: "safe by design", v: "CI never runs npm install or any contributor code. Validation only reads files." },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-content px-4 pb-16 pt-14 sm:px-6 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="animate-fade-up">
            <p className="font-mono text-sm text-amber">
              {COLLECTIONS_DIR}/ — {stats.portfolios} folios and counting
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Portfolios worth stealing<span className="cursor-blink text-amber">_</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
              {SITE_TAGLINE} No blank page — start from something real.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/gallery/" className="btn-primary !py-2.5">
                Browse the gallery
              </Link>
              <Link href="/submit/" className="btn-secondary !py-2.5">
                Add your portfolio
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-4 gap-4 border-t border-line pt-6">
              {[
                ["folios", stats.portfolios],
                ["people", stats.contributors],
                ["live", stats.live],
                ["techs", stats.technologies],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="field-label">{k}</dt>
                  <dd className="mt-1 font-display text-2xl text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <CodeBlock label={`~/${REPO_NAME}`}>
            <span className="text-terminal-dim">$ tree {COLLECTIONS_DIR}/ -L 1</span>
            {"\n"}
            {COLLECTIONS_DIR}/{"\n"}
            <span className="text-amber">├── </span>
            <span className="text-terminal-dim">_template/</span>
            {"\n"}
            {preview.map((p, i) => {
              const isLast = i === preview.length - 1 && remaining === 0;
              return (
                <span key={p.slug}>
                  <span className="text-amber">{isLast ? "└── " : "├── "}</span>
                  {p.slug}/{"\n"}
                </span>
              );
            })}
            {remaining > 0 && (
              <span>
                <span className="text-amber">└── </span>
                <span className="text-terminal-dim">+{remaining} more</span>
                {"\n"}
              </span>
            )}
            {"\n"}
            <span className="text-terminal-dim">$ npm run new</span>
            {"\n"}
            <span className="text-[#9BD08A]">✔</span> created {COLLECTIONS_DIR}/your-name-portfolio/
            <span className="cursor-blink">▍</span>
          </CodeBlock>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-card/50">
        <div className="mx-auto grid max-w-content gap-8 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.k}>
              <p className="font-mono text-sm text-amber">{f.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent */}
      {preview.length > 0 && (
        <section className="mx-auto max-w-content px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-xl font-medium text-ink">Recently added</h2>
            <Link href="/gallery/" className="font-mono text-sm text-signal hover:underline">
              view all →
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {preview.slice(0, 6).map((p) => (
              <PortfolioCard key={p.slug} portfolio={p} />
            ))}
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-content px-4 py-16 sm:px-6">
          <h2 className="font-display text-xl font-medium text-ink">How a submission goes live</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n}>
                <span className="font-display text-sm text-amber">{step.n}</span>
                <h3 className="mt-2 font-display text-[15px] font-medium text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-card/50">
        <div className="mx-auto max-w-content px-4 py-16 text-center sm:px-6">
          <h2 className="font-display text-xl font-medium text-ink">
            #{String(portfolios.length + 1).padStart(3, "0")} is open.
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
            That&apos;s the next accession number. It could be your folder.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/submit/" className="btn-primary !py-2.5">
              Add your portfolio
            </Link>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5">
              View on GitHub ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
