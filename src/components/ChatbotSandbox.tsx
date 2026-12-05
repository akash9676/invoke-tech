import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, RotateCcw, Terminal } from 'lucide-react';
import { m, AnimatePresence, LayoutGroup } from 'motion/react';
import { CHAT_PERSONAS, generateBotReply } from '../data/chatbotEngine';
import type { ChatReply, PersonaId, RichChatCard } from '../data/chatbotEngine';
import { SPRING_SNAPPY, SPRING_SOFT } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';

export interface ChatbotSandboxProps {
  initialPersona?: PersonaId;
  compact?: boolean;
  className?: string;
}

type Message = { id: number; kind: 'user'; text: string } | { id: number; kind: 'reply'; reply: ChatReply };

interface Stream {
  id: number;
  length: number;
  visible: number;
}

interface TelemetryCardProps {
  category: string;
  title: string;
  context?: string;
  metrics: readonly { label: string; value: string | number }[];
  children?: ReactNode;
}

function TelemetryCard({ category, title, context, metrics, children }: TelemetryCardProps) {
  return (
    <div className="tactical-card tactical-card--static mt-3 overflow-hidden">
      <div className="px-3 pt-3 pb-2.5">
        <p className="eyebrow mb-2 text-[10px] tracking-wide">{category}</p>
        <p className="font-display text-sm leading-tight font-semibold text-ink">{title}</p>
        {context && <p className="mt-1 text-[11px] leading-snug text-ink-muted">{context}</p>}
      </div>
      <dl className="grid auto-cols-fr grid-flow-col divide-x divide-hairline border-y border-hairline bg-surface-panel">
        {metrics.map(({ label, value }) => (
          <div key={label} className="min-w-0 px-2 py-2 sm:px-3">
            <dt className="text-[10px] leading-tight text-ink-muted">{label}</dt>
            <dd className="font-mono-tech mt-1 text-[11px] leading-tight font-semibold break-words text-accent-text sm:text-xs">{value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}

function TelemetryRows({ rows }: { rows: readonly { label: string; detail: string; value: string }[] }) {
  return (
    <ul className="divide-y divide-hairline px-3" role="list">
      {rows.map(({ label, detail, value }) => (
        <li key={`${label}-${detail}`} className="grid grid-cols-[1fr_auto] items-center gap-2 py-2 leading-snug">
          <div>
            <span className="block text-xs font-medium text-ink">{label}</span>
            <span className="block text-[10px] text-ink-muted">{detail}</span>
          </div>
          <span className="font-mono-tech rounded-[var(--radius-chip)] border border-accent-cyan/20 bg-accent-cyan/10 px-1.5 py-0.5 text-[10px] text-accent-cyan">{value}</span>
        </li>
      ))}
    </ul>
  );
}

function ReplyCard({ card }: { card: RichChatCard }) {
  switch (card.type) {
    case 'tickets':
      return (
        <TelemetryCard title={card.title} category="Ticketing" context={card.fixture} metrics={[
          { label: 'Availability', value: card.availability },
          { label: 'Price range', value: card.priceRange },
        ]}>
          <TelemetryRows rows={card.sections.map(({ name, status, price }) => ({ label: name, detail: status, value: price }))} />
        </TelemetryCard>
      );
    case 'sponsor-roi':
      return (
        <TelemetryCard title={card.title} category="Sponsor exposure" context={`Leading channel · ${card.topChannel}`} metrics={[
          { label: 'Earned media value', value: card.emv },
          { label: 'Exposure', value: card.exposureSec },
          { label: 'Share of voice', value: card.shareOfVoice },
        ]} />
      );
    case 'video-analysis':
      return (
        <TelemetryCard title={card.title} category="Video events" context={card.sourceFeed} metrics={[
          { label: 'Events tagged', value: card.eventsTagged.toLocaleString('en-GB') },
          { label: 'Hardware required', value: card.hardwareRequired },
        ]}>
          <TelemetryRows rows={card.clips.map(({ minute, event, xgDelta }) => ({ label: event, detail: minute, value: `${xgDelta} xG` }))} />
        </TelemetryCard>
      );
    case 'scouting':
      return (
        <TelemetryCard title={card.title} category="Scouting shortlist" context={card.roleQuery} metrics={[
          { label: 'Pool scanned', value: card.poolScanned },
          { label: 'Candidates shown', value: card.candidates.length },
        ]}>
          <TelemetryRows rows={card.candidates.map(({ name, league, fitScore, trait }) => ({ label: name, detail: `${league} · ${trait}`, value: `${fitScore} fit` }))} />
        </TelemetryCard>
      );
    case 'it-status':
      return (
        <TelemetryCard title={card.title} category="Cloud status" metrics={[
          { label: 'Uptime', value: card.uptime },
          { label: 'Edge latency', value: card.edgeLatency },
          { label: 'Active users', value: card.activeUsers },
        ]}>
          <TelemetryRows rows={card.regions.map(({ name, load, status }) => ({ label: name, detail: status, value: `${load} load` }))} />
        </TelemetryCard>
      );
    case 'registration':
      return (
        <TelemetryCard title={card.title} category="Club registration" metrics={[
          { label: 'Spots left', value: card.spotsLeft },
          { label: 'Fee', value: card.fee },
        ]}>
          <ul className="list-disc space-y-1 py-2 pr-3 pl-7 text-[11px] leading-snug text-ink-muted marker:text-accent-text">
            {card.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
        </TelemetryCard>
      );
  }
}

export function ChatbotSandbox({ initialPersona = 'fan-chatbot', compact = false, className = '' }: ChatbotSandboxProps) {
  const [personaId, setPersonaId] = useState(initialPersona);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [stream, setStream] = useState<Stream | null>(null);
  const { resolved } = useMotionMode();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const pinnedToBottom = useRef(true);
  const persona = CHAT_PERSONAS.find(({ id: candidate }) => candidate === personaId) ?? CHAT_PERSONAS[0];
  const lite = resolved === 'lite';
  const activeStream = lite ? null : stream;
  const streamId = stream?.id;
  const streamLength = stream?.length;
  const lastMessage = messages[messages.length - 1];
  const hasFollowUps = !activeStream && lastMessage?.kind === 'reply' && lastMessage.reply.followUps.length > 0;
  const prompts = hasFollowUps ? lastMessage.reply.followUps : persona.starterPrompts;

  useEffect(() => {
    if (streamId === undefined || streamLength === undefined) return;
    if (lite) {
      setStream((current) => current?.id === streamId ? null : current);
      return;
    }

    const charactersPerTick = Math.max(4, Math.ceil(streamLength / 27));
    let visible = 0;
    const timer = window.setInterval(() => {
      visible += charactersPerTick;
      if (visible >= streamLength) window.clearInterval(timer);
      setStream((current) => {
        if (current?.id !== streamId) return current;
        return visible >= streamLength ? null : { ...current, visible };
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [streamId, streamLength, lite]);

  useLayoutEffect(() => {
    const log = logRef.current;
    if (log && pinnedToBottom.current) log.scrollTop = log.scrollHeight;
  }, [messages, activeStream, personaId]);

  useLayoutEffect(() => {
    if (promptRef.current) promptRef.current.scrollTop = 0;
  }, [prompts]);

  function reset() {
    pinnedToBottom.current = true;
    setMessages([]);
    setDraft('');
    setStream(null);
  }

  function selectPersona(nextPersona: PersonaId) {
    if (nextPersona === personaId) return;
    reset();
    setPersonaId(nextPersona);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = CHAT_PERSONAS.length - 1;
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowLeft': nextIndex = index === 0 ? lastIndex : index - 1; break;
      case 'ArrowRight': nextIndex = index === lastIndex ? 0 : index + 1; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = lastIndex; break;
      default: return;
    }

    event.preventDefault();
    const nextPersona = CHAT_PERSONAS[nextIndex].id;
    selectPersona(nextPersona);
    document.getElementById(`${id}-${nextPersona}`)?.focus();
  }

  function send(text: string) {
    const message = text.trim();
    if (!message || activeStream) return;

    const reply = generateBotReply(personaId, message);
    const messageId = nextId.current;
    const replyId = messageId + 1;
    nextId.current += 2;
    pinnedToBottom.current = true;

    setMessages((current) => [...current,
      { id: messageId, kind: 'user', text: message },
      { id: replyId, kind: 'reply', reply },
    ]);
    setStream(lite ? null : { id: replyId, length: reply.text.length, visible: 0 });
    setDraft('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }

  return (
    <section
      id={compact ? undefined : 'live-console'}
      tabIndex={compact ? undefined : -1}
      aria-labelledby={`${id}-title`}
      className={`tactical-surface min-w-0 scroll-mt-24 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-3 py-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Terminal size={17} strokeWidth={1.75} className="shrink-0 text-accent-cyan" aria-hidden="true" />
          <h2 id={`${id}-title`} className="font-display text-base font-semibold text-ink">Invoke Live AI Console</h2>
        </div>
        <p className="font-mono-tech flex items-center gap-1.5 text-[10px] tracking-tight text-ink-muted">
          <span className="pitch-pulse size-1.5 shrink-0 bg-accent-emerald" aria-hidden="true" />
          <span className="text-accent-text">LIVE EDGE</span> · 0 HARDWARE · &lt;40ms
        </p>
      </div>

      <LayoutGroup id={id}>
        <div role="tablist" aria-label="AI persona" className="grid grid-cols-4 gap-1 border-b border-hairline p-2">
          {CHAT_PERSONAS.map((tab, index) => (
            <button
              key={tab.id}
              id={`${id}-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={tab.id === personaId}
              aria-controls={`${id}-panel`}
              tabIndex={tab.id === personaId ? 0 : -1}
              onClick={() => selectPersona(tab.id)}
              onKeyDown={(event) => handleTabKey(event, index)}
              className="relative isolate min-h-10 rounded-[var(--radius-control)] px-1 py-1.5 text-[11px] leading-tight font-semibold text-ink-muted hover:text-ink aria-selected:text-accent-text sm:px-2 sm:text-xs"
            >
              {tab.id === personaId && (
                <m.span
                  layoutId="console-persona-pill"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-control)] border border-accent-emerald/30 bg-accent-emerald/10"
                />
              )}
              {tab.id === 'scouting-vision' ? 'Scouting & Video' : tab.shortLabel}
            </button>
          ))}
        </div>
      </LayoutGroup>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${personaId}`}>
        <div
          ref={logRef}
          role="log"
          aria-label="Conversation"
          aria-live="polite"
          aria-busy={Boolean(activeStream)}
          tabIndex={0}
          onScroll={(event) => {
            const log = event.currentTarget;
            pinnedToBottom.current = log.scrollHeight - log.clientHeight - log.scrollTop <= 24;
          }}
          className={`${compact ? 'h-48' : 'h-64 lg:h-72'} space-y-2.5 overflow-y-auto overscroll-contain [scrollbar-gutter:stable] bg-obsidian/35 px-3 py-3 focus-visible:outline-offset-[-2px] sm:px-4`}
        >
          <div className="max-w-[94%] rounded-[var(--radius-card)] border border-hairline bg-surface-card px-3 py-2.5 text-xs leading-relaxed text-ink">
            <p className="eyebrow mb-1.5 text-[10px] tracking-wide">{persona.badge}</p>
            <p>{persona.welcomeMessage}</p>
          </div>

          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const isUser = message.kind === 'user';
              const isStreaming = message.id === activeStream?.id;
              const text = isUser ? message.text : isStreaming ? message.reply.text.slice(0, activeStream.visible) : message.reply.text;

              return (
                <m.div
                  key={message.id}
                  initial={lite ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={lite ? undefined : { opacity: 0 }}
                  transition={SPRING_SOFT}
                  className={`max-w-[94%] rounded-[var(--radius-card)] border px-3 py-2.5 text-xs leading-relaxed text-ink ${
                    isUser ? 'ml-auto w-fit border-accent-emerald/25 bg-accent-emerald/10' : 'border-hairline bg-surface-card'
                  }`}
                >
                  <span className="sr-only">{isUser ? 'You: ' : 'Invoke AI: '}</span>
                  <p className="whitespace-pre-wrap wrap-anywhere">
                    {text}
                    {isStreaming && <span className="caret-blink ml-0.5 inline-block h-3 w-1 bg-accent-emerald align-middle" aria-hidden="true" />}
                  </p>
                  {message.kind === 'reply' && !isStreaming && message.reply.card && <ReplyCard card={message.reply.card} />}
                </m.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="border-t border-hairline px-3 pt-2.5 sm:px-4">
          <p className="eyebrow mb-2 text-[10px] tracking-wide">{hasFollowUps ? 'Follow-up questions' : 'Try asking'}</p>
          <div ref={promptRef} className="grid h-[6.5rem] auto-rows-[3rem] grid-cols-2 gap-1.5 overflow-y-auto overscroll-contain px-0.5 py-0.5 sm:h-[5.5rem] sm:auto-rows-[2.5rem]">
            {prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                title={prompt}
                disabled={Boolean(activeStream)}
                onClick={() => {
                  send(prompt);
                  inputRef.current?.focus({ preventScroll: true });
                }}
                className="flex min-w-0 items-center justify-between gap-1.5 rounded-[var(--radius-control)] border border-hairline px-2 text-left text-[11px] leading-tight text-ink-muted hover:border-accent-emerald/40 hover:text-ink focus-visible:outline-offset-[-2px] disabled:opacity-55 sm:px-2.5"
              >
                <span className="line-clamp-3 sm:line-clamp-2">{prompt}</span>
                <ArrowUpRight size={12} className="shrink-0 text-accent-cyan" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex min-w-0 gap-2 px-3 pt-2.5 pb-3 sm:px-4">
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
            placeholder={persona.placeholder}
            aria-label={`Message ${persona.label}`}
            maxLength={600}
            autoComplete="off"
            className="h-10 min-w-0 flex-1 rounded-[var(--radius-control)] border border-hairline-strong bg-obsidian px-2.5 text-xs text-ink placeholder:text-ink-muted"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!draft.trim() || Boolean(activeStream)}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-accent-emerald px-2.5 text-xs font-semibold text-on-accent hover:bg-accent-emerald-hover disabled:opacity-55"
          >
            Send <ArrowUp size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reset conversation"
            title="Reset conversation"
            onClick={() => {
              reset();
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-control)] border border-hairline text-ink-muted hover:border-hairline-strong hover:text-ink"
          >
            <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default ChatbotSandbox;
