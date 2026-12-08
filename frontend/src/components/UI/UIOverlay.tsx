import React from 'react';
import '../../styles/overlay.css';
import { useAppStore } from '../../store/AppStore';

/**
 * Capa de interfaz sobre el Canvas 3D: cabecera con estado de la ciudad,
 * panel de estadísticas y los paneles que recibe como hijos.
 */
const UIOverlay: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { robots, stats, connection, cameraMode } = useAppStore();

  const activeRobots = robots.filter(
    (robot) => robot.status === 'activo' || robot.status === 'patrullando',
  ).length;

  const connectionLabel =
    connection === 'conectado' ? 'Servidor conectado' : connection === 'conectando' ? 'Conectando…' : 'Modo local';

  return (
    <div className="ui-overlay">
      <header className="city-header">
        <div className="city-brand">
          <span className="city-brand__icon" aria-hidden="true">🤖</span>
          <div className="city-brand__text">
            <h1>Ciudad Robot</h1>
            <p>Metaverso · Núcleo de IA activo</p>
          </div>
        </div>

        <div className="city-header__status">
          <span className={`status-pill status-pill--${connection}`}>
            <span className="status-pill__dot" />
            {connectionLabel}
          </span>
          <span className="status-pill status-pill--neutral">
            {cameraMode === 'aerial' ? 'Vista aérea' : 'Vista calle'}
          </span>
        </div>
      </header>

      <aside className="city-stats" aria-label="Estadísticas de la ciudad">
        <h2>Ciudad en vivo</h2>
        <dl>
          <div>
            <dt>Edificios</dt>
            <dd>{stats.buildings}</dd>
          </div>
          <div>
            <dt>Robots activos</dt>
            <dd>{activeRobots}</dd>
          </div>
          <div>
            <dt>Zonas</dt>
            <dd>{stats.zones}</dd>
          </div>
          <div>
            <dt>Eficiencia</dt>
            <dd>{stats.efficiency.toFixed(1)}%</dd>
          </div>
        </dl>
        <p className="city-stats__hint">Haz clic en un robot para inspeccionarlo</p>
      </aside>

      {children}
    </div>
  );
};

export default UIOverlay;
