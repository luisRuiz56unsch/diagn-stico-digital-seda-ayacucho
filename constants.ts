import { Dimension, Question } from './types';

export const QUESTIONS: Question[] = [
  // Estrategia
  {
    id: 's1',
    dimension: Dimension.STRATEGY,
    text: '¿Existe una hoja de ruta de transformación digital formalmente aprobada por la gerencia?',
    description: 'Considera si hay presupuesto asignado y KPIs claros.'
  },
  {
    id: 's2',
    dimension: Dimension.STRATEGY,
    text: '¿La innovación digital es parte de la visión estratégica de SEDA Ayacucho?',
    description: 'Evaluación de cómo la dirección impulsa iniciativas tecnológicas.'
  },
  
  // Cultura
  {
    id: 'c1',
    dimension: Dimension.CULTURE,
    text: '¿El personal cuenta con las competencias digitales necesarias para sus roles?',
    description: 'Capacitación en herramientas digitales, alfabetización de datos.'
  },
  {
    id: 'c2',
    dimension: Dimension.CULTURE,
    text: '¿Existe resistencia al cambio ante la implementación de nuevas tecnologías?',
    description: '1 = Mucha resistencia, 5 = Cultura de adaptación ágil.'
  },

  // Operaciones (Specific to Water Utility)
  {
    id: 'o1',
    dimension: Dimension.OPERATIONS,
    text: '¿Qué nivel de automatización tienen las plantas de tratamiento y redes (SCADA, IoT)?',
    description: 'Monitoreo remoto de presión, caudal y calidad del agua.'
  },
  {
    id: 'o2',
    dimension: Dimension.OPERATIONS,
    text: '¿Están integrados los sistemas comerciales, operacionales y administrativos?',
    description: 'Interoperabilidad entre ERP, GIS y sistemas de facturación.'
  },

  // Datos
  {
    id: 'd1',
    dimension: Dimension.DATA,
    text: '¿Se utilizan datos en tiempo real para la toma de decisiones operativas?',
    description: 'Uso de dashboards para control de fugas o distribución.'
  },
  {
    id: 'd2',
    dimension: Dimension.DATA,
    text: '¿La calidad y gobernanza de los datos de los usuarios y activos está asegurada?',
    description: 'Base de datos unificada, limpia y segura.'
  },

  // Cliente
  {
    id: 'cu1',
    dimension: Dimension.CUSTOMER,
    text: '¿Los usuarios pueden realizar todos sus trámites (pagos, reclamos) de forma 100% digital?',
    description: 'App móvil, oficina virtual, chatbots.'
  },
  {
    id: 'cu2',
    dimension: Dimension.CUSTOMER,
    text: '¿Se mide la satisfacción del cliente en tiempo real tras las interacciones digitales?',
    description: 'Feedback inmediato y multicanal.'
  },
];

export const MAX_SCORE = 5;
export const MIN_SCORE = 1;

export const COLOR_PALETTE = {
  primary: '#0ea5e9', // Sky 500
  secondary: '#0284c7', // Sky 600
  accent: '#f59e0b', // Amber 500
  background: '#f8fafc', // Slate 50
};
