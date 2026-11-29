/* eslint-disable @next/next/no-img-element -- static export */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPortfolios, getNeighbours, getPortfolioBySlug, getRelated } from "@/lib/portfolios";
import Breadcrumb from "@/components/Breadcrumb";
import CodeBlock from "@/components/CodeBlock";
import DownloadButton from "@/components/DownloadButton";
import FileTree from "@/components/FileTree";
import PortfolioCard from "@/components/PortfolioCard";
import PreviewFrame from "@/components/PreviewFrame";
import { COLLECTIONS_DIR, asset, degitCommand, sourceUrl } from "@/lib/config";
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

const typeNote: Record<string, string> = {
  static: "Plain HTML/CSS/JS — running live below in a sandboxed frame.",
  prebuilt: "Built with a framework and submitted as compiled output — running live below.",
  external: "Hosted by the author. The ZIP contains the metadata and any source they shared.",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="field-label">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

export default function PortfolioDetailPage({ params }: { params: { slug: string } }) {
  const p = getPortfolioBySlug(params.slug);
  if (!p) notFound();
  const { prev, next } = getNeighbours(p.slug);
  const related = getRelated(p);
  const degit = degitCommand(p.slug);

  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
      <Breadcrumb
        trail={[
          { label: "thefolioclub", href: "/" },
          { label: COLLECTIONS_DIR, href: "/gallery/" },
          { label: p.slug },
        ]}
      />

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs text-amber">
            #{p.accession} · {p.type} · {p.category}
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-ink">{p.title}</h1>
          <p className="mt-1 flex items-center gap-2 font-mono text-sm text-ink-soft">
            {p.avatarUrl && <img src={p.avatarUrl} alt="" width={20} height={20} className="h-5 w-5 rounded-full" />}
            by {p.name}
            {p.author && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
                @{p.author}
              </a>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <DownloadButton portfolio={p} />
          {p.demoUrl && (
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Visit live site ↗
            </a>
          )}
          <a href={sourceUrl(p.sourcePath)} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Source ↗
          </a>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {p.embeddable && p.embedUrl ? (
            <PreviewFrame src={asset(p.embedUrl)} title={`Live preview of ${p.title}`} />
          ) : p.screenshotUrl ? (
            <div className="overflow-hidden rounded-lg border border-line bg-card">
              <img src={asset(p.screenshotUrl)} alt={`Screenshot of ${p.title}`} className="w-full" />
            </div>
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center rounded-lg border border-line bg-card font-mono text-sm text-ink-soft">
              no preview available
            </div>
          )}
          <p className="mt-3 font-mono text-xs text-ink-soft">{typeNote[p.type]}</p>

          <h2 className="mt-10 font-display text-base font-medium text-ink">About</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{p.description}</p>

          <h2 className="mt-10 font-display text-base font-medium text-ink">Use it as a starting point</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Download the ZIP above, or pull just this folder into a fresh directory — no git history, no repo clone:
          </p>
          <div className="mt-3">
            <CodeBlock label="terminal" copy={degit}>
              <span className="text-terminal-dim">$ </span>
              {degit}
            </CodeBlock>
          </div>
          <p className="mt-3 text-xs text-ink-soft">
            {p.license ? (
              <>
                Licensed <span className="font-mono">{p.license}</span> by its author.{" "}
              </>
            ) : (
              <>No license declared — ask the author before reusing it publicly. </>
            )}
            Please swap in your own content and keep a credit to {p.name}.
          </p>

          <h2 className="mt-10 font-display text-base font-medium text-ink">What&apos;s in the ZIP</h2>
          <div className="mt-3">
            <FileTree slug={p.slug} files={p.files} total={p.fileCount} />
          </div>
        </div>

        <aside className="folder-tab h-fit rounded-lg border border-line bg-card p-5 lg:sticky lg:top-20">
          <dl className="space-y-4">
            <Field label="Tech">
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <Link key={t} href={`/gallery/?tech=${encodeURIComponent(t)}`} className="chip hover:border-amber">
                    {t}
                  </Link>
                ))}
              </div>
            </Field>
            {p.tags.length > 0 && (
              <Field label="Tags">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Link key={t} href={`/gallery/?tag=${encodeURIComponent(t)}`} className="chip hover:border-amber">
                      {t}
                    </Link>
                  ))}
                </div>
              </Field>
            )}
            <Field label="Size">
              <span className="font-mono text-sm text-ink">
                {p.fileCount} files · {formatBytes(p.totalBytes)}
                <span className="text-ink-soft"> ({formatBytes(p.zipBytes)} zipped)</span>
              </span>
            </Field>
            <Field label="License">
              <span className="font-mono text-sm text-ink">{p.license || "not specified"}</span>
            </Field>
            <Field label="Added">
              <span className="font-mono text-sm text-ink">{formatDate(p.addedAt)}</span>
            </Field>
            <Field label="Updated">
              <span className="font-mono text-sm text-ink">{formatDate(p.updatedAt)}</span>
            </Field>
            <Field label="Folder">
              <a href={sourceUrl(p.sourcePath)} target="_blank" rel="noopener noreferrer" className="break-all font-mono text-sm text-signal hover:underline">
                {p.sourcePath}/
              </a>
            </Field>
          </dl>
          <div className="mt-5 border-t border-line pt-4">
            <DownloadButton portfolio={p} variant="secondary" />
          </div>
        </aside>
      </div>

      {/* Prev / next */}
      <nav className="mt-14 grid gap-4 border-t border-line pt-6 sm:grid-cols-2" aria-label="More portfolios">
        {prev ? (
          <Link href={`/portfolio/${prev.slug}/`} className="rounded-lg border border-line p-4 hover:border-amber">
            <span className="font-mono text-xs text-ink-soft">← #{prev.accession}</span>
            <span className="mt-1 block font-display text-sm text-ink">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/portfolio/${next.slug}/`} className="rounded-lg border border-line p-4 text-right hover:border-amber">
            <span className="font-mono text-xs text-ink-soft">#{next.accession} →</span>
            <span className="mt-1 block font-display text-sm text-ink">{next.title}</span>
          </Link>
        )}
      </nav>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-lg font-medium text-ink">You might also like</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <PortfolioCard key={r.slug} portfolio={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
