/* eslint-disable @next/next/no-img-element -- static export: plain <img> with lazy loading is the right tool */
import Link from "next/link";
import { asset } from "@/lib/config";
import { formatBytes } from "@/lib/format";
import type { Portfolio } from "@/lib/types";

const typeLabel: Record<Portfolio["type"], string> = {
  static: "live",
  prebuilt: "live · built",
  external: "external",
};

export default function PortfolioCard({ portfolio }: { portfolio: Portfolio }) {
  const href = `/portfolio/${portfolio.slug}/`;
  return (
    <article className="folder-tab group flex flex-col rounded-lg border border-line bg-card transition-colors hover:border-amber">
      <Link href={href} className="block" aria-label={`${portfolio.title} by ${portfolio.name}`}>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg border-b border-line bg-paper">
          {portfolio.screenshotUrl ? (
            <img
              src={asset(portfolio.screenshotUrl)}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-xs text-ink-soft">no preview</div>
          )}
          <span className="absolute left-3 top-3 rounded bg-terminal/85 px-1.5 py-0.5 font-mono text-[11px] text-terminal-text">
            #{portfolio.accession}
          </span>
          <span className="absolute right-3 top-3 rounded bg-terminal/85 px-1.5 py-0.5 font-mono text-[11px] text-terminal-text">
            {typeLabel[portfolio.type]}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link href={href}>
          <h3 className="font-display text-[15px] font-medium leading-snug text-ink group-hover:text-signal">
            {portfolio.title}
          </h3>
        </Link>
        <p className="mt-1 font-mono text-xs text-ink-soft">
          {portfolio.name}
          {portfolio.author && <span className="opacity-70"> · @{portfolio.author}</span>}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{portfolio.description}</p>

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
          {portfolio.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
          <a
            href={asset(portfolio.zipUrl)}
            download={`${portfolio.slug}.zip`}
            className="ml-auto rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-ink-soft transition-colors hover:border-amber hover:text-ink"
            title={`Download ${portfolio.slug}.zip`}
          >
            ↓ zip · {formatBytes(portfolio.zipBytes)}
          </a>
        </div>
      </div>
    </article>
  );
}
