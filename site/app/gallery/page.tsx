import Breadcrumb from "@/components/Breadcrumb";
import GalleryGrid from "@/components/GalleryGrid";
import { countBy, getAllPortfolios, getStats, toSummary } from "@/lib/portfolios";

export const metadata = {
  title: "Gallery",
  description: "Every portfolio in the club. Search and filter them, preview them live, and download them as ZIPs.",
};

export default function GalleryPage() {
  const portfolios = getAllPortfolios();
  const stats = getStats();
  // "listed" and "preset" are already the Made-by filter; keep them out of the tag list.
  const allTags = countBy(portfolios.flatMap((p) => p.tags).filter((t) => t !== "listed" && t !== "preset")).slice(0, 60);
  const allTech = countBy(portfolios.flatMap((p) => p.tech)).slice(0, 40);

  return (
    <div className="wrap pb-24 pt-10">
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <h1 className="font-display text-display font-normal text-ink">The gallery</h1>
        <p className="max-w-sm text-ink-soft lg:pb-2 lg:text-right">
          {stats.portfolios} submitted by their makers, {stats.listed} listed from public collections and {stats.presets} presets to start from.
        </p>
      </div>
      <div className="mt-12">
        <GalleryGrid initial={portfolios.slice(0, 24).map(toSummary)} total={portfolios.length} allTags={allTags} allTech={allTech} />
      </div>
    </div>
  );
}
