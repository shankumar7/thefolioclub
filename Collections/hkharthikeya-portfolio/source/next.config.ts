import type { NextConfig } from "next";

// Added for The Folio Club: a static export that its CI builds and hosts
// under the gallery's sub-path (FOLIO_BASE_PATH). Locally it builds as before.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.FOLIO_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
