import { MARQUEE_ITEMS } from '../data/siteContent';

export function MarqueeStrip() {
  const items = MARQUEE_ITEMS.map((item) => (
    <li key={item} className="font-mono-tech flex items-center gap-3 py-3 text-[11px] font-medium tracking-wide text-ink-muted sm:py-4">
      <span className="text-accent-text" aria-hidden="true">//</span>
      {item}
    </li>
  ));

  return (
    <section className="border-y border-hairline bg-carbon" aria-label="Sports sectors and capabilities">
      <div className="marquee">
        <div className="marquee-track">
          <ul className="marquee-group" role="list">{items}</ul>
          <ul className="marquee-group" data-marquee-clone aria-hidden="true">{items}</ul>
        </div>
      </div>
    </section>
  );
}

export default MarqueeStrip;
