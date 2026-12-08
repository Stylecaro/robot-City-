import React from 'react';
import { useAppStore } from '../../store/AppStore';
import { useSocket } from '../../hooks/useSocket';

interface MetricRowProps {
  label: string;
  value: string;
  percent: number;
  tone?: 'cyan' | 'green' | 'amber' | 'violet';
}

const MetricRow: React.FC<MetricRowProps> = ({ label, value, percent, tone = 'cyan' }) => (
  <div className="monitor-row">
    <div className="monitor-row__head">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
    <div className="monitor-bar">
      <div
        className={`monitor-bar__fill monitor-bar__fill--${tone}`}
        style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
      />
    </div>
  </div>
);

/**
 * Telemetría de la ciudad: robots, energía, carga del núcleo de IA
 * y estado de la conexión con el backend.
 */
const SystemMonitor: React.FC = () => {
  const { robots, stats, connection } = useAppStore();
  const { lastEvent } = useSocket();

  const activeRobots = robots.filter(
    (robot) => robot.status === 'activo' || robot.status === 'patrullando',
  ).length;
  const averageEnergy = Math.round(
    robots.reduce((total, robot) => total + robot.energy, 0) / Math.max(1, robots.length),
  );

  return (
    <section className="city-monitor" aria-label="Monitor del sistema">
      <header className="city-monitor__header">
        <h2>Monitor del sistema</h2>
        <span className={`monitor-dot monitor-dot--${connection}`} />
      </header>

      <MetricRow
        label="Robots operativos"
        value={`${activeRobots}/${robots.length}`}
        percent={(activeRobots / Math.max(1, robots.length)) * 100}
        tone="green"
      />
      <MetricRow label="Energía media" value={`${averageEnergy}%`} percent={averageEnergy} tone="cyan" />
      <MetricRow label="Carga núcleo IA" value={`${stats.aiLoad}%`} percent={stats.aiLoad} tone="violet" />
      <MetricRow label="Eficiencia" value={`${stats.efficiency.toFixed(1)}%`} percent={stats.efficiency} tone="amber" />

      <footer className="city-monitor__footer">
        {lastEvent ? (
          <span>Evento: {lastEvent.event}</span>
        ) : (
          <span>Telemetría local · sin eventos del servidor</span>
        )}
      </footer>
    </section>
  );
};

export default SystemMonitor;
