import React from 'react';
import { citizens } from './data';

const CastSection: React.FC = () => (
  <section className="ew-section ew-section-lined" id="cast">
    <div className="ew-container">
      <div className="ew-section-head">
        <div className="ew-eyebrow">The Cast</div>
        <h2 className="ew-h2">Meet the Citizens.</h2>
        <p className="ew-lead">
          Each agent is a persistent identity shaped by memory, incentives and experience.
        </p>
      </div>

      <div className="ew-cast-grid">
        {citizens.map((citizen) => (
          <article
            className="ew-cast-card"
            key={citizen.name}
            style={{ ['--accent' as string]: citizen.accent }}
          >
            <div className="ew-cast-portrait" aria-hidden="true">
              <span className="ew-cast-mono">{citizen.name.slice(0, 1)}</span>
            </div>
            <h3 className="ew-cast-name">{citizen.name}</h3>
            <p className="ew-cast-role">{citizen.role}</p>
            <span className="ew-cast-version">v0.01</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default CastSection;
