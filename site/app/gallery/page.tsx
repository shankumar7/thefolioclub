import { countBy, getAllPortfolios } from "@/lib/portfolios";
import GalleryGrid from "@/components/GalleryGrid";
import Breadcrumb from "@/components/Breadcrumb";
import { COLLECTIONS_DIR } from "@/lib/config";

export const metadata = {
  title: "Gallery",
  description: "Every portfolio in the club — search, filter, preview live and download as a ZIP.",
};

export default function GalleryPage() {
  const portfolios = getAllPortfolios();
  const allTags = countBy(portfolios.flatMap((p) => p.tags));
  const allTech = countBy(portfolios.flatMap((p) => p.tech));

  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
      <Breadcrumb trail={[{ label: "thefolioclub", href: "/" }, { label: COLLECTIONS_DIR }]} />
      <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">The gallery</h1>
      <p className="mt-2 max-w-xl text-sm text-ink-soft">
        Every folder in <code className="rounded bg-card px-1 py-0.5 font-mono">{COLLECTIONS_DIR}/</code>, rebuilt
        on every merge. Open one for a live preview, or grab the whole thing as a ZIP and make it yours.
      </p>

      <div className="mt-10">
        <GalleryGrid portfolios={portfolios} allTags={allTags} allTech={allTech} />
      </div>
    </div>
  );
}
