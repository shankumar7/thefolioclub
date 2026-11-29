/* eslint-disable @next/next/no-img-element -- remote GitHub avatars in a static export */
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { getContributors, getStats } from "@/lib/portfolios";

export const metadata = {
  title: "Contributors",
  description: "The people behind the portfolios in The Folio Club.",
};

export default function ContributorsPage() {
  const contributors = getContributors();
  const { presets } = getStats();
  return (
    <div className="wrap pb-24 pt-10">
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Contributors" }]} />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <h1 className="font-display text-display font-normal text-ink">Contributors</h1>
        <p className="max-w-sm text-ink-soft lg:pb-2 lg:text-right">
          {contributors.length} {contributors.length === 1 ? "person has" : "people have"} added work so far. Each one is credited here, on their own page, and in every download. The {presets} presets are sample templates, so they aren&apos;t listed.
        </p>
      </div>

      <ul className="mt-14 divide-y divide-line border-y border-line">
        {contributors.map((c) => (
          <li key={c.author || c.name} className="grid gap-4 py-6 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-10">
            <div className="flex items-center gap-3">
              {c.avatarUrl ? (
                <img src={c.avatarUrl} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-full border border-line bg-sunk" />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sunk font-display text-title text-ink">{c.name.charAt(0)}</span>
              )}
              <div className="min-w-0">
                <p className="truncate font-display text-[1.25rem] text-ink">{c.author ? `@${c.author}` : c.name}</p>
                <p className="text-small text-ink-soft">
                  {c.portfolios.length} {c.portfolios.length === 1 ? "portfolio" : "portfolios"}
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap content-center gap-2">
              {c.portfolios.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/portfolio/${p.slug}/`}
                    className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-card px-3 text-small text-ink transition-[border-color,transform] duration-hover ease-out motion-safe:hover:-translate-y-0.5 hover:border-ink/30"
                  >
                    <span className="font-mono text-micro text-ink-soft">No. {p.accession}</span>
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-16 text-center">
        <p className="font-display text-h2 text-ink">Your name belongs on this list.</p>
        <Link href="/submit/" className="btn-primary mt-6 !h-11 !px-5">
          Add your portfolio
        </Link>
      </div>
    </div>
  );
}
