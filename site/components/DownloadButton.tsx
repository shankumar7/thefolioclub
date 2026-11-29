import { asset } from "@/lib/config";
import { formatBytes } from "@/lib/format";
import type { Portfolio } from "@/lib/types";

export default function DownloadButton({
  portfolio,
  variant = "primary",
  compact = false,
}: {
  portfolio: Portfolio;
  variant?: "primary" | "secondary";
  compact?: boolean;
}) {
  return (
    <a
      href={asset(portfolio.zipUrl)}
      download={`${portfolio.slug}.zip`}
      className={variant === "primary" ? "btn-primary" : "btn-secondary"}
      title={`Download ${portfolio.slug}.zip (${formatBytes(portfolio.zipBytes)})`}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
      </svg>
      {compact ? "zip" : "Download ZIP"}
      {!compact && <span className="font-mono text-[11px] opacity-70">{formatBytes(portfolio.zipBytes)}</span>}
    </a>
  );
}
