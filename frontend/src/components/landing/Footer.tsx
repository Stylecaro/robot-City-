import React from 'react';

const Footer: React.FC = () => (
  <footer className="ew-footer">
    <div className="ew-container">
      <div className="ew-footer-top">
        <div className="ew-footer-brand">
          <a className="ew-brand" href="#home">
            <img className="ew-logo-mark" src="/images/logo.png" alt="" aria-hidden="true" />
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
