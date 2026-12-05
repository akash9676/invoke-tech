import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, ReactNode } from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';
import { CHAT_PERSONAS, generateBotReply } from '../data/chatbotEngine';
import type { ChatReply, PersonaId, RichChatCard } from '../data/chatbotEngine';
import { SPRING_SNAPPY } from '../lib/motionPresets';
import { useMotionMode } from '../lib/perf';

export interface ChatbotSandboxProps {
  initialPersona?: PersonaId;
  externalPrompt?: { personaId: PersonaId; prompt: string; nonce: number } | null;
  compact?: boolean;
  className?: string;
}

interface Turn {
  question: string;
  reply: ChatReply;
}

interface Conversation {
  personaId: PersonaId;
  example: Turn;
  turns: (Turn & { id: number })[];
}

function getPersona(personaId: PersonaId) {
  return CHAT_PERSONAS.find(({ id }) => id === personaId) ?? CHAT_PERSONAS[0];
}

function createConversation(personaId: PersonaId, prompt?: string): Conversation {
  const question = prompt?.trim() || getPersona(personaId).starterPrompts[0];
  return { personaId, example: { question, reply: generateBotReply(personaId, question) }, turns: [] };
}

interface CardSummaryProps {
  title: string;
  context?: string;
  metrics: readonly { label: string; value: string | number }[];
  children?: ReactNode;
}

