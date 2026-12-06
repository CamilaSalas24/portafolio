/**
 * ============================================================
 *  CONFIGURACIÓN PERSONAL — edita SOLO este archivo para
 *  actualizar tus datos, enlaces y metadatos del sitio.
 * ============================================================
 *
 * Los enlaces vacíos ('') no se publican: en producción se ocultan
 * y en local (npm run dev) aparecen marcados como "Pendiente".
 */

export interface SocialLink {
  id: 'linkedin' | 'behance' | 'github' | 'email';
  label: string;
  /** URL completa (https://…) o, en el caso del correo, la dirección. */
  value: string;
}

export const site = {
  name: 'Camila Riascos',
  role: 'UX/UI Designer',
  roleEs: 'Diseñadora UX/UI',
  /** Título por defecto de las páginas (pestaña del navegador y buscadores). */
  title: 'Camila Riascos · Diseñadora UX/UI',
  description:
    'Portafolio de Camila Riascos, diseñadora UX/UI. Casos de estudio de experiencias digitales centradas en las personas.',
  lang: 'es',
  locale: 'es_ES',
  /** Imagen para compartir en redes (Open Graph). Ruta dentro de /public. */
  ogImage: '/og-image.png',
  /** Color de la barra del navegador en móviles. */
  themeColor: '#1C1C1C',
} as const;

/** Contacto y redes. Rellena los valores con tus datos reales. */
export const contact = {
  email: '', // p. ej. 'nombre@dominio.com'
  links: [
    { id: 'linkedin', label: 'LinkedIn', value: '' }, // https://www.linkedin.com/in/tu-usuario
    { id: 'behance', label: 'Behance', value: '' }, // https://www.behance.net/tu-usuario
    { id: 'github', label: 'GitHub', value: '' }, // https://github.com/tu-usuario
  ] satisfies SocialLink[],
};

/** Enlace del botón "Conóceme mejor" (p. ej. tu LinkedIn o un CV en PDF dentro de /public). */
export const aboutCtaHref = '/#contacto';

/** Navegación principal (anclas de la página de inicio). */
export const navigation = [
  { label: 'Inicio', href: '/#inicio', section: 'inicio' },
  { label: 'Casos de estudio', href: '/#casos', section: 'casos' },
  { label: 'Sobre mí', href: '/#sobre-mi', section: 'sobre-mi' },
  { label: 'Contacto', href: '/#contacto', section: 'contacto' },
] as const;

/** Devuelve todos los canales de contacto (correo incluido) en un único formato. */
export function getContactChannels(): (SocialLink & { href: string; configured: boolean })[] {
  const email: SocialLink = { id: 'email', label: 'Correo', value: contact.email };
  return [email, ...contact.links].map((link) => ({
    ...link,
    configured: link.value.trim() !== '',
    href: link.id === 'email' ? `mailto:${link.value}` : link.value,
  }));
}
