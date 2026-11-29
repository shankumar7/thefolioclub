import Link from "next/link";
import Icon from "@/components/Icon";
import PortfolioVisual from "@/components/PortfolioVisual";
import { asset } from "@/lib/config";
import { formatBytes } from "@/lib/format";
import type { PortfolioSummary as Portfolio } from "@/lib/types";

export default function PortfolioCard({ portfolio: p, eager = false }: { portfolio: Portfolio; eager?: boolean }) {
  const href = `/portfolio/${p.slug}/`;
  return (
    <article className="folder-tab group relative flex flex-col rounded-lg border border-line bg-card transition-[transform,box-shadow,border-color] duration-hover ease-out motion-safe:hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-[7px] border-b border-line bg-sunk">
        <PortfolioVisual portfolio={p} eager={eager} zoomOnHover />
      </div>

      <div className="flex flex-1 flex-col p-4 pb-3">
        <h3 className="text-title font-medium text-ink">
          {/* Stretched link: the whole card is the target; the action row sits above it. */}
          <Link href={href} className="after:absolute after:inset-0 after:rounded-lg after:content-['']">
            {p.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-small text-ink-soft">
          {p.preset ? (
            <>
              <span className="font-medium text-accent">Preset</span> · sample content
            </>
          ) : p.listed ? (
            <>
              <span className="font-medium text-ink">Listed</span> · {p.host}
            </>
          ) : (
            <>
              {p.name}
              {p.type === "external" && p.host && <span> · {p.host}</span>}
            </>
          )}
        </p>
        <p className="mt-2 text-body text-ink-soft">{p.description}</p>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <span className="font-mono text-micro text-ink-soft">No. {p.accession}</span>
          <span className="truncate text-micro text-ink-soft">
            {p.type === "external" ? "Link only" : p.embeddable ? "Live preview" : "Screenshot"}
          </span>
          <span className="ml-auto" />
          {p.zipUrl ? (
            <a
              href={asset(p.zipUrl)}
              download={`${p.slug}.zip`}
              className="relative z-10 inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-micro font-medium text-ink-soft transition-[background-color,color,transform] duration-hover ease-out hover:bg-sunk hover:text-ink motion-safe:active:scale-[0.95]"
              aria-label={`Download ${p.title} as a ZIP (${formatBytes(p.zipBytes)})`}
            >
              <Icon name="download" size={14} />
              ZIP
            </a>
          ) : p.demoUrl ? (
            <a
              href={p.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-micro font-medium text-ink-soft transition-[background-color,color,transform] duration-hover ease-out hover:bg-sunk hover:text-ink motion-safe:active:scale-[0.95]"
              aria-label={`Visit ${p.host || "the site"} (opens in a new tab)`}
            >
              Visit
              <Icon name="arrow-up-right" size={14} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
