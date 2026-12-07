import React from 'react';
import { useAppStore } from '../../store/AppStore';

const STATUS_LABEL: Record<string, string> = {
  active: 'Activo',
  idle: 'En espera',
  charging: 'Cargando',
};

/** Panel de control de la ciudad, a la derecha. */
const ControlPanel: React.FC = () => {
  const robots = useAppStore((state) => state.robots);
  const selectedRobotId = useAppStore((state) => state.selectedRobotId);
  const selectRobot = useAppStore((state) => state.selectRobot);
  const paused = useAppStore((state) => state.paused);
  const togglePause = useAppStore((state) => state.togglePause);
  const speed = useAppStore((state) => state.speed);
  const setSpeed = useAppStore((state) => state.setSpeed);
  const timeOfDay = useAppStore((state) => state.timeOfDay);
  const toggleTimeOfDay = useAppStore((state) => state.toggleTimeOfDay);

  const selected = robots.find((robot) => robot.id === selectedRobotId) ?? null;

  return (
    <div className="side-panel fade-in">
      <h3>Centro de Control</h3>

      {selected ? (
        <div className="robot-card">
          <div className="robot-card-head">
            <strong>{selected.name}</strong>
            <span className={`status-pill status-${selected.status}`}>
              {STATUS_LABEL[selected.status]}
            </span>
          </div>
          <div className="robot-card-meta">
            {selected.id} · Zona {selected.zone}
          </div>
          <div className="battery">
            <div className="battery-fill" style={{ width: `${selected.battery}%` }} />
          </div>
          <div className="robot-card-meta">Batería {selected.battery}%</div>
        </div>
      ) : (
        <p className="panel-hint">Selecciona un robot en la ciudad o en la lista.</p>
      )}

      <div className="panel-section">
        <span className="panel-label">Robots de la ciudad</span>
        <div className="robot-list">
          {robots.map((robot) => (
            <button
              key={robot.id}
              type="button"
              className={`robot-item ${robot.id === selectedRobotId ? 'is-selected' : ''}`}
              onClick={() => selectRobot(robot.id)}
            >
              <span>{robot.name}</span>
              <span className="robot-item-meta">{robot.battery}%</span>
            </button>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <span className="panel-label">Velocidad de simulación: {speed.toFixed(1)}x</span>
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={speed}
          onChange={(event) => setSpeed(Number(event.target.value))}
          className="speed-range"
        />
      </div>

      <div className="bottom-controls panel-controls">
        <button type="button" className="btn btn-primary" onClick={togglePause}>
          {paused ? '▶ Reanudar' : '❚❚ Pausar'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={toggleTimeOfDay}>
          {timeOfDay === 'day' ? '☾ Noche' : '☀ Día'}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
