import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ROBOT_TYPES, useAppStore, type Robot, type TaskSkills, type TaskType } from '../../store/AppStore';
import PostFX from './PostFX';

/**
 * Escena 3D de la Ciudad Robot: terreno, edificios con contorno neón,
 * torre central del núcleo de IA y robots autónomos que patrullan.
 */

const BUILDING_COLORS = ['#16233f', '#1b2b4a', '#132a45', '#1d2340', '#20304f', '#101f38'];
const CITY_RADIUS = 38;

// Los robots se dibujan ampliados y con un área de clic todavía mayor que su
// cuerpo, para poder seleccionarlos sin apuntar al píxel exacto.
const ROBOT_SCALE = 1.9;
const ROBOT_BASE_Y = 1.55;
const ROBOT_HIT_RADIUS = 2.2;

// El cerebro del robot brilla con el color de la tarea que mejor ha aprendido.
const TASK_COLORS: Record<TaskType, string> = {
  patrullaje: '#00d4ff',
  reparacion: '#ffb020',
  logistica: '#9d7bff',
  analisis: '#3ddc84',
};

const dominantTask = (skills: TaskSkills): TaskType =>
  (Object.keys(skills) as TaskType[]).reduce(
    (best, task) => (skills[task] > skills[best] ? task : best),
    'patrullaje' as TaskType,
  );

interface BuildingData {
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  color: string;
  phase: number;
}

// Generador pseudoaleatorio con semilla: la ciudad es siempre la misma.
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const createCityLayout = (): BuildingData[] => {
  const random = mulberry32(20261208);
  const buildings: BuildingData[] = [];
  let attempts = 0;

  while (buildings.length < 24 && attempts < 500) {
    attempts += 1;
    const angle = random() * Math.PI * 2;
    const radius = 13 + random() * 25;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    if (buildings.some((building) => Math.hypot(building.x - x, building.z - z) < 7.5)) continue;

    buildings.push({
      x,
      z,
      width: 2.4 + random() * 3.2,
      depth: 2.4 + random() * 3.2,
      height: 3 + random() * 13,
      color: BUILDING_COLORS[Math.floor(random() * BUILDING_COLORS.length)],
      phase: random() * Math.PI * 2,
    });
  }

  return buildings;
};

