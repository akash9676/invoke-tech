import { useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import type { PersonaId } from '../data/chatbotEngine';
import { useMotionMode } from '../lib/perf';

export interface TacticalPitchVisualProps {
  onTryModule?: (personaId: PersonaId, prompt: string) => void;
  className?: string;
}

interface PitchNode {
  personaId: PersonaId;
  title: string;
  detail: string;
  prompt: string;
  x: number;
  y: number;
}

const NODES: readonly PitchNode[] = [
  {
    personaId: 'fan-chatbot',
    title: 'Fan Chatbot',
    detail: 'Answers drawn from your fixtures and ticketing.',
    prompt: "Are tickets still available for Saturday's fixture?",
    x: 21,
    y: 42,
  },
  {
    personaId: 'scouting-vision',
    title: 'Video & Scouting',
    detail: 'Match footage tagged for analysts and coaches.',
    prompt: 'Tag every pressing event from the latest broadcast feed.',
    x: 42,
    y: 26,
  },
  {
    personaId: 'agency-ai',
    title: 'Agency AI',
    detail: 'Sponsor visibility and earned media value.',
    prompt: 'How much EMV did our shirt sponsor earn last month?',
    x: 63,
    y: 66,
  },
  {
    personaId: 'grassroots-club',
    title: 'Club Ops',
    detail: 'Monitoring for the services your club runs on.',
    prompt: 'Run a matchday cloud IT health check.',
    x: 81,
    y: 44,
  },
];

export function TacticalPitchVisual({ onTryModule, className = '' }: TacticalPitchVisualProps) {
  const [active, setActive] = useState(NODES[0]);
  const { resolved } = useMotionMode();
  const lite = resolved === 'lite';

  return (
    <figure className={`tactical-surface min-w-0 ${className}`}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
        <figcaption className="text-sm font-semibold text-ink">Explore the services</figcaption>
        <span className="text-xs text-ink-muted">Select a point on the pitch</span>
      </div>

      <div className="relative aspect-[4/1] min-h-28 w-full" role="group" aria-label="Select a service">
        <svg viewBox="0 0 600 150" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
          <path d="M38 10h524v130H38z" fill="var(--accent-emerald)" fillOpacity=".04" />
          <path
            d="M38 10h524v130H38z M300 10v130 M38 42h71v66H38 M38 58h31v34H38 M562 42h-71v66h71 M562 58h-31v34h31 M38 63H28v24h10 M562 63h10v24h-10 M109 57a23 23 0 0 1 0 36 M491 57a23 23 0 0 0 0 36 M38 18a8 8 0 0 0 8-8 M554 10a8 8 0 0 0 8 8 M562 132a8 8 0 0 0-8 8 M46 140a8 8 0 0 0-8-8"
            stroke="var(--accent-text)"
            strokeOpacity=".25"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="300" cy="75" r="24" stroke="var(--accent-text)" strokeOpacity=".25" vectorEffect="non-scaling-stroke" />
          <path
            d="M126 63Q179 9 252 39T378 99Q439 126 486 66 M126 63Q246 127 378 99 M252 39Q369 2 486 66"
            className="signal-flow"
            stroke="var(--accent-cyan)"
            strokeOpacity=".4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {NODES.map((node) => (
          <button
            key={node.personaId}
            type="button"
            aria-label={node.title}
            aria-pressed={node === active}
            onClick={() => setActive(node)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className="absolute grid size-11 -translate-1/2 place-items-center rounded-full"
          >
            <span className={`grid size-6 place-items-center rounded-full border ${node === active ? 'border-accent-text bg-surface-panel' : 'border-transparent'}`}>
              <span className="size-2 rounded-full bg-accent-text" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-hairline px-4 py-3">
        <div className="min-w-0" aria-live="polite">
          <AnimatePresence initial={false}>
            <m.div
              key={active.personaId}
              initial={lite ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: lite ? 0 : 0.12 }}
            >
              <p className="text-sm font-semibold text-ink">{active.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{active.detail}</p>
            </m.div>
          </AnimatePresence>
        </div>
        {onTryModule && (
          <button
            type="button"
            onClick={() => onTryModule(active.personaId, active.prompt)}
            className="min-h-11 rounded-[var(--radius-control)] border border-hairline-strong px-3 text-xs font-semibold text-accent-text hover:bg-surface-card"
          >
            Try this example
          </button>
        )}
      </div>
    </figure>
  );
}

export default TacticalPitchVisual;
