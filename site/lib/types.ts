export type PortfolioType = "static" | "prebuilt" | "source" | "external";
export type PortfolioCategory = "developer" | "designer" | "student" | "creative" | "data" | "other";

export interface PortfolioFile {
  path: string;
  size: number;
}

/** One entry of data/portfolios.json — produced by scripts/build-manifest.mjs. */
export interface Portfolio {
  slug: string;
  name: string;
  title: string;
  description: string;
  type: PortfolioType;
  category: PortfolioCategory;
  tech: string[];
  tags: string[];
  github: string;
  /** Lowercased GitHub username taken from `github`. */
  author: string;
  avatarUrl: string | null;
  demoUrl: string;
  /** The author's own repository for this portfolio, when it was imported from one. */
  repository: string;
  /** Hostname of demoUrl without "www.", e.g. "janedoe.dev". */
  host: string;
  license: string | null;
  screenshotUrl: string | null;
  embeddable: boolean;
  /** Source portfolios only: whether CI produced a build for this deploy. */
  buildState: "built" | "missing" | null;
  embedUrl: string | null;
  /** False for link-only entries (nothing but portfolio.json + screenshot). */
  hasCode: boolean;
  zipUrl: string | null;
  zipBytes: number;
  totalBytes: number;
  fileCount: number;
  files: PortfolioFile[];
  sourcePath: string;
  addedAt: string;
  updatedAt: string;
  /** Zero-padded submission order, e.g. "001". */
  accession: string;
}
