import React from 'react';
import { districts } from './data';

const WorldsSection: React.FC = () => (
  <section className="ew-section ew-section-lined" id="worlds">
    <div className="ew-container">
      <div className="ew-section-head">
        <div className="ew-eyebrow">Temporada 2 · En vivo</div>
        <h2 className="ew-h2">
          <span className="ew-grad">La ciudad está en marcha. Explora sus sectores.</span>
        </h2>
        <p className="ew-lead">
          Ocho distritos, cada uno con su propia economía, sus reglas y sus robots. Entra al mundo
          para verlos funcionar en tiempo real.
        </p>
      </div>

      <div className="ew-worlds-grid">
        {districts.map((district) => (
          <article className="ew-card ew-world-card" key={district.name}>
            <div
              className="ew-world-badge"
              style={{ ['--accent' as string]: district.accent }}
              aria-hidden="true"
            >
              <span>{district.mono}</span>
            </div>
            <h3 className="ew-world-name">{district.name}</h3>
            <p className="ew-world-model">{district.subtitle}</p>
            <div className="ew-world-links">
              <a href="/mundo.html" target="_blank" rel="noopener noreferrer">
                Explorar sector
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WorldsSection;
