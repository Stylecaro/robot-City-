import React, { useEffect, useSyncExternalStore } from 'react';

/**
 * Estado global de la Ciudad Robot.
 *
 * Se implementa como un store externo con `useSyncExternalStore` en lugar de
 * un React Context para que los componentes que viven dentro del Canvas 3D
 * (otro reconciler) puedan leer el mismo estado que la UI en DOM.
 */

export type CameraMode = 'aerial' | 'street';
export type RobotStatus = 'activo' | 'patrullando' | 'cargando' | 'reparacion';
export type ConnectionStatus = 'conectado' | 'conectando' | 'offline';
export type RobotCommand = 'patrullar' | 'detener' | 'recargar';

export const ROBOT_TYPES = {
  guardian: { label: 'Guardián', color: '#00d4ff' },
  constructor: { label: 'Constructor', color: '#ffb020' },
  investigador: { label: 'Investigador', color: '#9d7bff' },
  medico: { label: 'Médico', color: '#3ddc84' },
  mensajero: { label: 'Mensajero', color: '#ff6b35' },
} as const;

export type RobotType = keyof typeof ROBOT_TYPES;

// Tareas que el chip cerebral puede aprender, cada una por separado.
export const TASK_TYPES = {
  patrullaje: { label: 'Patrullaje' },
  reparacion: { label: 'Reparación' },
  logistica: { label: 'Logística' },
  analisis: { label: 'Análisis' },
} as const;

export type TaskType = keyof typeof TASK_TYPES;

export type TaskSkills = Record<TaskType, number>;

export interface BrainChip {
  model: string;
  level: number;
  skills: TaskSkills;
}

export interface Robot {
  id: string;
  type: RobotType;
  status: RobotStatus;
  energy: number;
  position: [number, number, number];
  chip: BrainChip;
}

export interface CityStats {
  buildings: number;
  zones: number;
  efficiency: number;
  aiLoad: number;
}

interface AppStoreState {
  robots: Robot[];
  selectedRobotId: string | null;
  cameraMode: CameraMode;
  zoom: number;
  rotation: number;
  stats: CityStats;
  connection: ConnectionStatus;
}

interface AppStoreActions {
  selectRobot: (id: string | null) => void;
  setCameraMode: (mode: CameraMode) => void;
  setZoom: (zoom: number) => void;
  setRotation: (rotation: number) => void;
  setConnection: (status: ConnectionStatus) => void;
  deployRobot: () => void;
  sendRobotCommand: (id: string, command: RobotCommand) => void;
  trainRobot: (id: string, task: TaskType) => void;
}

const ROBOT_TYPE_KEYS = Object.keys(ROBOT_TYPES) as RobotType[];
const ROBOT_STATUSES: RobotStatus[] = [
  'activo',
  'activo',
  'patrullando',
  'patrullando',
  'cargando',
  'reparacion',
];

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

const TASK_KEYS = Object.keys(TASK_TYPES) as TaskType[];
const CHIP_MODELS = ['NX-1', 'NX-2', 'NX-3', 'NX-4'];

const chipLevel = (skills: TaskSkills) =>
  Math.min(5, 1 + Math.floor(TASK_KEYS.reduce((total, task) => total + skills[task], 0) / TASK_KEYS.length / 20));

const createChip = (): BrainChip => {
  const skills = TASK_KEYS.reduce((acc, task) => {
    acc[task] = Math.round(randomBetween(5, 40));
    return acc;
  }, {} as TaskSkills);

  return {
    model: CHIP_MODELS[Math.floor(Math.random() * CHIP_MODELS.length)],
    level: chipLevel(skills),
    skills,
  };
};

const createRobot = (index: number, status?: RobotStatus): Robot => ({
  id: `RBT-${String(index).padStart(3, '0')}`,
  type: ROBOT_TYPE_KEYS[Math.floor(Math.random() * ROBOT_TYPE_KEYS.length)],
  status: status ?? ROBOT_STATUSES[Math.floor(Math.random() * ROBOT_STATUSES.length)],
  energy: Math.round(randomBetween(35, 100)),
  position: [randomBetween(-34, 34), 0.9, randomBetween(-34, 34)],
  chip: createChip(),
});

let state: AppStoreState = {
  robots: Array.from({ length: 14 }, (_, index) => createRobot(index + 1)),
  selectedRobotId: null,
  cameraMode: 'aerial',
  zoom: 5,
  rotation: 45,
  stats: { buildings: 24, zones: 5, efficiency: 94.2, aiLoad: 42 },
  connection: 'conectando',
};

const listeners = new Set<() => void>();

const getSnapshot = () => state;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const setState = (partial: Partial<AppStoreState>) => {
  state = { ...state, ...partial };
  listeners.forEach((listener) => listener());
};

const actions: AppStoreActions = {
  selectRobot: (id) => setState({ selectedRobotId: id }),
  setCameraMode: (mode) => setState({ cameraMode: mode }),
  setZoom: (zoom) => setState({ zoom }),
  setRotation: (rotation) => setState({ rotation }),
  setConnection: (status) => setState({ connection: status }),
  deployRobot: () => {
    if (state.robots.length >= 40) return;
    setState({ robots: [...state.robots, createRobot(state.robots.length + 1, 'activo')] });
  },
  sendRobotCommand: (id, command) => {
    setState({
      robots: state.robots.map((robot) => {
        if (robot.id !== id) return robot;
        if (command === 'patrullar') return { ...robot, status: 'patrullando' };
        if (command === 'detener') return { ...robot, status: 'activo' };
        return { ...robot, status: 'activo', energy: 100 };
      }),
    });
  },
  trainRobot: (id, task) => {
    setState({
      robots: state.robots.map((robot) => {
        if (robot.id !== id) return robot;
        const skills = {
          ...robot.chip.skills,
          [task]: Math.min(100, robot.chip.skills[task] + Math.round(randomBetween(6, 14))),
        };
        return { ...robot, chip: { ...robot.chip, skills, level: chipLevel(skills) } };
      }),
    });
  },
};

export const appActions = actions;

/**
 * El provider solo arranca la telemetría simulada; el estado vive en el store
 * externo para que también sea accesible desde la escena 3D.
 */
export const AppStateProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const interval = window.setInterval(() => {
      setState({
        stats: {
          ...state.stats,
          efficiency: Math.min(99.9, Math.max(88, Number((state.stats.efficiency + randomBetween(-0.8, 0.8)).toFixed(1)))),
          aiLoad: Math.min(96, Math.max(18, Math.round(state.stats.aiLoad + randomBetween(-4, 4)))),
        },
      });
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return <>{children}</>;
};

export const useAppStore = () => {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const selectedRobot = snapshot.robots.find((robot) => robot.id === snapshot.selectedRobotId) ?? null;

  return { ...snapshot, ...actions, selectedRobot };
};
