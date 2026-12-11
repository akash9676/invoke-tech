import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { AppRoute } from '../lib/router';
import pickleball from '/pickleball.webp';
import football from '/football.webp';
import tennis from '/tennis.webp';
import basketball from '/basketball.webp';

interface HeroSectionProps {
  onNavigate: (path: AppRoute, sectionId?: string) => void;
}

const slides = [
  { image: tennis, sport: 'Tennis', metric: 'Shot speed', value: '121', unit: 'km/h', x: '72%', y: '67%' },
  { image: pickleball, sport: 'Pickleball', metric: 'Volley speed', value: '62.5', unit: 'km/h', x: '70%', y: '66%' },
  { image: football, sport: 'Football', metric: 'Sprint speed', value: '34.8', unit: 'km/h', x: '74%', y: '54%' },
  { image: basketball, sport: 'Basketball', metric: 'Vertical jump', value: '92.4', unit: 'cm', x: '73%', y: '44%' },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        {slides.map(({ image }, i) => (
          <img
            key={image}
            src={image}
            width="1672"
            height="941"
            alt=""
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={index === i ? 'is-visible' : ''}
          />
        ))}
        <div className="tracking" key={slide.sport} style={{ left: slide.x, top: slide.y }}>
          <span className="target" />
          <svg width="66" height="60" fill="none" stroke="currentColor">
            <path d="M0 0L42 59H66" />
          </svg>
          <div className="readout">
            <div className="flex items-center justify-between gap-5">
              {slide.metric}
              <svg width="34" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M0 11H5L9 6L13 9L18 3L22 7L26 5L29 6L33 1" />
              </svg>
            </div>
            <strong>{slide.value}</strong> {slide.unit}
          </div>
        </div>
      </div>

      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Racket sports specialists</p>
          <h1 id="hero-title" className="headline">
            AI &amp; IT for <span className="block text-accent-text">modern sport.</span>
          </h1>
          <p className="hero-intro">
            We build custom chatbots, AI tools, and managed IT for every sport, with a focus on tennis and pickleball.
          </p>
          <div className="hero-actions flex flex-wrap gap-3">
            <button type="button" onClick={() => onNavigate('/services')} className="btn-primary">
              Explore services <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => onNavigate('/contact')} className="btn-outline">
              Start a project <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="slider" role="group" aria-label="Sports gallery">
            <button type="button" onClick={() => step(-1)} aria-label="Previous sport">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next sport">
              <ArrowRight size={18} />
            </button>
            <div className="slide-count" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Example {slide.metric} {slide.value} {slide.unit}, slide </span>
              0{index + 1}
              <span className="slide-track" aria-hidden="true">
                <span style={{ width: `${100 / slides.length}%`, transform: `translateX(${100 * index}%)` }} />
              </span>
              <span className="sr-only"> of </span>
              <span className="text-ink-muted">0{slides.length}</span>
              <span className="slide-name">{slide.sport}</span>
            </div>
          </div>
          <button type="button" className="scroll-link" onClick={() => onNavigate('/', 'services')}>
            Scroll to explore <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