function CardSummary({ title, context, metrics, children }: CardSummaryProps) {
  return (
    <div className="mt-3 rounded-[var(--radius-control)] border border-hairline bg-surface-card px-3 py-3">
      <p className="text-sm leading-snug font-semibold text-ink">{title}</p>
      {context && <p className="mt-1 text-xs leading-snug text-ink-muted">{context}</p>}
      <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-hairline pt-3">
        {metrics.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-[11px] leading-snug text-ink-muted">{label}</dt>
            <dd className="tabular mt-0.5 text-xs leading-snug font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}

function CardRows({ rows }: { rows: readonly { label: string; detail: string; value: string }[] }) {
  return (
    <ul className="mt-2 divide-y divide-hairline border-t border-hairline">
      {rows.map(({ label, detail, value }) => (
        <li key={label + detail} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2 leading-snug last:pb-0">
          <span>
            <span className="block text-xs font-medium text-ink">{label}</span>
            <span className="block text-[11px] text-ink-muted">{detail}</span>
          </span>
          <span className="tabular text-xs font-medium text-ink-muted">{value}</span>
        </li>
      ))}
    </ul>
  );
}

function ReplyCard({ card }: { card: RichChatCard }) {
  switch (card.type) {
    case 'tickets':
      return (
        <CardSummary title={card.title} context={card.fixture} metrics={[
          { label: 'Availability', value: card.availability },
          { label: 'Price range', value: card.priceRange },
        ]}>
          <CardRows rows={card.sections.map(({ name, status, price }) => ({ label: name, detail: status, value: price }))} />
        </CardSummary>
      );
    case 'sponsor-roi':
      return (
        <CardSummary title={card.title} context={`Leading channel · ${card.topChannel}`} metrics={[
          { label: 'Earned media value', value: card.emv },
          { label: 'Exposure', value: card.exposureSec },
          { label: 'Share of voice', value: card.shareOfVoice },
        ]} />
      );
    case 'video-analysis':
      return (
        <CardSummary title={card.title} context={card.sourceFeed} metrics={[
          { label: 'Events tagged', value: card.eventsTagged.toLocaleString('en-GB') },
          { label: 'Delivery', value: card.deliveryMode },
        ]}>
          <CardRows rows={card.clips.map(({ minute, event, xgDelta }) => ({ label: event, detail: minute, value: `${xgDelta} xG` }))} />
        </CardSummary>
      );
    case 'scouting':
      return (
        <CardSummary title={card.title} context={card.roleQuery} metrics={[
          { label: 'Pool scanned', value: card.poolScanned },
          { label: 'Candidates shown', value: card.candidates.length },
        ]}>
          <CardRows rows={card.candidates.map(({ name, league, fitScore, trait }) => ({ label: name, detail: `${league} · ${trait}`, value: `${fitScore} fit` }))} />
        </CardSummary>
      );
    case 'it-status':
      return (
        <CardSummary title={card.title} metrics={[
          { label: 'Uptime', value: card.uptime },
          { label: 'Edge latency', value: card.edgeLatency },
          { label: 'Active users', value: card.activeUsers },
        ]}>
          <CardRows rows={card.regions.map(({ name, load, status }) => ({ label: name, detail: status, value: `${load} load` }))} />
        </CardSummary>
      );
    case 'registration':
      return (
        <CardSummary title={card.title} metrics={[
          { label: 'Spots left', value: card.spotsLeft },
          { label: 'Fee', value: card.fee },
        ]}>
          <ul className="mt-3 list-disc space-y-1 border-t border-hairline pt-3 pl-4 text-xs leading-snug text-ink-muted">
            {card.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
        </CardSummary>
      );
  }
}

export function ChatbotSandbox({
  initialPersona = 'fan-chatbot',
  externalPrompt,
  compact = false,
  className = '',
}: ChatbotSandboxProps) {
  const [conversation, setConversation] = useState(() =>
    createConversation(externalPrompt?.personaId ?? initialPersona, externalPrompt?.prompt),
  );
  const [draft, setDraft] = useState('');
  const { resolved } = useMotionMode();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const latestTurnRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const lastExternalNonce = useRef(externalPrompt?.nonce);
  const { personaId, example, turns } = conversation;
  const persona = getPersona(personaId);
  const latestReply = turns[turns.length - 1]?.reply;
  const prompts = latestReply?.followUps.length
    ? latestReply.followUps
    : persona.starterPrompts.filter((prompt) => prompt !== example.question);
  const visibleTurns = turns.length ? turns : [{ ...example, id: `example-${personaId}-${example.question}` }];
  const lite = resolved === 'lite';

  useEffect(() => {
    if (!externalPrompt || lastExternalNonce.current === externalPrompt.nonce) return;
    lastExternalNonce.current = externalPrompt.nonce;
    setConversation(createConversation(externalPrompt.personaId, externalPrompt.prompt));
    setDraft('');
  }, [externalPrompt]);

  useLayoutEffect(() => {
    const log = logRef.current;
    const latestTurn = latestTurnRef.current;
    if (log) log.scrollTop = turns.length > 1 && latestTurn ? latestTurn.offsetTop : 0;
  }, [conversation]);

  function reset(nextPersona: PersonaId) {
    setConversation(createConversation(nextPersona));
    setDraft('');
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
    if (nextPersona !== personaId) reset(nextPersona);
    document.getElementById(`${id}-${nextPersona}`)?.focus();
  }

  function send(text: string) {
    const question = text.trim();
    if (!question) return;

    const turn = { id: nextId.current++, question, reply: generateBotReply(personaId, question) };
    setConversation((current) => ({ ...current, turns: [...current.turns, turn] }));
    setDraft('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
    inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <section
      id={compact ? undefined : 'live-console'}
      tabIndex={compact ? undefined : -1}
      aria-labelledby={`${id}-title`}
      className={`tactical-surface min-w-0 ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-hairline px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
          <h2 id={`${id}-title`} className="text-sm font-semibold text-ink">Interactive Example</h2>
          <span className="rounded-full border border-hairline px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            What We Can Build
          </span>
        </div>
        <button
          type="button"
          aria-label="Reset conversation"
          title="Reset conversation"
          onClick={() => reset(personaId)}
          className="grid size-11 shrink-0 place-items-center rounded-[var(--radius-control)] text-ink-muted hover:bg-elevated hover:text-ink"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>

      <div role="tablist" aria-label="Example services" className="grid grid-cols-4 gap-1 border-b border-hairline px-2 py-2 sm:px-3">
        {CHAT_PERSONAS.map((tab, index) => {
          const active = tab.id === personaId;
          return (
            <button
              key={tab.id}
              id={`${id}-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${id}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => {
                if (!active) reset(tab.id);
              }}
              onKeyDown={(event) => handleTabKey(event, index)}
              className={`relative isolate min-h-11 rounded-[var(--radius-control)] px-1 text-[11px] leading-tight font-medium text-ink-muted hover:text-ink aria-selected:text-ink sm:text-xs ${active && lite ? 'bg-elevated' : ''}`}
            >
              {active && !lite && (
                <m.span
                  aria-hidden="true"
                  layoutId="console-persona-pill"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-[var(--radius-control)] bg-elevated"
                />
              )}
              {tab.shortLabel}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${personaId}`}>
        <div
          ref={logRef}
          role="log"
          aria-label="Example conversation"
          aria-live="polite"
          tabIndex={0}
          className={`${compact ? 'h-64' : 'h-[19rem] sm:h-[21rem]'} relative space-y-5 overflow-y-auto overscroll-contain bg-obsidian/35 p-4 [scrollbar-gutter:stable] focus-visible:outline-offset-[-2px] sm:px-5`}
        >
          <AnimatePresence initial={false}>
            {visibleTurns.map(({ id: turnId, question, reply }, index) => (
              <m.div
                key={turnId}
                ref={index === visibleTurns.length - 1 ? latestTurnRef : undefined}
                initial={resolved === 'lite' ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: resolved === 'lite' ? 0 : 0.18 }}
                className="space-y-3 text-sm leading-relaxed"
              >
                <p className="ml-auto w-fit max-w-[94%] rounded-[var(--radius-card)] bg-elevated px-3 py-2 wrap-anywhere text-ink">
                  <span className="sr-only">Question: </span>
                  {question}
                </p>
                <div className="max-w-[96%] text-ink-muted">
                  {turns.length === 0 && <p className="mb-1 text-[11px] font-semibold text-accent-text">Example build</p>}
                  <p className="whitespace-pre-wrap wrap-anywhere">{reply.text}</p>
                  {reply.card && <ReplyCard card={reply.card} />}
                </div>
              </m.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="border-t border-hairline p-4 sm:px-5">
          <div className="grid grid-cols-2 gap-2" aria-label={latestReply ? 'Follow-up questions' : 'Suggested questions'} role="group">
            {prompts.slice(0, 2).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => {
                  send(prompt);
                  inputRef.current?.focus({ preventScroll: true });
                }}
                className="min-h-11 min-w-0 rounded-[var(--radius-control)] border border-hairline px-2 py-1.5 text-left text-xs leading-snug text-ink-muted hover:bg-elevated hover:text-ink sm:px-3"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-3 flex min-w-0 gap-2">
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.currentTarget.value)}
              placeholder={persona.placeholder}
              aria-label={`Message ${persona.label}`}
              maxLength={600}
              autoComplete="off"
              className="min-h-11 min-w-0 flex-1 rounded-[var(--radius-control)] border border-input-border bg-surface-panel px-3 text-base text-ink placeholder:text-ink-muted sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!draft.trim()}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-accent-emerald px-3 text-sm font-semibold text-on-accent hover:enabled:bg-accent-emerald-hover disabled:opacity-55"
            >
              Send <ArrowUp size={14} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ChatbotSandbox;
