// Minimal Markdown renderer for CHANGELOG.md (headings, lists, links, inline code, bold).
import type { ReactNode } from 'react';

function inline(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    if (p.startsWith('`')) return <code key={i} className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">{p.slice(1, -1)}</code>;
    if (p.startsWith('**')) return <strong key={i} className="font-medium text-fg">{p.slice(2, -2)}</strong>;
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} className="text-accent-text underline underline-offset-4">{link[1]}</a>;
    return p;
  });
}

export function Markdown({ source }: { source: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={blocks.length} className="mb-4 ml-5 list-disc space-y-1.5 text-fg-muted">
        {list.map((l, i) => <li key={i}>{inline(l)}</li>)}
      </ul>,
    );
    list = [];
  };
  for (const raw of source.split('\n')) {
    const line = raw.trimEnd();
    if (/^\s*[-*] /.test(line)) { list.push(line.replace(/^\s*[-*] /, '')); continue; }
    flush();
    if (line.startsWith('# ')) continue; // page title is rendered by the section
    if (line.startsWith('## ')) blocks.push(<h3 key={blocks.length} className="mt-8 mb-3 text-xl font-medium">{inline(line.slice(3))}</h3>);
    else if (line.startsWith('### ')) blocks.push(<h4 key={blocks.length} className="mt-4 mb-2 text-sm font-medium uppercase tracking-eyebrow text-fg-muted">{line.slice(4)}</h4>);
    else if (line.trim()) blocks.push(<p key={blocks.length} className="mb-3 text-fg-muted">{inline(line)}</p>);
  }
  flush();
  return <div>{blocks}</div>;
}
