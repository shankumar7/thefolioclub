import type { MetadataRoute } from "next";
import { getAllPortfolios } from "@/lib/portfolios";
import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/gallery/", "/contributors/", "/submit/"].map((p) => ({ url: `${SITE_URL}${p || "/"}` }));
  const portfolios = getAllPortfolios().map((p) => ({
    url: `${SITE_URL}/portfolio/${p.slug}/`,
    lastModified: p.updatedAt,
  }));
  return [...pages, ...portfolios];
}
