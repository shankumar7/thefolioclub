// Static export: the whole site is plain HTML/CSS/JS + the generated
// public/ folder, so it can be hosted on GitHub Pages (see
// .github/workflows/deploy-site.yml) or any static host.
//
// NEXT_PUBLIC_BASE_PATH is set by the deploy workflow when the site is
// served from a sub-path such as https://<user>.github.io/thefolioclub.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
