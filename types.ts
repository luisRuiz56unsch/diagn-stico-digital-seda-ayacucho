export enum Dimension {
  STRATEGY = 'Estrategia y Liderazgo',
  CULTURE = 'Cultura y Personas',
  OPERATIONS = 'Operaciones y Tecnología',
  DATA = 'Datos y Analítica',
  CUSTOMER = 'Experiencia del Cliente',
}

export interface Question {
  id: string;
  dimension: Dimension;
  text: string;
  description?: string;
}

export interface Answer {
  questionId: string;
  value: number; // 1 to 5
}

export interface MaturityResult {
  totalScore: number; // Average 1-5
  dimensionScores: Record<Dimension, number>;
  level: MaturityLevel;
}

export enum MaturityLevel {
  INITIAL = 'Inicial (Ad-Hoc)',
  DEVELOPING = 'En Desarrollo',
  DEFINED = 'Definido',
  MANAGED = 'Gestionado',
  OPTIMIZED = 'Optimizado (Líder Digital)',
}

export interface AiRecommendation {
  summary: string;
  quickWins: string[];
  strategicRoadmap: string[];
  risks: string[];
}
