import React, { useEffect } from 'react';
import { create } from 'zustand';

export type RobotStatus = 'active' | 'idle' | 'charging';

export interface RobotData {
  id: string;
  name: string;
  status: RobotStatus;
  battery: number;
  zone: string;
}

export interface CityMetrics {
  robotsActive: number;
  traffic: number;
  energy: number;
  temperature: number;
  efficiency: number;
}

interface AppState {
  robots: RobotData[];
  selectedRobotId: string | null;
  paused: boolean;
  speed: number;
  timeOfDay: 'day' | 'night';
  metrics: CityMetrics;
  showMonitor: boolean;
  showControlPanel: boolean;
  selectRobot: (id: string | null) => void;
  togglePause: () => void;
  setSpeed: (speed: number) => void;
  toggleTimeOfDay: () => void;
  toggleMonitor: () => void;
  toggleControlPanel: () => void;
  tick: () => void;
}

const NAMES = ['Atlas', 'Nova', 'Vector', 'Echo', 'Titan', 'Luna', 'Orion', 'Zen'];
const ZONES = ['Centro', 'Puerto', 'Industrial', 'Residencial'];

const initialRobots: RobotData[] = NAMES.map((name, i) => ({
  id: `RBT-${String(i + 1).padStart(3, '0')}`,
  name,
  status: i % 4 === 3 ? 'charging' : 'active',
  battery: 55 + ((i * 13) % 44),
  zone: ZONES[i % ZONES.length],
}));

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const drift = (value: number, amount: number, min: number, max: number) =>
  clamp(value + (Math.random() - 0.5) * amount, min, max);

export const useAppStore = create<AppState>((set) => ({
  robots: initialRobots,
  selectedRobotId: initialRobots[0].id,
  paused: false,
  speed: 1,
  timeOfDay: 'day',
  metrics: {
    robotsActive: 6,
    traffic: 42,
    energy: 78,
    temperature: 22,
    efficiency: 91,
  },
  showMonitor: true,
  showControlPanel: true,
  selectRobot: (id) => set({ selectedRobotId: id }),
  togglePause: () => set((state) => ({ paused: !state.paused })),
  setSpeed: (speed) => set({ speed }),
  toggleTimeOfDay: () =>
    set((state) => ({ timeOfDay: state.timeOfDay === 'day' ? 'night' : 'day' })),
  toggleMonitor: () => set((state) => ({ showMonitor: !state.showMonitor })),
  toggleControlPanel: () => set((state) => ({ showControlPanel: !state.showControlPanel })),
  tick: () =>
    set((state) => {
      const robots = state.robots.map((robot) => {
        if (robot.status === 'charging') {
          return { ...robot, battery: Math.round(drift(robot.battery, 2, 0, 100)) };
        }
        const battery = clamp(robot.battery - Math.random() * 0.4, 5, 100);
        return {
          ...robot,
          battery: Math.round(battery),
          status: battery < 20 ? 'idle' : 'active',
        };
      });

      return {
        robots,
        metrics: {
          robotsActive: robots.filter((r) => r.status === 'active').length,
          traffic: Math.round(drift(state.metrics.traffic, 6, 10, 95)),
          energy: Math.round(drift(state.metrics.energy, 4, 40, 99)),
          temperature: Math.round(drift(state.metrics.temperature, 1, 12, 34)),
          efficiency: Math.round(drift(state.metrics.efficiency, 3, 60, 99)),
        },
      };
    }),
}));

/**
 * Provider de estado global de la ciudad.
 * Avanza las métricas simuladas mientras la simulación no está en pausa.
 */
export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const paused = useAppStore((state) => state.paused);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => useAppStore.getState().tick(), 2500);
    return () => window.clearInterval(interval);
  }, [paused]);

  return <>{children}</>;
};
