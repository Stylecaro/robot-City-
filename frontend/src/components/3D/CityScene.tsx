import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, OrbitControls, Sky, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore, type RobotData } from '../../store/AppStore';

const STATUS_LABEL: Record<RobotData['status'], string> = {
  active: 'Activo',
  idle: 'En espera',
  charging: 'Cargando',
};

const BLOCK = 16;
const AVENUE = 8;
const BUILDING_SIZE = 5.4;

const BUILDING_COLORS = ['#5b6ee1', '#7c5cff', '#3ba7c4', '#e16b5b', '#8bc34a', '#c9a227', '#8e9bb3'];

interface BuildingSpec {
  key: string;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}

/**
 * Distribuye los edificios en filas ordenadas: cada manzana recibe una o dos
 * torres alineadas a la cuadrícula, con alturas deterministas.
 */
function useBuildings(): BuildingSpec[] {
  return useMemo(() => {
    const list: BuildingSpec[] = [];

    for (let gx = -3; gx <= 3; gx += 1) {
      for (let gz = -3; gz <= 3; gz += 1) {
        // Las avenidas centrales quedan libres para el tráfico.
        if (gx === 0 || gz === 0) continue;

        const centerX = gx * BLOCK;
        const centerZ = gz * BLOCK;
        const seed = Math.abs(gx * 7 + gz * 13);
        const twin = seed % 3 !== 0;
        const heightA = 8 + (seed % 5) * 5;
        const heightB = 6 + (seed % 4) * 4;

        const slots = twin
          ? [
              { x: centerX - 3.6, z: centerZ, height: heightA },
              { x: centerX + 3.6, z: centerZ, height: heightB },
            ]
          : [{ x: centerX, z: centerZ, height: heightA + 6 }];

        slots.forEach((slot, index) => {
          list.push({
            key: `b-${gx}-${gz}-${index}`,
            position: [slot.x, slot.height / 2, slot.z],
            size: [BUILDING_SIZE, slot.height, BUILDING_SIZE],
            color: BUILDING_COLORS[(seed + index) % BUILDING_COLORS.length],
          });
        });
      }
    }

    return list;
  }, []);
}

