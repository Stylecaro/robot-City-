import React from 'react';
import { useAppStore } from '../../store/AppStore';

const metricClass = (value: number, warning: number, error: number) => {
  if (value <= error) return 'metric-error';
  if (value <= warning) return 'metric-warning';
  return 'metric-good';
};

/** Panel de telemetría de la ciudad, arriba a la izquierda. */
const SystemMonitor: React.FC = () => {
  const metrics = useAppStore((state) => state.metrics);
  const robots = useAppStore((state) => state.robots);
  const timeOfDay = useAppStore((state) => state.timeOfDay);
  const showMonitor = useAppStore((state) => state.showMonitor);
  const toggleMonitor = useAppStore((state) => state.toggleMonitor);

  const charging = robots.filter((robot) => robot.status === 'charging').length;
  const averageBattery = Math.round(
    robots.reduce((total, robot) => total + robot.battery, 0) / Math.max(robots.length, 1),
  );

  if (!showMonitor) {
    return (
      <button
        type="button"
        className="panel-toggle panel-toggle-left"
        onClick={toggleMonitor}
        title="Mostrar telemetría"
      >
        ◉ Telemetría
      </button>
    );
  }

  return (
    <div className="system-info fade-in">
      <button
        type="button"
        className="panel-close"
        onClick={toggleMonitor}
        aria-label="Ocultar telemetría"
      >
        ×
      </button>
      <h4>◉ SISTEMA CIUDAD ROBOT</h4>
      <div className="metric">
        <span>Robots activos</span>
        <span className="metric-value">{metrics.robotsActive}</span>
      </div>
      <div className="metric">
        <span>En carga</span>
        <span className="metric-value">{charging}</span>
      </div>
      <div className="metric">
        <span>Batería media</span>
        <span className={`metric-value ${metricClass(averageBattery, 40, 20)}`}>
          {averageBattery}%
        </span>
      </div>
      <div className="metric">
        <span>Tráfico</span>
        <span className={`metric-value ${metricClass(100 - metrics.traffic, 30, 15)}`}>
          {metrics.traffic}%
        </span>
      </div>
      <div className="metric">
        <span>Energía</span>
        <span className={`metric-value ${metricClass(metrics.energy, 50, 30)}`}>
          {metrics.energy}%
        </span>
      </div>
      <div className="metric">
        <span>Eficiencia</span>
        <span className={`metric-value ${metricClass(metrics.efficiency, 70, 50)}`}>
          {metrics.efficiency}%
        </span>
      </div>
      <div className="metric">
        <span>Temperatura</span>
        <span className="metric-value">{metrics.temperature}°C</span>
      </div>
      <div className="metric">
        <span>Ciclo</span>
        <span className="metric-value">{timeOfDay === 'day' ? 'Diurno' : 'Nocturno'}</span>
      </div>
    </div>
  );
};

export default SystemMonitor;
