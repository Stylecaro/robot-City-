import React from 'react';

/**
 * Capa transparente que aloja los paneles de la interfaz sobre la escena 3D.
 * Los eventos de puntero pasan a la escena salvo en los paneles interactivos.
 */
const UIOverlay: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="ui-overlay">
      <header className="city-header">
        <span className="city-header-dot" />
        Ciudad Robot
        <span className="city-header-sub">Simulación en vivo</span>
      </header>

      {children}

      <div className="scene-hint">
        Arrastra para orbitar · Rueda para acercar · Toca un robot para ver su información
      </div>
    </div>
  );
};

export default UIOverlay;
