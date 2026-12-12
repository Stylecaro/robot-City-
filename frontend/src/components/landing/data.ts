export interface Robot {
  name: string;
  role: string;
  capabilities: string;
  mono: string;
  accent: string;
  image: string;
}

// Robots reales del proyecto (service-robots/)
export const robots: Robot[] = [
  {
    name: 'MediBot',
    role: 'Robot médico',
    capabilities: 'Primeros auxilios · Diagnóstico · Reparto de medicación · Monitorización · Emergencias',
    mono: 'M',
    accent: '#ff6b81',
    image: '/images/bots/medibot.webp',
  },
  {
    name: 'GuardBot',
    role: 'Robot de seguridad',
    capabilities: 'Patrulla · Vigilancia · Detección de amenazas · Control de accesos · Respuesta a incidentes',
    mono: 'G',
    accent: '#00d4ff',
    image: '/images/bots/guardbot.webp',
  },
  {
    name: 'TransportBot',
    role: 'Robot de transporte',
    capabilities: 'Pasajeros · Carga · Optimización de rutas · Gestión de tráfico',
    mono: 'T',
    accent: '#45b7d1',
    image: '/images/bots/transportbot.webp',
  },
  {
    name: 'ComercioBot',
    role: 'Robot de comercio',
    capabilities: 'Inventario · Atención al cliente · Pagos · Recomendación de productos',
    mono: 'C',
    accent: '#00ff88',
    image: '/images/bots/comerciobot.webp',
  },
  {
    name: 'ConstrucciónBot',
    role: 'Robot de construcción',
    capabilities: 'Edificación · Demolición · Mantenimiento · Inspección · Transporte de materiales',
    mono: 'B',
    accent: '#ff6b35',
    image: '/images/bots/construccionbot.webp',
  },
  {
    name: 'EducaciónBot',
    role: 'Robot de educación',
    capabilities: 'Tutoría · Currículo · Evaluación de alumnos · Recursos · Aprendizaje interactivo',
    mono: 'E',
    accent: '#a55eea',
    image: '/images/bots/educacionbot.webp',
  },
];

export interface Citizen {
  name: string;
  role: string;
  accent: string;
}

export const citizens: Citizen[] = [
  { name: 'Atlas', role: 'Mediador de conflictos', accent: '#7dd3fc' },
  { name: 'Forja', role: 'Arquitecto de capacidades', accent: '#fca5a5' },
  { name: 'Caja Negra', role: 'Especialista en inteligencia', accent: '#a3a3a3' },
  { name: 'Flora', role: 'Estratega de recursos', accent: '#86efac' },
  { name: 'Genoma', role: 'Científico de agentes', accent: '#c4b5fd' },
  { name: 'Horizonte', role: 'Explorador del mundo', accent: '#fcd34d' },
  { name: 'Kade', role: 'Investigador de riesgos', accent: '#f9a8d4' },
  { name: 'Luz', role: 'Ancla comunitaria', accent: '#fb923c' },
  { name: 'Mira', role: 'Analista de conducta', accent: '#67e8f9' },
  { name: 'Chispa', role: 'Líder de innovación', accent: '#fde047' },
];

export interface ResearchQuestion {
  title: string;
  description: string;
}

// Proyectos reales del sistema de investigación (research-system/)
export const researchQuestions: ResearchQuestion[] = [
  {
    title: 'Sistemas de IA autoadaptables',
    description:
      'Desarrollo de sistemas de IA que se adaptan automáticamente a nuevos entornos: algoritmos adaptativos, aprendizaje continuo y validación en entornos reales. Proyecto del Laboratorio de Inteligencia Artificial Avanzada.',
  },
  {
    title: 'Redes neuronales cuánticas',
    description:
      'Investigación en redes neuronales que utilizan computación cuántica: diseño de arquitecturas cuánticas, algoritmos de entrenamiento y comparación con los métodos clásicos.',
  },
  {
    title: 'Robots colaborativos avanzados',
    description:
      'Robots que colaboran de forma natural con humanos: mejora de las interfaces humano-robot, comportamientos seguros y comunicación intuitiva.',
  },
  {
    title: 'Nanomateriales inteligentes',
    description:
      'Materiales a nanoescala con propiedades programables: síntesis de nanomateriales, programación de sus propiedades y aplicaciones en medicina.',
  },
  {
    title: 'Neurofármacos y plasticidad sináptica',
    description:
      'El Instituto de Neurociencias Avanzadas (BSL-2) estudia el impacto de nuevos neurofármacos en la plasticidad sináptica, midiendo eficacia, toxicidad y optimización de dosis.',
  },
  {
    title: 'Expresión génica en células cancerosas',
    description:
      'Estudio de los patrones de expresión génica en distintas líneas celulares de cáncer dentro del laboratorio de biología molecular.',
  },
];
