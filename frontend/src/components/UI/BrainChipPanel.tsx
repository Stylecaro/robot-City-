import React from 'react';
import { TASK_TYPES, useAppStore, type Robot, type TaskType } from '../../store/AppStore';

const TASK_KEYS = Object.keys(TASK_TYPES) as TaskType[];

/**
 * Chip cerebral del robot: modelo, nivel y dominio aprendido de cada tipo de tarea.
 */
const BrainChipPanel: React.FC<{ robot: Robot }> = ({ robot }) => {
  const { trainRobot } = useAppStore();
  const { chip } = robot;

  return (
    <div className="brain-chip">
      <div className="brain-chip__head">
        <span>CHIP CEREBRAL</span>
        <span className="brain-chip__model">
          {chip.model} · Nv {chip.level}
        </span>
      </div>

      {TASK_KEYS.map((task) => (
        <div className="brain-chip__row" key={task}>
          <span className="brain-chip__task">{TASK_TYPES[task].label}</span>
          <div className="brain-chip__bar">
            <div className="brain-chip__fill" style={{ width: `${chip.skills[task]}%` }} />
          </div>
          <span className="brain-chip__value">{chip.skills[task]}%</span>
          <button
            type="button"
            className="brain-chip__train"
            onClick={() => trainRobot(robot.id, task)}
            disabled={chip.skills[task] >= 100}
            title={`Entrenar ${TASK_TYPES[task].label}`}
            aria-label={`Entrenar ${TASK_TYPES[task].label}`}
          >
            +
          </button>
        </div>
      ))}
    </div>
  );
};

export default BrainChipPanel;
