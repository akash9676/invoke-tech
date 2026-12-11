import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/siteContent';

export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee">
      <div className="marquee-track" style={{ animationPlayState: paused ? 'paused' : undefined }}>
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
            {MARQUEE_ITEMS.map((item) => <span key={item}>{item}</span>)}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play ticker' : 'Pause ticker'}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
