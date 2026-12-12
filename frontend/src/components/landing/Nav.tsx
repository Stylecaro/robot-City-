import React, { useEffect, useState } from 'react';

const RobotMark: React.FC = () => (
  <img className="ew-logo-mark" src="/images/logo.png" alt="" aria-hidden="true" />
);

const Chevron: React.FC = () => (
  <svg className="ew-chevron" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const ArrowRight: React.FC = () => (
  <svg className="ew-arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="ew-header">
      <a
        className="ew-announce"
        href="/mundo.html"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Entrar al metaverso de Ciudad Robot"
      >
        <span className="ew-announce-inner">
          <span className="ew-announce-pill">Nuevo</span>
          <span className="ew-announce-text">Ciudad Robot — el metaverso ya está abierto</span>
          <span className="ew-announce-cta">
            Entrar ahora
            <ArrowRight />
          </span>
        </span>
      </a>

      <nav className={`ew-nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="ew-container ew-nav-inner">
          <a className="ew-brand" href="#home">
            <RobotMark />
            <span>Ciudad Robot</span>
          </a>

          <div className="ew-nav-links">
            <div className="ew-nav-item">
              <button type="button" className="ew-nav-link">
                Mundos
                <Chevron />
              </button>
              <div className="ew-dropdown">
                <a href="#worlds">Sectores de la ciudad</a>
                <a href="#cast">Conoce a los ciudadanos</a>
                <a href="#recap">Resumen de temporada</a>
              </div>
            </div>
            <div className="ew-nav-item">
              <button type="button" className="ew-nav-link">
                Investigación
                <Chevron />
              </button>
              <div className="ew-dropdown">
                <a href="#science">Preguntas centrales</a>
                <a href="#community">Comunidad</a>
              </div>
            </div>
          </div>

          <div className="ew-nav-actions">
            <a
              className="ew-btn ew-btn-primary ew-btn-sm"
              href="/mundo.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Entrar al mundo
            </a>
            <button
              type="button"
              className="ew-menu-toggle"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-label="Abrir menú"
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="ew-mobile-menu">
            <a href="#worlds" onClick={() => setMobileOpen(false)}>Sectores de la ciudad</a>
            <a href="#cast" onClick={() => setMobileOpen(false)}>Ciudadanos</a>
            <a href="#science" onClick={() => setMobileOpen(false)}>Investigación</a>
            <a href="#community" onClick={() => setMobileOpen(false)}>Comunidad</a>
            <a href="/mundo.html" target="_blank" rel="noopener noreferrer">Entrar al mundo</a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Nav;
