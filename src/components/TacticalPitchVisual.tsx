import { useState } from 'react';

const NODES = [
  { title: 'Fan Chatbots', x: '21%', y: '42%', detail: '20+ matchday languages', tone: 'emerald' },
  { title: 'Zero-Hardware Vision', x: '42%', y: '26%', detail: 'Existing feeds · 0 cameras', tone: 'cyan' },
  { title: 'Sponsor EMV AI', x: '63%', y: '66%', detail: 'Broadcast exposure · live EMV', tone: 'cyan' },
  { title: 'Matchday Edge IT', x: '81%', y: '44%', detail: '99.99% uptime SLA', tone: 'emerald' },
] as const;

export function TacticalPitchVisual() {
  const [selected, setSelected] = useState<(typeof NODES)[number]>(NODES[0]);
  const [preview, setPreview] = useState<(typeof NODES)[number] | null>(null);
  const active = preview ?? selected;

  return (
    <figure className="tactical-surface overflow-hidden rounded-[var(--radius-card)]">
      <div className="flex items-center justify-between gap-3 px-3 pt-3 sm:px-4">
        <figcaption className="eyebrow tracking-[0.12em]">Software-only topology</figcaption>
        <span className="font-mono-tech text-right text-[10px] uppercase text-ink-muted">4 connected modules</span>
      </div>

      <div className="relative aspect-[600/150] w-full bg-carbon" role="group" aria-label="Explore connected modules">
        <svg viewBox="0 0 600 150" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
          <path d="M38 10h524v130H38z" fill="var(--accent-emerald)" fillOpacity=".025" />
          <path
            d="M38 10h524v130H38z M300 10v130 M38 42h71v66H38 M38 58h31v34H38 M562 42h-71v66h71 M562 58h-31v34h31 M38 63H28v24h10 M562 63h10v24h-10 M109 57a23 23 0 0 1 0 36 M491 57a23 23 0 0 0 0 36 M38 18a8 8 0 0 0 8-8 M554 10a8 8 0 0 0 8 8 M562 132a8 8 0 0 0-8 8 M46 140a8 8 0 0 0-8-8"
            stroke="var(--accent-emerald)"
            strokeOpacity=".25"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="300" cy="75" r="24" stroke="var(--accent-emerald)" strokeOpacity=".25" vectorEffect="non-scaling-stroke" />
          <path d="M89 75h.1 M300 75h.1 M511 75h.1" stroke="var(--accent-emerald)" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
          <path d="M126 63Q179 9 252 39T378 99Q439 126 486 66" className="signal-flow" stroke="var(--accent-cyan)" strokeOpacity=".72" vectorEffect="non-scaling-stroke" />
          <path d="M126 63Q246 127 378 99 M252 39Q369 2 486 66" className="signal-flow" stroke="var(--accent-emerald)" strokeOpacity=".55" vectorEffect="non-scaling-stroke" />
        </svg>

        {NODES.map((node) => (
          <button
            type="button"
            key={node.title}
            aria-label={node.title}
            aria-pressed={node === selected}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setPreview(node);
            }}
            onPointerLeave={() => setPreview(null)}
            onFocus={() => setPreview(node)}
            onBlur={() => setPreview(null)}
            onClick={() => setSelected(node)}
            style={{ left: node.x, top: node.y }}
            className="absolute grid size-8 -translate-1/2 place-items-center rounded-full sm:size-10"
          >
            <span className={`grid size-5 place-items-center rounded-full border bg-obsidian ${node === active ? 'border-ink' : 'border-hairline-strong'}`}>
              <span className={`pitch-pulse size-2 ${node.tone === 'cyan' ? 'bg-accent-cyan' : 'bg-accent-emerald'}`} />
            </span>
          </button>
        ))}
      </div>

      <div className="grid h-11 grid-cols-[1fr_1.2fr] items-center gap-2 border-t border-hairline bg-obsidian/50 px-3 sm:h-10 sm:px-4">
        <span className="text-xs font-semibold text-ink">{active.title}</span>
        <span className="font-mono-tech text-right text-[10px] text-accent-cyan sm:text-[11px]" aria-live="polite">
          {active.detail}
        </span>
      </div>
    </figure>
  );
}

export default TacticalPitchVisual;
