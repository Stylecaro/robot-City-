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
        Ciudad virtual autónoma
      </span>

      <h1 className="ew-hero-title">
        Entra a <span className="ew-grad">Ciudad Robot</span>
      </h1>

      <div className="ew-hero-meta">
        <span>
          Contacto: <a href="mailto:contacto@ciudadrobot.ai">contacto@ciudadrobot.ai</a>
        </span>
        <span className="ew-hero-sep">·</span>
        <span>
          Prensa: <a href="mailto:prensa@ciudadrobot.ai">prensa@ciudadrobot.ai</a>
        </span>
      </div>

      <div className="ew-hero-cta">
        <a
          className="ew-btn ew-btn-primary"
          href="/mundo.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Entrar al mundo
        </a>
        <a className="ew-btn ew-btn-ghost" href="#worlds">
          Ver los sectores
        </a>
      </div>

      <a className="ew-scroll-cue" href="#recap">
        <ChevronDown />
        <span>Desplázate para explorar la ciudad</span>
        <ChevronDown />
      </a>
    </div>

    <p className="ew-hero-tagline">
      Una ciudad viva donde los robots aprenden, negocian y{' '}
      <em>evolucionan por su cuenta</em>.
    </p>
  </section>
);

export default Hero;
