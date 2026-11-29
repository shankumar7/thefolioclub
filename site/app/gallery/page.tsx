import Breadcrumb from "@/components/Breadcrumb";
import GalleryGrid from "@/components/GalleryGrid";
import { countBy, getAllPortfolios, getStats } from "@/lib/portfolios";

export const metadata = {
  title: "Gallery",
  description: "Every portfolio in the club. Search and filter them, preview them live, and download them as ZIPs.",
};

export default function GalleryPage() {
  const portfolios = getAllPortfolios();
  const stats = getStats();
  const allTags = countBy(portfolios.flatMap((p) => p.tags));
  const allTech = countBy(portfolios.flatMap((p) => p.tech));

  return (
    <div className="mx-auto max-w-content px-4 pb-24 pt-10 sm:px-8">
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "gallery" }]} />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <h1 className="font-display text-display font-normal text-ink">The gallery</h1>
        <p className="max-w-sm text-ink-soft lg:pb-2 lg:text-right">
          {stats.portfolios} portfolios, filed in the order they arrived. {stats.live} run live; the rest link to the author&apos;s own site.
        </p>
      </div>
      <div className="mt-12">
        <GalleryGrid portfolios={portfolios} allTags={allTags} allTech={allTech} />
      </div>
    </div>
  );
}
