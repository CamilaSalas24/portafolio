/**
 * Antepone el `base` de Astro (necesario en GitHub Pages: /<repositorio>/)
 * a una ruta interna. Las URL externas, mailto: y anclas puras se devuelven intactas.
 */
export function withBase(path = '/'): string {
  if (/^(?:[a-z]+:|\/\/|#)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

/** true si el enlace sale del sitio (para abrirlo en una pestaña nueva). */
export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
