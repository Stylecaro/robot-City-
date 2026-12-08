import React from 'react';
import { ROBOT_TYPES, useAppStore, type RobotStatus } from '../../store/AppStore';
import BrainChipPanel from './BrainChipPanel';

const STATUS_LABELS: Record<RobotStatus, string> = {
  activo: 'Activo',
  patrullando: 'Patrullando',
  cargando: 'Cargando',
  reparacion: 'En reparación',
};

/**
 * Controles de cámara, despliegue de robots y ficha del robot seleccionado.
 */
const ControlPanel: React.FC = () => {
  const {
    zoom,
    setZoom,
    rotation,
    setRotation,
    cameraMode,
    setCameraMode,
    deployRobot,
    selectedRobot,
    selectRobot,
    sendRobotCommand,
  } = useAppStore();

  return (
    <>
      {selectedRobot && (
        <section className="robot-card" aria-label={`Robot ${selectedRobot.id}`}>
          <header className="robot-card__header">
            <div>
              <h3>{selectedRobot.id}</h3>
              <span
                className="robot-card__type"
                style={{ color: ROBOT_TYPES[selectedRobot.type].color }}
              >
                {ROBOT_TYPES[selectedRobot.type].label}
              </span>
            </div>
            <button
              type="button"
              className="city-icon-btn"
              onClick={() => selectRobot(null)}
              aria-label="Cerrar ficha del robot"
            >
              ×
            </button>
          </header>

          <div className="robot-card__status">
            <span className={`robot-badge robot-badge--${selectedRobot.status}`}>
              {STATUS_LABELS[selectedRobot.status]}
            </span>
            <span>{selectedRobot.energy}% energía</span>
          </div>

          <div className="monitor-bar">
            <div
              className="monitor-bar__fill monitor-bar__fill--green"
              style={{ width: `${selectedRobot.energy}%` }}
            />
          </div>

          <BrainChipPanel robot={selectedRobot} />

          <div className="robot-card__actions">
            <button
              type="button"
              className="city-btn city-btn--small"
              onClick={() => sendRobotCommand(selectedRobot.id, 'patrullar')}
            >
              Patrullar
            </button>
            <button
              type="button"
              className="city-btn city-btn--small"
              onClick={() => sendRobotCommand(selectedRobot.id, 'recargar')}
            >
              Recargar
            </button>
            <button
              type="button"
              className="city-btn city-btn--small city-btn--ghost"
              onClick={() => sendRobotCommand(selectedRobot.id, 'detener')}
            >
              Detener
            </button>
          </div>
        </section>
      )}

      <div className="city-controls">
        <label className="city-control">
          <span>Zoom</span>
          <input
            type="range"
            min={1}
            max={10}
            step={0.1}
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
          />
        </label>

        <label className="city-control">
          <span>Rotación</span>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={rotation}
            onChange={(event) => setRotation(Number(event.target.value))}
          />
        </label>

        <div className="city-controls__buttons">
          <button
            type="button"
            className="city-btn"
            onClick={() => setCameraMode(cameraMode === 'aerial' ? 'street' : 'aerial')}
          >
            {cameraMode === 'aerial' ? 'Vista calle' : 'Vista aérea'}
          </button>
          <button
            type="button"
            className="city-btn city-btn--ghost"
            onClick={() => {
              setCameraMode('aerial');
              setZoom(5);
              setRotation(45);
            }}
          >
            Reset
          </button>
          <button type="button" className="city-btn" onClick={deployRobot}>
            Desplegar robot
          </button>
        </div>
      </div>
    </>
  );
};

export default ControlPanel;
