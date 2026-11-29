import CopyButton from "@/components/CopyButton";

export default function CodeBlock({ children, label, copy }: { children: React.ReactNode; label?: string; copy?: string }) {
  return (
    <div className="overflow-hidden rounded-lg bg-terminal">
      {(label || copy) && (
        <div className="flex h-10 items-center justify-between border-b border-white/10 pl-4 pr-1.5 font-mono text-micro text-terminal-dim">
          <span>{label}</span>
          {copy && <CopyButton text={copy} tone="dark" />}
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed text-terminal-text">{children}</pre>
    </div>
  );
}
