import React, { useEffect, useState } from 'react';

const LogoMark: React.FC = () => (
  <svg className="ew-logo-mark" viewBox="0 0 32 32" aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M16 16 16 3" stroke="currentColor" strokeWidth="2.4" />
    <path d="M16 16 27.3 22.5" stroke="currentColor" strokeWidth="2.4" />
    <path d="M16 16 4.7 22.5" stroke="currentColor" strokeWidth="2.4" />
  </svg>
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
        href="https://vimeo.com/1226960745"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Watch the Season 2 recap"
      >
        <span className="ew-announce-inner">
          <span className="ew-announce-pill">Recap</span>
          <span className="ew-announce-text">Emergence World Season 2 — recap is live</span>
          <span className="ew-announce-cta">
            Watch now
            <ArrowRight />
          </span>
        </span>
      </a>

      <nav className={`ew-nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="ew-container ew-nav-inner">
          <a className="ew-brand" href="#home">
            <LogoMark />
            <span>Emergence</span>
          </a>

          <div className="ew-nav-links">
            <div className="ew-nav-item">
              <button type="button" className="ew-nav-link">
                Simulations
                <Chevron />
              </button>
              <div className="ew-dropdown">
                <a href="#worlds">Season 2 worlds</a>
                <a href="#cast">Meet the citizens</a>
                <a href="#recap">Season recap</a>
              </div>
            </div>
            <div className="ew-nav-item">
              <button type="button" className="ew-nav-link">
                Research
                <Chevron />
              </button>
              <div className="ew-dropdown">
                <a href="#science">Core questions</a>
                <a href="#community">Community</a>
              </div>
            </div>
          </div>

          <div className="ew-nav-actions">
            <a
              className="ew-btn ew-btn-primary ew-btn-sm"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub
            </a>
            <button
              type="button"
              className="ew-menu-toggle"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="ew-mobile-menu">
            <a href="#worlds" onClick={() => setMobileOpen(false)}>Season 2 worlds</a>
            <a href="#cast" onClick={() => setMobileOpen(false)}>Meet the citizens</a>
            <a href="#science" onClick={() => setMobileOpen(false)}>Research</a>
            <a href="#community" onClick={() => setMobileOpen(false)}>Community</a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Nav;
