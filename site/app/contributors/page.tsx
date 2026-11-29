/* eslint-disable @next/next/no-img-element -- remote GitHub avatars in a static export */
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { getContributors } from "@/lib/portfolios";

export const metadata = {
  title: "Contributors",
  description: "The people who built the portfolios in the club.",
};

export default function ContributorsPage() {
  const contributors = getContributors();
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
      <Breadcrumb trail={[{ label: "thefolioclub", href: "/" }, { label: "contributors" }]} />
      <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">Contributors</h1>
      <p className="mt-2 max-w-lg text-sm text-ink-soft">
        {contributors.length} {contributors.length === 1 ? "person has" : "people have"} added a portfolio so far.
        Every one of them is credited here, on their portfolio page, and inside the ZIP.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contributors.map((c) => (
          <li key={c.author || c.name} className="rounded-lg border border-line bg-card p-4">
            <div className="flex items-center gap-3">
              {c.avatarUrl ? (
                <img src={c.avatarUrl} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-full border border-line bg-paper" />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper font-display text-ink-soft">
                  {c.name.charAt(0)}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate font-display text-[15px] font-medium text-ink">{c.name}</p>
                {c.author && (
                  <a href={c.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-signal hover:underline">
                    @{c.author}
                  </a>
                )}
              </div>
              <span className="ml-auto font-mono text-xs text-ink-soft">
                {c.portfolios.length} folio{c.portfolios.length === 1 ? "" : "s"}
              </span>
            </div>
            <ul className="mt-3 space-y-1 border-t border-line pt-3">
              {c.portfolios.map((p) => (
                <li key={p.slug} className="flex items-baseline justify-between gap-2 text-sm">
                  <Link href={`/portfolio/${p.slug}/`} className="truncate text-ink hover:text-signal">
                    {p.title}
                  </Link>
                  <span className="shrink-0 font-mono text-[11px] text-ink-soft">#{p.accession}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-lg border border-dashed border-line p-6 text-center">
        <p className="text-sm text-ink-soft">Your name could be next.</p>
        <Link href="/submit/" className="btn-primary mt-3">
          Add your portfolio
        </Link>
      </div>
    </div>
  );
}
