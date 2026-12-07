import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '../../store/AppStore';

const BLOCK = 14;
const AVENUE = 7;

const BUILDING_COLORS = ['#5b6ee1', '#7c5cff', '#3ba7c4', '#e16b5b', '#8bc34a', '#c9a227', '#8e9bb3'];

interface BuildingSpec {
  key: string;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}

/** Genera la manzana de edificios de forma determinista (misma ciudad en cada carga). */
function useBuildings(): BuildingSpec[] {
  return useMemo(() => {
    const list: BuildingSpec[] = [];
    let seed = 7;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    for (let gx = -3; gx <= 3; gx += 1) {
      for (let gz = -3; gz <= 3; gz += 1) {
        // Las avenidas centrales quedan libres para el tráfico.
        if (gx === 0 || gz === 0) continue;

        const centerX = gx * BLOCK;
        const centerZ = gz * BLOCK;
        const count = 1 + Math.floor(random() * 2);

        for (let i = 0; i < count; i += 1) {
          const width = 4 + random() * 4;
          const depth = 4 + random() * 4;
          const height = 6 + random() * 22;

          list.push({
            key: `b-${gx}-${gz}-${i}`,
            position: [
              centerX + (random() - 0.5) * 6,
              height / 2,
              centerZ + (random() - 0.5) * 6,
            ],
            size: [width, height, depth],
            color: BUILDING_COLORS[Math.floor(random() * BUILDING_COLORS.length)],
          });
        }
      }
    }

    return list;
  }, []);
}

const Buildings: React.FC = () => {
  const buildings = useBuildings();

  return (
    <group>
      {buildings.map((building) => (
        <mesh key={building.key} position={building.position} castShadow receiveShadow>
          <boxGeometry args={building.size} />
          <meshStandardMaterial
            color={building.color}
            roughness={0.7}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

const Sidewalks: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const plates = useMemo(() => {
    const list: { key: string; x: number; z: number }[] = [];
    for (let gx = -3; gx <= 3; gx += 1) {
      for (let gz = -3; gz <= 3; gz += 1) {
        if (gx === 0 || gz === 0) continue;
        list.push({ key: `s-${gx}-${gz}`, x: gx * BLOCK, z: gz * BLOCK });
      }
    }
    return list;
  }, []);

  return (
    <group>
      {plates.map((plate) => (
        <mesh
          key={plate.key}
          position={[plate.x, 0.06, plate.z]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[BLOCK - 4, BLOCK - 4]} />
          <meshStandardMaterial color={isNight ? '#1b2438' : '#9aa5bb'} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
};

const Streets: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  return (
    <group>
      {/* Avenidas principales */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, AVENUE]} />
        <meshStandardMaterial color={isNight ? '#0d1220' : '#2b3345'} roughness={1} />
      </mesh>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[AVENUE, 120]} />
        <meshStandardMaterial color={isNight ? '#0d1220' : '#2b3345'} roughness={1} />
      </mesh>
      {/* Línea central de la avenida */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[110, 0.35]} />
        <meshBasicMaterial color="#f0c419" />
      </mesh>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.35, 110]} />
        <meshBasicMaterial color="#f0c419" />
      </mesh>
    </group>
  );
};

const TrafficLight: React.FC<{ position: [number, number, number]; offset: number }> = ({
  position,
  offset,
}) => {
  const light = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!light.current) return;
    const phase = Math.floor((state.clock.elapsedTime + offset) / 3) % 3;
    light.current.color.set(phase === 0 ? '#ff3b30' : phase === 1 ? '#ffcc00' : '#34c759');
  });

  return (
    <group position={position}>
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 4, 8]} />
        <meshStandardMaterial color="#2b3245" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 4.2, 0]}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial ref={light} color="#34c759" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
};

const Robot: React.FC<{ index: number; name: string; id: string; active: boolean }> = ({
  index,
  id,
  active,
}) => {
  const group = useRef<THREE.Group>(null);
  const selected = useAppStore((state) => state.selectedRobotId === id);
  const selectRobot = useAppStore((state) => state.selectRobot);
  const paused = useAppStore((state) => state.paused);
  const speed = useAppStore((state) => state.speed);
  const elapsed = useRef(index * 2.4);

  const alongX = index % 4 < 2;
  const lane = index % 2 === 0 ? 2.4 : -2.4;
  const velocity = 2 + (index % 3) * 0.7;
  const span = 44;

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;

    if (!paused) elapsed.current += delta * velocity * speed;

    const cycle = span * 2;
    const travelled = ((elapsed.current % cycle) + cycle) % cycle;
    const forward = travelled < span;
    const distance = forward ? -span + travelled : span - (travelled - span);

    if (alongX) {
      node.position.set(distance, 0, lane);
      node.rotation.y = forward ? Math.PI / 2 : -Math.PI / 2;
    } else {
      node.position.set(lane, 0, distance);
      node.rotation.y = forward ? 0 : Math.PI;
    }

    // Balanceo al caminar
    node.position.y = Math.abs(Math.sin(state.clock.elapsedTime * 4 + index)) * 0.08;
  });

  return (
    <group
      ref={group}
      onClick={(event) => {
        event.stopPropagation();
        selectRobot(id);
      }}
    >
      {/* Piernas */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.5, 0.7, 0.4]} />
        <meshStandardMaterial color="#37415c" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <capsuleGeometry args={[0.38, 0.7, 8, 16]} />
        <meshStandardMaterial
          color={active ? '#e8eefc' : '#9aa4bb'}
          metalness={0.6}
          roughness={0.35}
        />
      </mesh>
      {/* Cabeza */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <sphereGeometry args={[0.34, 20, 20]} />
        <meshStandardMaterial color="#dfe7f7" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Visor */}
      <mesh position={[0, 1.87, 0.3]}>
        <boxGeometry args={[0.4, 0.12, 0.08]} />
        <meshStandardMaterial
          color={selected ? '#00e5ff' : '#2ee6a8'}
          emissive={selected ? '#00e5ff' : '#2ee6a8'}
          emissiveIntensity={selected ? 2.2 : 1.1}
        />
      </mesh>
      {/* Antena */}
      <mesh position={[0, 2.3, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.35, 6]} />
        <meshStandardMaterial color="#8892a8" metalness={0.8} roughness={0.3} />
      </mesh>
      {selected && (
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.75, 0.95, 32]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.85} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
};

