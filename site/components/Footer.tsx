import Link from "next/link";
import Icon from "@/components/Icon";
import LinkPoster from "@/components/LinkPoster";
import Wordmark from "@/components/Wordmark";
import { getAllPortfolios } from "@/lib/portfolios";
import { BASE_PATH, REPO_URL, newIssueUrl } from "@/lib/config";

const columns = [
  {
    title: "Browse",
    links: [
      { label: "Gallery", href: "/gallery/" },
      { label: "Contributors", href: "/contributors/" },
      { label: "JSON API", href: `${BASE_PATH}/api/portfolios.json`, raw: true },
    ],
  },
  {
    title: "Contribute",
    links: [
      { label: "Add your portfolio", href: "/submit/" },
      { label: "Add just a link", href: "/submit/#link" },
      { label: "Issue form", href: newIssueUrl, raw: true },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "Source on GitHub", href: REPO_URL, raw: true },
      { label: "Contributing guide", href: `${REPO_URL}/blob/main/CONTRIBUTING.md`, raw: true },
    ],
  },
];

const linkClass = "inline-flex min-h-[44px] items-center text-ink transition-colors duration-hover hover:text-accent";

/** The close and the footer in one: the next open number, its blank card, then the links. */
export default function Footer() {
  const nextNo = String(getAllPortfolios().length + 1).padStart(3, "0");

  return (
    <footer className="closing">
      <div className="wrap grid h-full content-between gap-16 py-20">
        {/* Row 1: the close */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-6">
            <h2 className="font-display text-h1 text-ink">
              No. {nextNo} <span className="text-ink-soft">is open.</span>
            </h2>
            <p className="mt-4 max-w-md text-ink-soft">
              Add your code, your build, or just your link. It takes about two minutes, and the bot will help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/submit/" className="btn-primary !h-11 !px-5">
                Add your portfolio
              </Link>
              <Link href="/gallery/" className="btn-secondary !h-11 !px-5">
                Browse the gallery
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
          <Link
            href="/submit/"
            className="group hidden overflow-hidden rounded-lg border border-line shadow-frame transition-[border-color,transform] duration-hover ease-out hover:border-ink/25 motion-safe:hover:-translate-y-0.5 sm:block lg:col-span-6"
            aria-label={`Claim number ${nextNo}: add your portfolio`}
          >
            <div className="aspect-[16/10]">
              <LinkPoster host="your-site.dev" name="Your name" accession={nextNo} />
            </div>
          </Link>
        </div>

        {/* Row 2: the links and the legal line */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-8 lg:grid-cols-12">
          <div className="col-span-3 lg:col-span-6">
            <Wordmark />
            <p className="mt-3 max-w-xs text-small text-ink-soft">
              The site and tooling are MIT licensed. Every portfolio belongs to the person who made it.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="label">{col.title}</p>
              <ul className="mt-1 text-small">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.raw ? (
                      <a href={l.href} className={linkClass}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
