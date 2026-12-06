/**
 * Textos de la página de inicio.
 * Separados de los componentes para poder editarlos sin tocar el diseño.
 */
import Users from '@lucide/astro/icons/users';
import Layers from '@lucide/astro/icons/layers';
import Monitor from '@lucide/astro/icons/monitor';
import Search from '@lucide/astro/icons/search';
import Lightbulb from '@lucide/astro/icons/lightbulb';
import PenTool from '@lucide/astro/icons/pen-tool';
import ChartColumn from '@lucide/astro/icons/chart-column';

export const hero = {
  eyebrow: 'UX/UI Designer',
  title: 'Diseño experiencias digitales centradas en las personas',
  description:
    'Convierto necesidades de usuarios y objetivos de negocio en soluciones digitales simples, útiles y con impacto.',
  primaryCta: { label: 'Ver casos de estudio', href: '/#casos' },
  secondaryCta: { label: 'Sobre mí', href: '/#sobre-mi' },
};

export const specialties = [
  { title: 'Investigación de usuarios', icon: Users },
  { title: 'Diseño de experiencia (UX)', icon: Layers },
  { title: 'Diseño de interfaces (UI)', icon: Monitor },
];

export const featured = {
  eyebrow: 'Casos de estudio',
  title: 'Proyectos destacados',
  description: 'Una selección de experiencias digitales diseñadas para resolver problemas reales.',
};

export const approach = {
  eyebrow: 'Mi enfoque',
  title: 'Diseño con propósito',
  description:
    'Combino investigación, diseño y validación para crear soluciones que generen valor real en las personas y en el negocio.',
  pillars: [
    { title: 'Personas', detail: 'Necesidades' },
    { title: 'Negocio', detail: 'Estrategia' },
    { title: 'Producto', detail: 'Experiencia' },
  ],
};

export const process = {
  eyebrow: 'Mi proceso',
  title: 'De la necesidad al impacto',
  steps: [
    { title: 'Descubrir', description: 'Entender el contexto y a las personas.', icon: Search },
    { title: 'Definir', description: 'Identificar el problema y la oportunidad.', icon: Lightbulb },
    { title: 'Diseñar', description: 'Idear y materializar la solución.', icon: PenTool },
    { title: 'Validar', description: 'Probar, iterar y medir el impacto.', icon: ChartColumn },
  ],
};

export const about = {
  eyebrow: 'Sobre mí',
  title: 'Diseñadora UX/UI apasionada por resolver problemas reales',
  description:
    'Me interesa crear experiencias digitales accesibles, intuitivas y con impacto, a través de un enfoque humano, estratégico y colaborativo.',
  cta: 'Conóceme mejor',
};

export const contactSection = {
  title: '¿Hablemos de un proyecto?',
  description:
    'Estoy abierta a nuevas oportunidades, colaboraciones o simplemente a conversar sobre diseño.',
};