const Vehicle: React.FC<{ index: number }> = ({ index }) => {
  const group = useRef<THREE.Group>(null);
  const paused = useAppStore((state) => state.paused);
  const speed = useAppStore((state) => state.speed);
  const elapsed = useRef(index * 7.5);
  const alongX = index % 2 === 0;
  const lane = index % 2 === 0 ? -3.4 : 3.4;
  const velocity = 7 + (index % 3);
  const span = 48;

  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;
    if (!paused) elapsed.current += delta * velocity * speed;

    const cycle = span * 2;
    const travelled = ((elapsed.current % cycle) + cycle) % cycle;
    const forward = travelled < span;
    const distance = forward ? -span + travelled : span - (travelled - span);

    if (alongX) {
      node.position.set(distance, 0.4, lane);
      node.rotation.y = forward ? Math.PI / 2 : -Math.PI / 2;
    } else {
      node.position.set(lane, 0.4, distance);
      node.rotation.y = forward ? 0 : Math.PI;
    }
  });

  const color = ['#f2c14e', '#5ad1e6', '#ef6f6c', '#a3e07a'][index % 4];

  return (
    <group ref={group}>
      <mesh castShadow>
        <boxGeometry args={[1.2, 0.55, 2.4]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.42, -0.2]} castShadow>
        <boxGeometry args={[1, 0.4, 1.2]} />
        <meshStandardMaterial color="#dbe6f7" metalness={0.4} roughness={0.2} />
      </mesh>
    </group>
  );
};

/** Escena 3D principal de la Ciudad Robot. */
const CityScene: React.FC = () => {
  const timeOfDay = useAppStore((state) => state.timeOfDay);
  const robots = useAppStore((state) => state.robots);
  const selectRobot = useAppStore((state) => state.selectRobot);
  const isNight = timeOfDay === 'night';

  return (
    <>
      <color attach="background" args={[isNight ? '#070b18' : '#87CEEB']} />
      <fog attach="fog" args={[isNight ? '#070b18' : '#a9d6ef', 70, 190]} />

      <ambientLight intensity={isNight ? 0.35 : 0.75} color={isNight ? '#7f9cff' : '#ffffff'} />
      <hemisphereLight
        intensity={isNight ? 0.25 : 0.5}
        color={isNight ? '#2b3a6b' : '#cfe8ff'}
        groundColor={isNight ? '#0a0f1e' : '#4b5675'}
      />
      <directionalLight
        position={[28, 42, 18]}
        intensity={isNight ? 0.4 : 1.6}
        color={isNight ? '#8fb0ff' : '#fff6e0'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onClick={() => selectRobot(null)}
      >
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color={isNight ? '#121a2e' : '#7f8aa3'} roughness={1} />
      </mesh>

      <Streets isNight={isNight} />
      <Sidewalks isNight={isNight} />
      <Buildings />

      {[
        [-AVENUE / 2 - 2, 0, -AVENUE / 2 - 2],
        [AVENUE / 2 + 2, 0, -AVENUE / 2 - 2],
        [-AVENUE / 2 - 2, 0, AVENUE / 2 + 2],
        [AVENUE / 2 + 2, 0, AVENUE / 2 + 2],
      ].map((position, i) => (
        <TrafficLight key={`tl-${i}`} position={position as [number, number, number]} offset={i} />
      ))}

      {robots.map((robot, index) => (
        <Robot
          key={robot.id}
          index={index}
          id={robot.id}
          name={robot.name}
          active={robot.status === 'active'}
        />
      ))}

      {[0, 1, 2, 3].map((index) => (
        <Vehicle key={`vehicle-${index}`} index={index} />
      ))}

      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        target={[0, 2, 0]}
        minDistance={14}
        maxDistance={110}
        maxPolarAngle={Math.PI / 2.15}
      />
    </>
  );
};

export default CityScene;
