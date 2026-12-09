import React from 'react';
import { citizens } from './data';

const CastSection: React.FC = () => (
  <section className="ew-section ew-section-lined" id="cast">
    <div className="ew-container">
      <div className="ew-section-head">
        <div className="ew-eyebrow">Los Ciudadanos</div>
        <h2 className="ew-h2">Conoce a los ciudadanos.</h2>
        <p className="ew-lead">
          Cada robot es una identidad persistente moldeada por su memoria, sus incentivos y su
          experiencia en la ciudad.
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
