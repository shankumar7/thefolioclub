/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit size and lazy loading */
import LinkPoster from "@/components/LinkPoster";
import { asset } from "@/lib/config";
import type { PortfolioSummary as Portfolio } from "@/lib/types";

/** Screenshot if there is one, otherwise the generated index card. */
export default function PortfolioVisual({
  portfolio,
  eager = false,
  size = "card",
  zoomOnHover = false,
}: {
  portfolio: Portfolio;
  eager?: boolean;
  size?: "card" | "large";
  zoomOnHover?: boolean;
}) {
  if (!portfolio.screenshotUrl) {
    const isSource = portfolio.type === "source";
    const label = isSource ? portfolio.repository.split("/").pop() || portfolio.slug : portfolio.host;
    return (
      <LinkPoster host={label} name={portfolio.name} accession={portfolio.accession} size={size} badge={isSource ? "source" : "link"} />
    );
  }
  return (
    <img
      src={asset(portfolio.screenshotUrl)}
      alt=""
      width={1200}
      height={750}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`h-full w-full object-cover object-top ${
        zoomOnHover ? "transition-transform duration-reveal ease-out motion-safe:group-hover:scale-[1.025]" : ""
      }`}
    />
  );
}
