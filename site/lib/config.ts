// Single source of truth for repo/site identity. Fork this project? Change
// REPO_OWNER / REPO_NAME here and everything (nav, footer, submit links,
// "use as template" commands) follows.
export const REPO_OWNER = "shankumar7";
export const REPO_NAME = "thefolioclub";
export const DEFAULT_BRANCH = "main";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const COLLECTIONS_DIR = "Collections";

export const SITE_NAME = "The Folio Club";
export const SITE_TAGLINE =
  "An open-source gallery of developer portfolios — browse them live, download any of them as a ZIP, and add your own.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || `https://${REPO_OWNER}.github.io/${REPO_NAME}`
).replace(/\/+$/, "");

/** Set by the deploy workflow when hosted under a sub-path (GitHub Pages project sites). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a generated public/ asset path (screenshots, embeds, zips) with the base path. */
export function asset(p: string): string;
export function asset(p: string | null): string | null;
export function asset(p: string | null): string | null {
  if (!p) return p;
  if (/^https?:\/\//.test(p)) return p;
  return `${BASE_PATH}${p}`;
}

export const newIssueUrl = `${REPO_URL}/issues/new?template=portfolio-submission.yml`;

export function sourceUrl(path: string) {
  return `${REPO_URL}/tree/${DEFAULT_BRANCH}/${path}`;
}

export function degitCommand(slug: string) {
  return `npx degit ${REPO_OWNER}/${REPO_NAME}/${COLLECTIONS_DIR}/${slug} my-portfolio`;
}
