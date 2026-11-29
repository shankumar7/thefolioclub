export type PortfolioType = "static" | "prebuilt" | "external";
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
  license: string | null;
  screenshotUrl: string | null;
  embeddable: boolean;
  embedUrl: string | null;
  zipUrl: string;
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
