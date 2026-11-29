import Link from "next/link";
import { BASE_PATH, REPO_URL, newIssueUrl } from "@/lib/config";
import Wordmark from "@/components/Wordmark";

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

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-content gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Wordmark />
          <p className="mt-4 text-small text-ink-soft">
            The site and tooling are MIT licensed. Every portfolio belongs to the person who made it.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="label">{col.title}</h2>
            <ul className="mt-3 space-y-2 text-small">
              {col.links.map((l) =>
                l.raw ? (
                  <li key={l.label}>
                    <a href={l.href} className="text-ink transition-colors duration-hover hover:text-accent">
                      {l.label}
                    </a>
                  </li>
                ) : (
                  <li key={l.label}>
                    <Link href={l.href} className="text-ink transition-colors duration-hover hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