const Building: React.FC<{ data: BuildingData }> = ({ data }) => {
  const groupRef = useRef<THREE.Group>(null);
  const { x, z, width, depth, height, color, phase } = data;

  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, depth)),
    [width, height, depth],
  );

  const floors = Math.max(2, Math.floor(height / 2.4));

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7 + phase) * 0.15;
  });

  return (
    <group position={[x, 0, z]}>
      <group ref={groupRef}>
        <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[width, height, depth]} />
          <meshLambertMaterial color={color} emissive="#04101f" emissiveIntensity={0.7} />
        </mesh>

        <lineSegments position={[0, height / 2, 0]} geometry={edges}>
          <lineBasicMaterial color="#00d4ff" transparent opacity={0.4} />
        </lineSegments>

        {Array.from({ length: floors }).map((_, index) => (
          <mesh key={index} position={[0, ((index + 0.6) * height) / floors, 0]}>
            <boxGeometry args={[width * 0.72, 0.14, depth + 0.08]} />
            <meshBasicMaterial color="#8fefff" transparent opacity={index % 2 === 0 ? 0.34 : 0.14} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const CentralTower: React.FC = () => {
  const ringOuter = useRef<THREE.Mesh>(null);
  const ringInner = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringOuter.current) ringOuter.current.rotation.z += delta * 0.5;
    if (ringInner.current) ringInner.current.rotation.x += delta * 0.35;
  });

  return (
    <group>
      <mesh position={[0, 15, 0]} castShadow>
        <cylinderGeometry args={[3, 5, 30, 8]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#0055aa"
          emissiveIntensity={0.45}
          transparent
          opacity={0.92}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>

      <mesh ref={ringOuter} position={[0, 24, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6, 0.22, 8, 44]} />
        <meshBasicMaterial color="#8fefff" />
      </mesh>

      <mesh ref={ringInner} position={[0, 17, 0]}>
        <torusGeometry args={[7.6, 0.14, 8, 48]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.7} />
      </mesh>

      <pointLight position={[0, 30, 0]} color="#00d4ff" intensity={2.2} distance={48} />

      <Html position={[0, 33.5, 0]} center distanceFactor={30} style={{ pointerEvents: 'none' }}>
        <div className="city-core-label">NÚCLEO IA</div>
      </Html>
    </group>
  );
};

const Robot3D: React.FC<{ robot: Robot; selected: boolean; onSelect: (id: string) => void }> = ({
  robot,
  selected,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const heading = useRef(Math.random() * Math.PI * 2);
  const speed = useRef(1.4 + Math.random() * 1.6);
  const brainRef = useRef<THREE.Group>(null);
  const brainMaterial = useRef<THREE.MeshStandardMaterial>(null);

  const { color, label } = ROBOT_TYPES[robot.type];
  const brainColor = TASK_COLORS[dominantTask(robot.chip.skills)];
  const statusColor =
    robot.status === 'patrullando'
      ? '#ffd166'
      : robot.status === 'cargando'
        ? '#8fefff'
        : robot.status === 'reparacion'
          ? '#ff5c5c'
          : '#3ddc84';

  useLayoutEffect(() => {
    const [x, , z] = robot.position;
    groupRef.current?.position.set(x, ROBOT_BASE_Y, z);
  }, [robot.position]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const clock = state.clock.elapsedTime;

    if (robot.status !== 'cargando' && robot.status !== 'reparacion') {
      const multiplier = robot.status === 'patrullando' ? 1.8 : 1;
      group.position.x += Math.cos(heading.current) * speed.current * delta * multiplier;
      group.position.z += Math.sin(heading.current) * speed.current * delta * multiplier;

      if (Math.abs(group.position.x) > CITY_RADIUS) {
        group.position.x = Math.sign(group.position.x) * CITY_RADIUS;
        heading.current = Math.PI - heading.current;
      }
      if (Math.abs(group.position.z) > CITY_RADIUS) {
        group.position.z = Math.sign(group.position.z) * CITY_RADIUS;
        heading.current = -heading.current;
      }
      if (Math.random() < 0.012) heading.current += (Math.random() - 0.5) * 0.9;

      group.rotation.y = -heading.current + Math.PI / 2;
    }

    group.position.y = ROBOT_BASE_Y + Math.sin(clock * 2.4 + speed.current) * 0.08;

    // El cerebro gira despacio y late como un núcleo cognitivo activo.
    if (brainRef.current) {
      brainRef.current.rotation.y += delta * 0.9;
      brainRef.current.rotation.x += delta * 0.35;
    }
    if (brainMaterial.current) {
      brainMaterial.current.emissiveIntensity = 1.1 + Math.sin(clock * 3 + speed.current) * 0.35;
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(robot.id);
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
      }}
    >
      {/* Área de clic: invisible pero mucho más grande que el robot */}
      <mesh position={[0, 1.1, 0]}>
        <sphereGeometry args={[ROBOT_HIT_RADIUS, 10, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <group scale={ROBOT_SCALE}>
        <mesh castShadow>
          <capsuleGeometry args={[0.3, 1, 4, 12]} />
          <meshStandardMaterial color="#e8f4ff" metalness={0.75} roughness={0.22} />
        </mesh>

        <mesh position={[0, 0.8, 0]} castShadow>
          <sphereGeometry args={[0.26, 20, 20]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} roughness={0.25} />
        </mesh>

        <mesh position={[0, 1.16, 0]}>
          <sphereGeometry args={[0.08, 10, 10]} />
          <meshBasicMaterial color={statusColor} />
        </mesh>

        {/* Cerebro: núcleo cognitivo del chip, brilla con su tarea dominante */}
        <group ref={brainRef} position={[0, 1.62, 0]}>
          <mesh>
            <icosahedronGeometry args={[0.3, 1]} />
            <meshStandardMaterial
              ref={brainMaterial}
              color={brainColor}
              emissive={brainColor}
              emissiveIntensity={1.2}
              roughness={0.3}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh scale={1.4}>
            <icosahedronGeometry args={[0.3, 0]} />
            <meshBasicMaterial color={brainColor} wireframe transparent opacity={0.5} />
          </mesh>
        </group>
      </group>

      {selected && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -ROBOT_BASE_Y + 0.04, 0]}>
            <ringGeometry args={[1.35, 1.6, 44]} />
            <meshBasicMaterial color={color} transparent opacity={0.85} side={THREE.DoubleSide} />
          </mesh>
          <Html position={[0, 4, 0]} center distanceFactor={16} style={{ pointerEvents: 'none' }}>
            <div className="robot-3d-label">
              <strong>{robot.id}</strong>
              <span>{label}</span>
              <span>{robot.energy}% energía</span>
              <span>
                Chip {robot.chip.model} · Nv {robot.chip.level}
              </span>
            </div>
          </Html>
        </>
      )}
    </group>
  );
};

