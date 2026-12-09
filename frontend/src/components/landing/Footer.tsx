import React from 'react';

const Footer: React.FC = () => (
  <footer className="ew-footer">
    <div className="ew-container">
      <div className="ew-footer-top">
        <div className="ew-footer-brand">
          <a className="ew-brand" href="#home">
            <svg className="ew-logo-mark" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M16 16 16 3" stroke="currentColor" strokeWidth="2.4" />
              <path d="M16 16 27.3 22.5" stroke="currentColor" strokeWidth="2.4" />
              <path d="M16 16 4.7 22.5" stroke="currentColor" strokeWidth="2.4" />
            </svg>
            <span>Emergence</span>
          </a>
          <p className="ew-footer-line">
            An experimental platform for watching intelligence emerge in worlds of our own design.
          </p>
        </div>

        <div className="ew-footer-col">
          <h4>Simulations</h4>
          <a href="#worlds">Season 2 worlds</a>
          <a href="#recap">Season recap</a>
          <a href="#cast">The citizens</a>
        </div>

        <div className="ew-footer-col">
          <h4>Research</h4>
          <a href="#science">Core questions</a>
          <a href="#community">Community</a>
          <a href="mailto:press@emergence.ai">Press</a>
        </div>

        <div className="ew-footer-col">
          <h4>Contact</h4>
          <a href="mailto:world@emergence.ai">world@emergence.ai</a>
          <a href="https://x.com/emergence_ai" target="_blank" rel="noopener noreferrer">X</a>
          <a
            href="https://www.linkedin.com/company/emergenceai/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="ew-footer-bottom">
        <span>© {new Date().getFullYear()} Emergence World</span>
        <span>Experimental research platform</span>
      </div>
    </div>
  </footer>
);

export default Footer;
