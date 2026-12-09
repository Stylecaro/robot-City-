export interface District {
  name: string;
  subtitle: string;
  mono: string;
  accent: string;
}

export const districts: District[] = [
  { name: 'Centro Cuántico', subtitle: 'Núcleo de IA', mono: 'C', accent: '#00d4ff' },
  { name: 'Distrito Industrial', subtitle: 'Fábricas autónomas', mono: 'I', accent: '#ff6b35' },
  { name: 'Arena de Batalla', subtitle: 'Combates de robots', mono: 'A', accent: '#ff4757' },
  { name: 'Mercado de Robots', subtitle: 'Compra, venta y alquiler', mono: 'M', accent: '#00ff88' },
  { name: 'Laboratorio de IA', subtitle: 'Investigación abierta', mono: 'L', accent: '#a55eea' },
  { name: 'Zona Residencial', subtitle: 'Avatares y hogares', mono: 'R', accent: '#4ecdc4' },
  { name: 'Puerto Orbital', subtitle: 'Logística y energía', mono: 'P', accent: '#45b7d1' },
  { name: 'Banco Central', subtitle: 'Economía y tokens', mono: 'B', accent: '#f7931e' },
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

export const researchQuestions: ResearchQuestion[] = [
  {
    title: 'Coherencia en el largo plazo',
    description:
      '¿Mantienen los robots sus metas y valores durante cientos de pasos, o se desvían en cuanto nadie los observa?',
  },
  {
    title: 'Divergencia de comportamiento',
    description:
      '¿Cuánto se diferencian dos modelos de IA cuando reciben la misma ciudad, las mismas reglas y el mismo punto de partida?',
  },
  {
    title: 'Autogobierno sin autoridad',
    description:
      '¿Puede una ciudad escribir, mantener y hacer cumplir sus propias reglas cuando no existe una autoridad externa?',
  },
  {
    title: 'Estructuras sociales emergentes',
    description:
      '¿Qué jerarquías, alianzas e instituciones aparecen solas cuando los robots deben comerciar, competir y cooperar?',
  },
  {
    title: 'La hipótesis de la diversidad',
    description:
      '¿Una población mixta de modelos resuelve mejor los problemas de la ciudad que una población homogénea?',
  },
  {
    title: 'Medir el éxito de la ciudad',
    description:
      '¿Qué significa que una ciudad funcione bien y qué señales nos permiten medirlo en lugar de adivinarlo?',
  },
];
