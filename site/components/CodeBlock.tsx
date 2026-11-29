import CopyButton from "@/components/CopyButton";

export default function CodeBlock({
  children,
  label,
  copy,
}: {
  children: React.ReactNode;
  label?: string;
  /** If set, shows a copy button that copies this text. */
  copy?: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-terminal">
      {(label || copy) && (
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] text-terminal-dim">
          <span>{label}</span>
          {copy && <CopyButton text={copy} variant="dark" />}
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed text-terminal-text">
        {children}
      </pre>
    </div>
  );
}