const Buildings: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const buildings = useBuildings();

  return (
    <group>
      {buildings.map((building) => (
        <group key={building.key} position={building.position}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={building.size} />
            <meshStandardMaterial
              color={building.color}
              emissive={isNight ? '#ffb457' : '#000000'}
              emissiveIntensity={isNight ? 0.25 : 0}
              roughness={0.55}
              metalness={0.2}
            />
          </mesh>
          {/* Remate en la azotea */}
          <mesh position={[0, building.size[1] / 2 + 0.5, 0]} castShadow>
            <boxGeometry args={[BUILDING_SIZE * 0.45, 1, BUILDING_SIZE * 0.45]} />
            <meshStandardMaterial color="#3d4661" metalness={0.4} roughness={0.6} />
          </mesh>
        </group>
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
          <planeGeometry args={[BLOCK - 3, BLOCK - 3]} />
          <meshStandardMaterial color={isNight ? '#1b2438' : '#aab4c6'} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
};

const Streets: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const asphalt = isNight ? '#0d1220' : '#39415a';

  return (
    <group>
      {/* Avenidas principales */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[130, AVENUE]} />
        <meshStandardMaterial color={asphalt} roughness={1} />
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
    const color = phase === 0 ? '#ff3b30' : phase === 1 ? '#ffcc00' : '#34c759';
    light.current.color.set(color);
    light.current.emissive.set(color);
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

const Robot: React.FC<{ index: number; robot: RobotData }> = ({ index, robot }) => {
  const { id, name, battery, status } = robot;
  const active = status === 'active';
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const pulseState = useRef({ running: false, elapsed: 0 });
  const [infoVisible, setInfoVisible] = useState(false);
  const infoTimer = useRef<number | null>(null);
  const selected = useAppStore((state) => state.selectedRobotId === id);
  const selectRobot = useAppStore((state) => state.selectRobot);
  const paused = useAppStore((state) => state.paused);
  const speed = useAppStore((state) => state.speed);
  const elapsed = useRef(index * 2.4);

  // Reacción visual al tocar el robot: anillo que se expande y ficha flotante.
  const handleSelect = (event: React.MouseEvent) => {
    event.stopPropagation();
    selectRobot(id);
    pulseState.current = { running: true, elapsed: 0 };
    setInfoVisible(true);
    if (infoTimer.current !== null) window.clearTimeout(infoTimer.current);
    infoTimer.current = window.setTimeout(() => setInfoVisible(false), 4500);
  };

  useEffect(
    () => () => {
      if (infoTimer.current !== null) window.clearTimeout(infoTimer.current);
    },
    [],
  );

  const alongX = index % 4 < 2;
  const lane = index % 2 === 0 ? 2.6 : -2.6;
  const velocity = 2 + (index % 3) * 0.7;
  const span = 48;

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

    // Anillo de reacción al hacer clic o tocar
    const ring = pulse.current;
    if (ring) {
      if (pulseState.current.running) {
        pulseState.current.elapsed += delta;
        const progress = Math.min(pulseState.current.elapsed / 0.9, 1);
        pulse.current.scale.setScalar(1 + progress * 2.4);
        (pulse.current.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - progress);
        if (progress >= 1) pulseState.current.running = false;
      }
      pulse.current.visible = pulseState.current.running;
    }
  });

  return (
    <group
      ref={group}
      onClick={handleSelect}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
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
      {/* Anillo de reacción al tocar el robot */}
      <mesh ref={pulse} position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.8, 1, 40]} />
        <meshBasicMaterial color="#2ee6a8" transparent opacity={0.9} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {/* Ficha flotante con información básica */}
      {infoVisible && (
        <Html center position={[0, 3.15, 0]} distanceFactor={16} zIndexRange={[20, 0]}>
          <div className="robot-badge">
            <strong>{name}</strong>
            <span>
              {id} · {STATUS_LABEL[status]} · {battery}%
            </span>
          </div>
        </Html>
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
      {isNight ? (
        <>
          <color attach="background" args={['#070b18']} />
          <Stars radius={220} depth={60} count={1800} factor={4} fade speed={0.6} />
        </>
      ) : (
        <Sky distance={800} sunPosition={[60, 55, -70]} turbidity={6} rayleigh={1.4} mieCoefficient={0.004} />
      )}
      <fog attach="fog" args={[isNight ? '#0a1020' : '#cfe3f2', 100, 260]} />

      <ambientLight intensity={isNight ? 0.4 : 0.65} color={isNight ? '#8fa8ff' : '#ffffff'} />
      <hemisphereLight
        intensity={isNight ? 0.3 : 0.6}
        color={isNight ? '#33406b' : '#dceaff'}
        groundColor={isNight ? '#0a0f1e' : '#7d879c'}
      />
      <directionalLight
        position={[40, 60, 25]}
        intensity={isNight ? 0.5 : 2.1}
        color={isNight ? '#9db6ff' : '#fff4e2'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-camera-near={1}
        shadow-camera-far={220}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={() => selectRobot(null)}>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color={isNight ? '#101728' : '#8b95a8'} roughness={1} />
      </mesh>

      <Streets isNight={isNight} />
      <Sidewalks isNight={isNight} />
      <Buildings isNight={isNight} />

      {[
        [-AVENUE / 2 - 2, 0, -AVENUE / 2 - 2],
        [AVENUE / 2 + 2, 0, -AVENUE / 2 - 2],
        [-AVENUE / 2 - 2, 0, AVENUE / 2 + 2],
        [AVENUE / 2 + 2, 0, AVENUE / 2 + 2],
      ].map((position, i) => (
        <TrafficLight key={`tl-${i}`} position={position as [number, number, number]} offset={i} />
      ))}

      {robots.map((robot, index) => (
        <Robot key={robot.id} index={index} robot={robot} />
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
