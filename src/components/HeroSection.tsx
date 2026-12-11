import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { AppRoute } from '../lib/router';
import tennis from '/clay-serve.webp';
import pickleball from '/pickleball-court.webp';
import football from '/football-pitch.webp';
import basketball from '/outdoor-basketball.webp';

const slides = [
  { image: tennis, sport: 'Tennis', alt: 'A player serving on a sunlit clay court' },
  { image: pickleball, sport: 'Pickleball', alt: 'A player reaching for a low shot near the sideline' },
  { image: football, sport: 'Football', alt: 'A goalkeeper kicking the ball downfield' },
  { image: basketball, sport: 'Basketball', alt: 'A basketball casting a shadow on an outdoor court' },
];

export function HeroSection({ onNavigate }: { onNavigate: (path: AppRoute) => void }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section className="light-editorial-band" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div>
          <p className="eyebrow">Racket sports specialists</p>
          <h1 id="hero-title" className="headline">
            AI &amp; IT for<br />modern <em>sport.</em>
          </h1>
          <p className="hero-intro">
            We build chatbots, AI tools, and managed IT for clubs, agencies, and leagues in every sport.
            We specialize in tennis and pickleball.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => onNavigate('/services')} className="btn-primary">
              Explore services <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => onNavigate('/contact')} className="btn-outline">
              Start a project <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="gallery" role="group" aria-label="Sports gallery">
          <img src={slide.image} alt={slide.alt} fetchPriority="high" />
          <div className="gallery-bar">
            <div className="gallery-label" aria-live="polite" aria-atomic="true">
              <span>0{index + 1} / 0{slides.length}</span> {slide.sport}
            </div>
            <button type="button" onClick={() => step(-1)} aria-label="Previous sport">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next sport">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
