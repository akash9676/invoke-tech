import { MARQUEE_ITEMS } from '../data/siteContent';

function MarqueeGroup({ clone = false }: { clone?: boolean }) {
  return (
    <div
      className="marquee-group"
      data-marquee-clone={clone ? '' : undefined}
      aria-hidden={clone || undefined}
    >
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="inline-flex items-center gap-5 whitespace-nowrap">
          <span className="text-xs font-medium tracking-wider text-ink-muted uppercase">{item}</span>
          <span className="size-1 rounded-full bg-accent-gold/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export function MarqueeStrip() {
  return (
    <div className="border-y border-hairline bg-carbon">
      <div className="marquee py-4">
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup clone />
        </div>
      </div>
    </div>
  );
}

export default MarqueeStrip;
