import Link from "next/link";
import HeroDeck from "@/components/HeroDeck";
import Icon from "@/components/Icon";
import PortfolioCard from "@/components/PortfolioCard";
import { getAllPortfolios, getStats } from "@/lib/portfolios";
import { COLLECTIONS_DIR } from "@/lib/config";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const WAYS = [
  {
    icon: "code" as const,
    title: "Your code",
    body: "Plain HTML, CSS and JavaScript. It runs live in the gallery, and anyone can download it.",
  },
  {
    icon: "folder" as const,
    title: "Your build",
    body: "Built with React, Vue or Svelte? Commit the build output, and your source too if you like.",
  },
  {
    icon: "link" as const,
    title: "Just a link",
    body: "Keep your code private. One file with your URL gets you a card in the gallery.",
  },
];

export default function HomePage() {
  const portfolios = getAllPortfolios();
  const stats = getStats();
  const latest = portfolios.slice(0, 6);
  const nextNo = String(portfolios.length + 1).padStart(3, "0");

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-content items-center gap-12 px-4 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:pb-28">
        <div>
          <h1 className="font-display text-display font-normal text-ink">
            Portfolios worth <em className="font-normal">stealing</em>.
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.125rem] leading-relaxed text-ink-soft">
            An open collection of personal sites built by developers and designers. Try any of them live,
            download the code, and start yours from something real.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/gallery/" className="btn-primary !h-11 !px-5">
              Browse the gallery
              <Icon name="arrow-right" size={16} />
            </Link>
            <Link href="/submit/" className="btn-secondary !h-11 !px-5">
              Add your portfolio
            </Link>
          </div>
          <p className="mt-8 text-small text-ink-soft">
            {plural(stats.portfolios, "portfolio", "portfolios")} from {plural(stats.contributors, "person", "people")}.{" "}
            {stats.live} run live in your browser.
          </p>
        </div>
        <HeroDeck portfolios={portfolios} />
      </section>

      {/* Latest */}
      {latest.length > 0 && (
        <section className="border-t border-line bg-card/40">
          <div className="mx-auto max-w-content px-4 py-20 sm:px-8 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-h1 text-ink">Latest additions</h2>
              <Link href="/gallery/" className="group inline-flex items-center gap-1.5 text-small font-medium text-ink transition-colors duration-hover hover:text-accent">
                All {portfolios.length} portfolios
                <Icon name="arrow-right" size={16} className="transition-transform duration-hover ease-out motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((p) => (
                <li key={p.slug}>
                  <PortfolioCard portfolio={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-content gap-14 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:py-28">
          <div>
            <h2 className="font-display text-h1 text-ink">
              One folder each. <em className="font-normal">Nothing to merge.</em>
            </h2>
            <p className="mt-5 max-w-prose text-ink-soft">
              Your portfolio lives in a folder named after your GitHub username, and your pull request touches only
              that folder. There&apos;s no shared list to edit, so it can&apos;t conflict with anyone else&apos;s. A bot
              checks every submission within a minute, and the site rebuilds itself when it&apos;s merged.
            </p>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {WAYS.map((w) => (
                <li key={w.title} className="flex gap-4 py-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sunk text-ink">
                    <Icon name={w.icon} size={18} />
                  </span>
                  <div>
                    <h3 className="text-title font-medium text-ink">{w.title}</h3>
                    <p className="mt-1 text-small text-ink-soft">{w.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* The repo, as it really is, with the reader's folder added. */}
          <figure className="self-center overflow-hidden rounded-lg bg-terminal shadow-frame" aria-label="The Collections folder with your new folder in it">
            <div className="flex h-10 items-center border-b border-white/10 px-4 font-mono text-micro text-terminal-dim">
              thefolioclub / {COLLECTIONS_DIR}
            </div>
            <div className="px-5 py-4 font-mono text-[13px] leading-[1.9] text-terminal-text">
              <div className="text-terminal-dim">{COLLECTIONS_DIR}/</div>
              <div className="text-terminal-dim">├── _template/</div>
              {portfolios.slice(0, 5).map((p) => (
                <div key={p.slug}>
                  <span className="text-terminal-dim">├── </span>
                  {p.slug}/
                </div>
              ))}
              {portfolios.length > 5 && <div className="text-terminal-dim">├── … {portfolios.length - 5} more</div>}
              <div>
                <span className="text-terminal-dim">└── </span>
                <span className="rounded-sm bg-[#1A4BE0]/40 px-1 text-[#B9C9FF]">your-username-portfolio/</span>
              </div>
              <div className="text-terminal-dim">
                {"    "}└── portfolio.json <span className="text-[#B9C9FF]">← all a link needs</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-line bg-card/40">
        <div className="mx-auto max-w-content px-4 py-20 text-center sm:px-8 lg:py-24">
          <h2 className="font-display text-h1 text-ink">
            No. {nextNo} <em className="font-normal">is open.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-ink-soft">
            Add your code, your build, or just your link. It takes about two minutes, and the bot will help.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/submit/" className="btn-primary !h-11 !px-5">
              Add your portfolio
            </Link>
            <Link href="/submit/#link" className="btn-secondary !h-11 !px-5">
              <Icon name="link" size={16} />
              Add just a link
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
