import React from 'react';

const PlayIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />
  </svg>
);

const RecapSection: React.FC = () => (
  <section className="ew-section" id="recap">
    <div className="ew-container">
      <h2 className="ew-h2">
        <span className="ew-grad">Mira lo que pasó en la ciudad</span>
      </h2>

      <a className="ew-video-card" href="/mundo.html" target="_blank" rel="noopener noreferrer">
        <div className="ew-video-art" aria-hidden="true">
          <span className="ew-video-grid" />
          <span className="ew-video-glow" />
        </div>
        <span className="ew-video-play">
          <PlayIcon />
        </span>
        <span className="ew-video-caption">
          <span className="ew-video-eyebrow">Resumen de temporada</span>
          <span className="ew-video-title">Una ciudad, miles de historias — entra a verla</span>
        </span>
      </a>
    </div>
  </section>
);

export default RecapSection;
