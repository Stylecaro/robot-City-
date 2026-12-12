import React from 'react';
import { robots } from './data';

const WorldsSection: React.FC = () => (
  <section className="ew-section ew-section-lined" id="worlds">
    <div className="ew-container">
      <div className="ew-section-head">
        <div className="ew-eyebrow">Robots de servicio · En vivo</div>
        <h2 className="ew-h2">
          <span className="ew-grad">La ciudad está en marcha. Conoce sus robots.</span>
        </h2>
        <p className="ew-lead">
          Seis tipos de robots mantienen Ciudad Robot funcionando: sanidad, seguridad, transporte,
          comercio, construcción y educación. Entra al mundo para verlos trabajar en tiempo real.
        </p>
      </div>

      <div className="ew-worlds-grid">
        {robots.map((robot) => (
          <article className="ew-card ew-world-card" key={robot.name}>
            <div
              className="ew-world-badge"
              style={{ ['--accent' as string]: robot.accent }}
              aria-hidden="true"
            >
              <img src={robot.image} alt="" loading="lazy" />
            </div>
            <h3 className="ew-world-name">{robot.name}</h3>
            <p className="ew-world-model">{robot.role}</p>
            <p className="ew-world-capabilities">{robot.capabilities}</p>
            <div className="ew-world-links">
              <a href="/mundo.html" target="_blank" rel="noopener noreferrer">
                Ver en el mundo
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WorldsSection;