const Robots: React.FC = () => {
  const { robots, selectedRobotId, selectRobot } = useAppStore();

  return (
    <>
      {robots.map((robot) => (
        <Robot3D
          key={robot.id}
          robot={robot}
          selected={robot.id === selectedRobotId}
          onSelect={selectRobot}
        />
      ))}
    </>
  );
};

const CameraRig: React.FC = () => {
  const { cameraMode, zoom, rotation } = useAppStore();
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  // Vista: aérea o a pie de calle
  useEffect(() => {
    if (cameraMode === 'aerial') {
      camera.position.set(34, 26, 34);
    } else {
      camera.position.set(9, 3.2, 12);
    }
    camera.lookAt(0, 2, 0);
    controlsRef.current?.target.set(0, 2, 0);
    controlsRef.current?.update();
  }, [cameraMode, camera]);

  // Zoom: distancia al centro de la ciudad
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const offset = camera.position.clone().sub(controls.target).setLength(14 + zoom * 5);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }, [zoom, camera]);

  // Rotación: ángulo orbital alrededor del centro
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const angle = (rotation * Math.PI) / 180;
    const offset = camera.position.clone().sub(controls.target);
    const radius = Math.hypot(offset.x, offset.z) || 30;
    offset.x = Math.cos(angle) * radius;
    offset.z = Math.sin(angle) * radius;
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }, [rotation, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      minDistance={8}
      maxDistance={130}
      maxPolarAngle={Math.PI / 2.15}
      autoRotate
      autoRotateSpeed={0.25}
    />
  );
};

const CityScene: React.FC = () => {
  const buildings = useMemo(createCityLayout, []);
  const { selectRobot } = useAppStore();

  return (
    <>
      <color attach="background" args={['#0a0a1a']} />
      <fog attach="fog" args={['#12122a', 60, 200]} />

      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#2a5cff', '#0a0a1a', 0.35]} />
      <directionalLight
        position={[24, 34, 18]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
      />
      <pointLight position={[-22, 16, -22]} color="#00d4ff" intensity={1.2} distance={60} />
      <pointLight position={[22, 16, -22]} color="#ff6b35" intensity={1} distance={60} />

      <CameraRig />

      {/* Terreno */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onClick={() => selectRobot(null)}>
        <planeGeometry args={[130, 130]} />
        <meshLambertMaterial color="#0b1224" />
      </mesh>
      <gridHelper args={[130, 32, '#00d4ff', '#123a5a']} position={[0, 0.02, 0]} />

      {buildings.map((building, index) => (
        <Building key={index} data={building} />
      ))}

      <CentralTower />
      <Robots />

      <PostFX />
    </>
  );
};

export default CityScene;
