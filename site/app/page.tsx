import Link from "next/link";
import Script from "next/script";
import HeroDeck from "@/components/HeroDeck";
import Icon from "@/components/Icon";
import PortfolioCard from "@/components/PortfolioCard";
import { getAllPortfolios, getPeoplePortfolios, getStats, toSummary } from "@/lib/portfolios";
import { BASE_PATH, COLLECTIONS_DIR } from "@/lib/config";

// Page plan (tasteskill): kind software · palette white-link-blue (white card stock and biro
// blue, the index card the club is named for) · type familjen · radius sharp ·
// moment iris-opens on the folder section · close in the footer.

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const WAYS = [
  {
    icon: "code" as const,
    title: "Static site",
    body: "HTML, CSS and JavaScript. It runs live here, and anyone can download it.",
  },
  {
    icon: "folder" as const,
    title: "Framework build",
    body: "Commit your React, Vue or Svelte build output, and the source if you like.",
  },
  {
    icon: "link" as const,
    title: "Link only",
    body: "Keep your code private. One file with your URL earns a card.",
  },
];

export default function HomePage() {
  // The home page features people's work; presets are one filter away in the gallery.
  const portfolios = getPeoplePortfolios();
  const total = getAllPortfolios().length;
  const stats = getStats();
  // Show the real thing: the newest submissions that have a preview image. A framework
  // portfolio joins as soon as CI has built and screenshotted it on deploy.
  const withPreview = portfolios.filter((p) => p.screenshotUrl);
  const latest = withPreview.slice(0, 3);

  return (
    <>
      {/* Hero: the first screen, alone */}
      <section id="home" className="sec hero hero--split" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__grid grid items-start gap-12 lg:grid-cols-12 lg:gap-x-6">
            <div className="hero__text lg:col-span-5">
              <h1 id="hero-h" className="font-display text-display font-normal text-ink">
                Portfolios worth stealing.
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
                <Link href="/submit/#link" className="btn-secondary !h-11 !px-5">
                  <Icon name="link" size={16} />
                  Add just a link
                </Link>
              </div>
              <p className="mt-8 hidden text-small text-ink-soft sm:block">
                {plural(stats.portfolios, "portfolio", "portfolios")} from {plural(stats.contributors, "person", "people")}.{" "}
                Plus {stats.listed} listed sites and {stats.presets} presets to start from.
              </p>
            </div>
            <div className="hero__media lg:col-span-6 lg:col-start-7">
              <HeroDeck portfolios={withPreview.map(toSummary)} />
            </div>
          </div>
        </div>
      </section>

      {/* Latest: one screen */}
      {latest.length > 0 && (
        <section className="sec" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-h1 text-ink">The newest portfolios</h2>
              <Link href="/gallery/" className="group inline-flex h-11 items-center gap-1.5 text-small font-medium text-ink transition-colors duration-hover hover:text-accent">
                All {total} portfolios
                <Icon name="arrow-right" size={16} className="transition-transform duration-hover ease-out motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
              {latest.map((p) => (
                <li key={p.slug}>
                  <PortfolioCard portfolio={toSummary(p)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* How it works: one screen on its own ground, opened by the dealt moment */}
      <section
        className="sec g2m bg-sunk"
        style={{ "--hm": 2 } as React.CSSProperties}
        data-moment="iris-opens"
        data-moment-opts='{"from": "base"}'
      >
        <div className="wrap grid items-start gap-14 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-6">
            <h2 className="font-display text-h1 text-ink">One folder per contributor</h2>
            <p className="mt-5 max-w-prose text-ink-soft">
              Your portfolio lives in a folder named after your GitHub username. Your pull request touches only that
              folder, so it never conflicts with anyone else&apos;s.
            </p>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {WAYS.map((w) => (
                <li key={w.title} className="flex gap-4 py-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-card text-ink">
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

          {/* The repository as it really is, with the reader's folder added. */}
          <div className="lg:col-span-6">
            <figure className="app-frame overflow-hidden rounded-lg bg-terminal shadow-frame" aria-label="The Collections folder with your new folder in it">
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
                <div className="mt-3 border-t border-white/10 pt-3 text-terminal-dim">
                  <div>{"{"}</div>
                  <div>
                    {"  "}&quot;name&quot;: <span className="text-terminal-text">&quot;Your Name&quot;</span>,
                  </div>
                  <div>
                    {"  "}&quot;type&quot;: <span className="text-terminal-text">&quot;external&quot;</span>,
                  </div>
                  <div>
                    {"  "}&quot;demo_url&quot;: <span className="text-terminal-text">&quot;https://your-site.dev&quot;</span>
                  </div>
                  <div>{"}"}</div>
                </div>
              </div>
            </figure>
            <Link href="/submit/" className="group mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-small font-medium text-ink transition-colors duration-hover hover:text-accent">
              How submissions work
              <Icon name="arrow-right" size={16} className="transition-transform duration-hover ease-out motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* The kit's moment loader (MIT, tasteskill). Without it, or under reduced motion, the section simply stands. */}
      <Script id="moments" type="module" src={`${BASE_PATH}/assets/moments/moments.js`} strategy="afterInteractive" />
      {/* The kit's motion layer: the hero's entrance (h1 line by line, then the lead and buttons, the picture settling). */}
      <link rel="stylesheet" href={`${BASE_PATH}/assets/motion/motion.css`} />
      <Script id="motion" type="module" src={`${BASE_PATH}/assets/motion/motion.js`} strategy="afterInteractive" />
    </>
  );
}
