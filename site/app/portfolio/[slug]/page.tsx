/* eslint-disable @next/next/no-img-element -- static export; remote avatars */
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import CodeBlock from "@/components/CodeBlock";
import FileTree from "@/components/FileTree";
import Icon from "@/components/Icon";
import PortfolioCard from "@/components/PortfolioCard";
import PortfolioVisual from "@/components/PortfolioVisual";
import PreviewFrame from "@/components/PreviewFrame";
import { getAllPortfolios, getNeighbours, getPortfolioBySlug, getPresetSiblings, getRelated, toSummary } from "@/lib/portfolios";
import { REPO_URL, asset, degitCommand, sourceUrl } from "@/lib/config";
import { formatBytes, formatDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPortfolios().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getPortfolioBySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.title} by ${p.name}`,
    description: p.description,
    openGraph: {
      title: `${p.title} by ${p.name}`,
      description: p.description,
      images: p.screenshotUrl ? [asset(p.screenshotUrl)] : undefined,
    },
  };
}

const KIND: Record<string, string> = {
  static: "Live: static HTML",
  prebuilt: "Live: framework build",
  source: "Live: built from source by CI",
  external: "Link only",
};

/** Jump between a preset's siblings: same layout in other styles, same style in other layouts. */
function PresetSwitcher({ current, sameLayout, sameStyle }: { current: string; sameLayout: { slug: string; title: string }[]; sameStyle: { slug: string; title: string }[] }) {
  const rows = [
    { label: "Same layout, other styles", items: sameLayout.map((o) => ({ slug: o.slug, text: o.title.split(" in ")[1] || o.title })) },
    { label: "Same style, other layouts", items: sameStyle.map((o) => ({ slug: o.slug, text: o.title.split(" in ")[0] || o.title })) },
  ];
  return (
    <div className="mt-6 grid gap-4">
      {rows.map((r) => (
        <nav key={r.label} aria-label={r.label}>
          <p className="label">{r.label}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {r.items.map((it) => (
              <li key={it.slug}>
                <Link
                  href={`/portfolio/${it.slug}/`}
                  aria-current={it.slug === current ? "page" : undefined}
                  className={`inline-flex min-h-[36px] items-center rounded-md border px-3 text-small transition-[background-color,border-color,color] duration-hover ease-out ${
                    it.slug === current ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {it.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
      <dt className="text-small text-ink-soft">{label}</dt>
      <dd className="min-w-0 text-small text-ink">{children}</dd>
    </div>
  );
}

