import React from 'react';

/**
 * Capa transparente que aloja los paneles de la interfaz sobre la escena 3D.
 * Los eventos de puntero pasan a la escena salvo en los paneles interactivos.
 */
const UIOverlay: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="ui-overlay">{children}</div>;
};

export default UIOverlay;
