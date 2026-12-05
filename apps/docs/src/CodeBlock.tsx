import { useState } from 'react';
import { cn } from '@yolo-ds/react';

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <div className={cn('relative rounded-lg border border-line bg-surface', className)}>
      <button
        type="button"
        onClick={copy}
        className="absolute top-2 right-2 rounded-pill border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-fg-muted hover:text-fg"
        aria-label="Copy code"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre lang="en" className="overflow-x-auto p-4 pt-11 font-mono sm:pt-4 sm:pr-20 text-[13px] leading-relaxed text-fg-muted">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function PropsTable({ rows }: { rows: [string, string, string, string][] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table lang="en" className="w-full min-w-[34rem] text-left text-sm">
        <thead className="text-fg-muted">
          <tr className="border-b border-line">
            {['Prop', 'Type', 'Default', 'Description'].map((h) => (
              <th key={h} className="px-4 py-2.5 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([prop, type, def, desc]) => (
            <tr key={prop} className="border-b border-line last:border-0">
              <td className="px-4 py-2.5 font-mono text-[13px] text-fg">{prop}</td>
              <td className="px-4 py-2.5 font-mono text-[13px] text-accent-text">{type}</td>
              <td className="px-4 py-2.5 font-mono text-[13px] text-fg-muted">{def}</td>
              <td className="px-4 py-2.5 text-fg-muted">{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
