import React from 'react';

const Footer: React.FC = () => (
  <footer className="ew-footer">
    <div className="ew-container">
      <div className="ew-footer-top">
        <div className="ew-footer-brand">
          <a className="ew-brand" href="#home">
            <svg className="ew-logo-mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect x="7" y="10" width="18" height="15" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="13" cy="17" r="1.9" fill="currentColor" />
              <circle cx="19" cy="17" r="1.9" fill="currentColor" />
              <path d="M16 10V6" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="16" cy="4.4" r="1.7" fill="currentColor" />
              <path d="M4 17v4M28 17v4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <span>Ciudad Robot</span>
          </a>
          <p className="ew-footer-line">
            Una ciudad virtual autónoma donde los robots viven, trabajan y evolucionan.
          </p>
        </div>

        <div className="ew-footer-col">
          <h4>Mundos</h4>
          <a href="#worlds">Sectores</a>
          <a href="#recap">Resumen</a>
          <a href="#cast">Ciudadanos</a>
        </div>

        <div className="ew-footer-col">
          <h4>Investigación</h4>
          <a href="#science">Preguntas centrales</a>
          <a href="#community">Comunidad</a>
          <a href="https://github.com/Stylecaro/robot-City-" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>

        <div className="ew-footer-col">
          <h4>Contacto</h4>
          <a href="mailto:contacto@ciudadrobot.ai">contacto@ciudadrobot.ai</a>
          <a href="/mundo.html" target="_blank" rel="noopener noreferrer">Entrar al mundo</a>
          <a href="mailto:prensa@ciudadrobot.ai">Prensa</a>
        </div>
      </div>

      <div className="ew-footer-bottom">
        <span>© {new Date().getFullYear()} Ciudad Robot</span>
        <span>Metaverso experimental</span>
      </div>
    </div>
  </footer>
);

export default Footer;
