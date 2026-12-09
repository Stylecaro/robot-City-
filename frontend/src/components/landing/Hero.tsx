import React from 'react';
import IsometricCity from './IsometricCity';

const ChevronDown: React.FC = () => (
  <svg className="ew-chevron-lg" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Hero: React.FC = () => (
  <section className="ew-hero" id="home">
    <div className="ew-hero-art" aria-hidden="true">
      <IsometricCity />
    </div>

    <div className="ew-container ew-hero-content">
      <span className="ew-pill">
        <span className="ew-pulse">
          <span className="ew-pulse-ring" />
          <span className="ew-pulse-dot" />
        </span>
        Experimental Research Platform
      </span>

      <h1 className="ew-hero-title">
        Enter <span className="ew-grad">Emergence World</span>
      </h1>

      <div className="ew-hero-meta">
        <span>
          Contact: <a href="mailto:world@emergence.ai">world@emergence.ai</a>
        </span>
        <span className="ew-hero-sep">·</span>
        <span>
          Press: <a href="mailto:press@emergence.ai">press@emergence.ai</a>
        </span>
      </div>

      <a className="ew-scroll-cue" href="#recap">
        <ChevronDown />
        <span>Scroll to enter the world</span>
        <ChevronDown />
      </a>
    </div>

    <p className="ew-hero-tagline">
      A world built to surface what no benchmark can measure:{' '}
      <em>emergent intelligence</em>.
    </p>
  </section>
);

export default Hero;
