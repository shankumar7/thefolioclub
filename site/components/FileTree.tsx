import { formatBytes } from "@/lib/format";
import type { PortfolioFile } from "@/lib/types";

interface Node {
  name: string;
  size: number;
  children: Map<string, Node> | null;
}

function buildTree(files: PortfolioFile[]): Node {
  const root: Node = { name: "", size: 0, children: new Map() };
  for (const f of files) {
    const parts = f.path.split("/");
    let node = root;
    node.size += f.size;
    parts.forEach((part, i) => {
      const isFile = i === parts.length - 1;
      let child = node.children!.get(part);
      if (!child) {
        child = { name: part, size: 0, children: isFile ? null : new Map() };
        node.children!.set(part, child);
      }
      child.size += f.size;
      node = child;
    });
  }
  return root;
}

function sortNodes(nodes: Node[]) {
  return nodes.sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.name.localeCompare(b.name));
}

function render(node: Node, prefix: string, lines: React.ReactNode[], depth: number) {
  const kids = sortNodes([...node.children!.values()]);
  kids.forEach((child, i) => {
    const last = i === kids.length - 1;
    lines.push(
      <div key={`${prefix}${child.name}-${lines.length}`} className="flex justify-between gap-4">
        <span className="truncate">
          <span className="text-terminal-dim">
            {prefix}
            {last ? "└── " : "├── "}
          </span>
          <span className={child.children ? "text-amber" : ""}>
            {child.name}
            {child.children ? "/" : ""}
          </span>
        </span>
        <span className="shrink-0 text-terminal-dim">{formatBytes(child.size)}</span>
      </div>
    );
    if (child.children && depth < 6) render(child, `${prefix}${last ? "    " : "│   "}`, lines, depth + 1);
  });
}

export default function FileTree({ slug, files, total }: { slug: string; files: PortfolioFile[]; total: number }) {
  const tree = buildTree(files);
  const lines: React.ReactNode[] = [];
  render(tree, "", lines, 0);
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-terminal">
      <div className="flex justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] text-terminal-dim">
        <span>{slug}/</span>
        <span>
          {total} file{total === 1 ? "" : "s"}
        </span>
      </div>
      <div className="max-h-80 overflow-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed text-terminal-text">
        {lines}
        {files.length < total && <div className="text-terminal-dim">… {total - files.length} more</div>}
      </div>
    </div>
  );
}
