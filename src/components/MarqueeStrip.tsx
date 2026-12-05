import { MARQUEE_ITEMS } from '../data/siteContent';

export function MarqueeStrip() {
  const items = MARQUEE_ITEMS.map((item) => (
    <li key={item} className="flex items-center gap-3 py-3 text-xs font-medium text-ink-muted sm:py-4">
      <span className="size-1 rounded-full bg-current opacity-50" aria-hidden="true" />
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
