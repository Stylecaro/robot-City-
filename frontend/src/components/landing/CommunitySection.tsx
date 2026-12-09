import React from 'react';

const CommunitySection: React.FC = () => (
  <section className="ew-section" id="community">
    <div className="ew-container">
      <div className="ew-community-grid">
        <div className="ew-card ew-community-card">
          <div className="ew-eyebrow">La Comunidad</div>
          <h2 className="ew-h2 ew-h2-sm">Únete a la conversación.</h2>
          <p className="ew-lead">
            Teorías, capturas y debates sobre lo que hacen los robots — y por qué. Comparte notas
            con todos los que siguen la ciudad.
          </p>
          <div className="ew-btn-row">
            <a
              className="ew-btn ew-btn-ghost"
              href="https://github.com/Stylecaro/robot-City-"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver el código
            </a>
            <a
              className="ew-btn ew-btn-ghost"
              href="https://github.com/Stylecaro/robot-City-/tree/main/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentación
            </a>
          </div>
        </div>

        <div className="ew-card ew-community-card">
          <div className="ew-eyebrow">Sigue el proyecto</div>
          <h2 className="ew-h2 ew-h2-sm">Sigue la ciudad.</h2>
          <p className="ew-lead">
            Sigue los avances del proyecto para no perderte los nuevos sectores, los hitos y los
            anuncios de la ciudad.
          </p>
          <div className="ew-btn-row">
            <a
              className="ew-btn ew-btn-ghost"
              href="https://github.com/Stylecaro/robot-City-"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a className="ew-btn ew-btn-ghost" href="mailto:contacto@ciudadrobot.ai">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CommunitySection;