export default function PortfolioPage({ params }: { params: { slug: string } }) {
  const p = getPortfolioBySlug(params.slug);
  if (!p) notFound();
  const { prev, next } = getNeighbours(p.slug);
  const related = getRelated(p);
  const linkOnly = p.type === "external";

  return (
    <div className="wrap pb-24 pt-10">
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery/" }, { label: p.slug, mono: true }]} />

      {/* Header */}
      <header className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="min-w-0">
          <h1 className="font-display text-h1 font-normal text-ink">{p.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-ink-soft">
            {p.listed ? (
              <>
                <span className="font-medium text-ink">{p.name}</span>
                <span>
                  Listed from{" "}
                  <a href={p.listed.source} target="_blank" rel="noopener noreferrer" className="text-link">
                    {p.listed.from}
                  </a>
                  .{" "}
                  <a href={`${REPO_URL}/issues/new?template=claim-listing.yml&title=${encodeURIComponent(`[Listing] ${p.slug}`)}`} target="_blank" rel="noopener noreferrer" className="text-link">
                    Is this yours? Claim or remove it
                  </a>
                </span>
              </>
            ) : p.preset ? (
              <>
                <span className="font-medium text-accent">Preset</span>
                <span>Sample content for a fictional {p.category === "student" ? "student" : "professional"}, {p.name}. Swap in your own.</span>
              </>
            ) : (
              <>
                {p.avatarUrl && <img src={p.avatarUrl} alt="" width={24} height={24} className="h-6 w-6 rounded-full border border-line bg-sunk" />}
                <span className="font-medium text-ink">{p.name}</span>
                {p.author && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-link">
                    @{p.author}
                  </a>
                )}
              </>
            )}
            <span aria-hidden="true" className="text-ink-faint">·</span>
            <span>{KIND[p.type]}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {p.zipUrl && (
            <a href={asset(p.zipUrl)} download={`${p.slug}.zip`} className="btn-primary !h-11 !px-5">
              <Icon name="download" size={16} />
              Download ZIP
              <span className="font-mono text-micro opacity-70">{formatBytes(p.zipBytes)}</span>
            </a>
          )}
          {p.demoUrl && (
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className={`${p.zipUrl ? "btn-secondary" : "btn-primary"} !h-11 !px-5`}>
              Visit {p.host || "site"}
              <Icon name="arrow-up-right" size={16} />
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        {/* Main column */}
        <div className="min-w-0">
          {p.embeddable && p.embedUrl ? (
            <PreviewFrame src={asset(p.embedUrl)} title={`Live preview of ${p.title}`} />
          ) : (
            <a
              href={p.demoUrl || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-lg border border-line bg-card shadow-frame"
              aria-label={`Visit ${p.host || p.title} (opens in a new tab)`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <PortfolioVisual portfolio={p} size="large" eager zoomOnHover />
              </div>
            </a>
          )}

          {p.preset && <PresetSwitcher current={p.slug} {...getPresetSiblings(p)} />}

          {p.type === "source" && !p.embeddable && (
            <p className="mt-3 max-w-prose text-small text-ink-soft">
              This portfolio is built from its source on every deploy. The live preview appears once the next build
              succeeds; until then you can download the code or open the original repo.
            </p>
          )}

          <p className="mt-10 max-w-prose font-display text-[1.375rem] leading-snug text-ink">{p.description}</p>

          {linkOnly ? (
            <div className="mt-10 rounded-lg border border-line bg-card p-6">
              <h2 className="text-title font-medium text-ink">A link-only entry</h2>
              <p className="mt-2 max-w-prose text-small text-ink-soft">
                {p.name} shared the live site, not its code, so there&apos;s nothing to download. You can visit it, see how
                it&apos;s built, and ask them about it on GitHub.
              </p>
              {p.demoUrl && (
                <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-5">
                  Visit {p.host || "site"}
                  <Icon name="arrow-up-right" size={16} />
                </a>
              )}
            </div>
          ) : (
            <>
              <h2 className="mt-14 font-display text-h2 text-ink">Start from this one</h2>
              <p className="mt-3 max-w-prose text-ink-soft">
                Download the ZIP, or copy only this folder into a new directory, without the git history:
              </p>
              <div className="mt-5">
                <CodeBlock label="Terminal" copy={degitCommand(p.slug)}>
                  <span className="text-terminal-dim">$ </span>
                  {degitCommand(p.slug)}
                </CodeBlock>
              </div>
              <p className="mt-4 max-w-prose text-small text-ink-soft">
                {p.license ? (
                  <>
                    {p.name} shared it under the <span className="font-mono text-micro text-ink">{p.license}</span> license.{" "}
                  </>
                ) : (
                  <>No license is declared. Ask {p.name} before you reuse it publicly. </>
                )}
                Replace the content with your own, and keep a credit.
              </p>

              <h2 className="mt-14 font-display text-h2 text-ink">What&apos;s in the folder</h2>
              <div className="mt-5">
                <FileTree slug={p.slug} files={p.files} total={p.fileCount} />
              </div>
            </>
          )}
        </div>

        {/* Facts */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <dl className="divide-y divide-line border-y border-line">
            <Row label="Number">
              <span className="font-mono">No. {p.accession}</span>
            </Row>
            <Row label="Category">
              <Link href={`/gallery/?q=${encodeURIComponent(p.category)}`} className="text-link capitalize">
                {p.category}
              </Link>
            </Row>
            {p.tech.length > 0 && (
              <Row label="Built with">
                <span className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <Link key={t} href={`/gallery/?tech=${encodeURIComponent(t)}`} className="chip transition-colors duration-hover hover:text-ink">
                      {t}
                    </Link>
                  ))}
                </span>
              </Row>
            )}
            {p.tags.length > 0 && (
              <Row label="Tags">
                <span className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Link key={t} href={`/gallery/?tag=${encodeURIComponent(t)}`} className="chip transition-colors duration-hover hover:text-ink">
                      {t}
                    </Link>
                  ))}
                </span>
              </Row>
            )}
            {p.hasCode && (
              <Row label="Size">
                <span className="font-mono text-micro">
                  {p.fileCount} files, {formatBytes(p.totalBytes)}
                </span>
              </Row>
            )}
            {p.hasCode && <Row label="License">{p.license || "Not declared"}</Row>}
            <Row label="Added">
              <span className="font-mono text-micro">{formatDate(p.addedAt)}</span>
            </Row>
            {p.repository && (
              <Row label="Original repo">
                <a href={p.repository} target="_blank" rel="noopener noreferrer" className="text-link break-all font-mono text-micro">
                  {p.repository.replace("https://github.com/", "")}
                </a>
              </Row>
            )}
            <Row label="Source">
              <a href={sourceUrl(p.sourcePath)} target="_blank" rel="noopener noreferrer" className="text-link break-all font-mono text-micro">
                {p.sourcePath}/
              </a>
            </Row>
          </dl>
        </aside>
      </div>

      {/* Prev / next */}
      {(prev || next) && (
        <nav className="mt-20 grid gap-4 sm:grid-cols-2" aria-label="Neighbouring portfolios">
          {prev ? (
            <Link href={`/portfolio/${prev.slug}/`} className="group rounded-lg border border-line p-5 transition-[border-color,transform] duration-hover ease-out motion-safe:hover:-translate-y-0.5 hover:border-ink/30">
              <span className="inline-flex items-center gap-1.5 text-small text-ink-soft">
                <Icon name="arrow-left" size={14} className="transition-transform duration-hover ease-out motion-safe:group-hover:-translate-x-0.5" />
                Previous · <span className="font-mono text-micro">No. {prev.accession}</span>
              </span>
              <span className="mt-2 block font-display text-[1.25rem] text-ink">{prev.title}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && (
            <Link href={`/portfolio/${next.slug}/`} className="group rounded-lg border border-line p-5 text-right transition-[border-color,transform] duration-hover ease-out motion-safe:hover:-translate-y-0.5 hover:border-ink/30">
              <span className="inline-flex items-center gap-1.5 text-small text-ink-soft">
                <span className="font-mono text-micro">No. {next.accession}</span> · Next
                <Icon name="arrow-right" size={14} className="transition-transform duration-hover ease-out motion-safe:group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block font-display text-[1.25rem] text-ink">{next.title}</span>
            </Link>
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section className="mt-24 border-t border-line pt-16">
          <h2 className="font-display text-h1 text-ink">More like this</h2>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <PortfolioCard portfolio={toSummary(r)} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
