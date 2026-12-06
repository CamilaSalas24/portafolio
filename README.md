# Portafolio UX/UI · Camila Riascos

Sitio estático construido con **Astro + TypeScript** y publicado en **GitHub Pages** mediante **GitHub Actions**.

| | |
| --- | --- |
| Sitio publicado | <https://camilasalas24.github.io/portafolio/> |
| Repositorio | <https://github.com/CamilaSalas24/portafolio> (público, rama `main`) |

> Etapa actual: portada completa (con versión móvil según la referencia de diseño), navegación, plantilla reutilizable de casos de estudio y **dos proyectos demostrativos** (marcados como «Demostración»). Sustitúyelos por casos reales siguiendo la guía de abajo.

---

## 1. Tecnologías

| Tecnología | Uso |
| --- | --- |
| [Astro 5](https://astro.build) | Framework, rutas estáticas, optimización de imágenes |
| TypeScript (modo `strict`) | Tipado de datos, contenido y componentes |
| Astro Content Collections | Gestión de los casos de estudio en Markdown con esquema validado |
| CSS3 con design tokens | `src/styles/tokens.css`, sin frameworks CSS |
| [Lucide](https://lucide.dev) (`@lucide/astro`) | Iconografía (renderizada en el servidor, 0 KB de JS) |
| Fontsource | Fuentes *Plus Jakarta Sans* e *Inter* autoalojadas (sin peticiones a Google) |
| `@astrojs/sitemap` | `sitemap-index.xml` automático |
| GitHub Actions + GitHub Pages | Construcción y publicación automática |

JavaScript en el navegador: solo unos pocos KB (menú móvil, sección activa del menú, animaciones de aparición y puntos del carrusel de proyectos en móvil). No se usa React, Vue, backend ni base de datos.

## 2. Estructura del proyecto

```
.github/workflows/deploy.yml   Publicación automática en GitHub Pages
docs/plantilla-caso-de-estudio.md   Plantilla para nuevos proyectos
public/                        Archivos servidos tal cual (favicon, og-image.png)
scripts/
  generate-icons.mjs           Generador de favicon PNG e imagen para redes
  remove-avatar-bg.cjs         Quita el fondo claro del avatar del Hero
src/
  assets/images/               Imágenes optimizadas por Astro
    hero-avatar.webp           Avatar original (con fondo)
    hero-avatar-cutout.webp    Avatar sin fondo que usa el Hero
    about-placeholder.svg      Foto provisional de «Sobre mí»
  components/
    Header.astro  Hero.astro  Specialties.astro  FeaturedProjects.astro
    ProjectCard.astro  DesignApproach.astro  DesignProcess.astro
    About.astro  Contact.astro  Footer.astro
    case-study/                ExternalLinks, TableOfContents, ProjectPager
    illustrations/HeroAvatar.astro   Avatar SVG provisional anterior (ya no se usa; se puede borrar)
    ui/BrandIcon.astro         Logos de LinkedIn, Behance, GitHub, Figma
  content/projects/            ← Casos de estudio (.md) y sus imágenes
  content.config.ts            Esquema (campos) de los proyectos
  data/
    site.ts                    ← Datos personales, contacto y navegación
    home.ts                    ← Textos de la portada
  layouts/
    MainLayout.astro           <head>, SEO, Open Graph, header y footer
    CaseStudyLayout.astro      Plantilla de caso de estudio
  pages/
    index.astro                Portada
    proyectos/index.astro      Listado de casos
    proyectos/[slug].astro     Página de cada caso
    404.astro  robots.txt.ts
  styles/
    tokens.css                 Design tokens (colores 60-30-10, tipografía, espacios…)
    global.css                 Base, utilidades, botones, accesibilidad
    prose.css                  Estilo del contenido de los casos
  utils/                       Helpers de URL (base de GitHub Pages) y proyectos
```

## 3. Ejecutar en local

Requisitos: **Node.js 20.3 o superior** (o 22+) y npm.

```powershell
npm install
```

```powershell
npm run dev
```

Abre <http://localhost:4321>. Los cambios se ven al guardar.

Construir la versión de producción (incluye la verificación de tipos) y previsualizarla:

```powershell
npm run build
```

```powershell
npm run preview
```

El resultado queda en `dist/`.

> **Nota (OneDrive):** el proyecto está dentro de una carpeta sincronizada con OneDrive. Si `npm run dev` falla con `EPERM … node_modules\.vite`, borra la carpeta `node_modules\.vite` y vuelve a ejecutarlo. Para evitarlo del todo, mueve el proyecto fuera de OneDrive (p. ej. `C:\proyectos\portafolio`).

## 4. Publicar en GitHub Pages

### Configuración actual

| Valor | Configuración |
| --- | --- |
| Repositorio | `CamilaSalas24/portafolio` (público; GitHub Pages gratis requiere repositorio público) |
| Rama publicada | `main` |
| Origen de Pages | **GitHub Actions** (workflow `.github/workflows/deploy.yml`, «Publicar en GitHub Pages») |
| URL | `https://camilasalas24.github.io/portafolio/` |

No hay que editar `astro.config.mjs`: el workflow calcula `SITE_URL` y `BASE_PATH` (`/portafolio`) automáticamente a partir del usuario y del repositorio. Si algún día renombras el repositorio a `camilasalas24.github.io`, el sitio pasará a publicarse en la raíz sin cambiar nada más.

El progreso de cada publicación se ve en la pestaña **Actions** del repositorio. Con [GitHub CLI](https://cli.github.com) instalado también puedes seguirlo desde la terminal:

```powershell
gh run watch
```

### Publicar cambios

Cada `git push` a la rama `main` vuelve a construir y publicar el sitio:

```powershell
git add .
```

```powershell
git commit -m "Describe el cambio"
```

```powershell
git push
```

### Dominio propio (opcional)

1. Crea `public/CNAME` con tu dominio en una sola línea (`tudominio.com`).
2. En **Settings → Secrets and variables → Actions → Variables**, crea `CUSTOM_DOMAIN` con el mismo valor.
3. Configura el DNS según la [guía de GitHub](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site) y escribe el dominio en **Settings → Pages**.

## 5. Actualizar datos personales y enlaces

Todo está en **`src/data/site.ts`**:

```ts
export const contact = {
  email: 'nombre@dominio.com',
  links: [
    { id: 'linkedin', label: 'LinkedIn', value: 'https://www.linkedin.com/in/tu-usuario' },
    { id: 'behance', label: 'Behance', value: 'https://www.behance.net/tu-usuario' },
    { id: 'github', label: 'GitHub', value: 'https://github.com/tu-usuario' },
  ],
};
```

- Un valor vacío (`''`) **no se publica**. En local se ve como «pendiente» para recordarte completarlo.
- Con el correo configurado aparece el botón «Escríbeme» en la sección de contacto.
- `aboutCtaHref` define a dónde lleva «Conóceme mejor» (p. ej. tu LinkedIn o un CV en PDF guardado en `public/cv.pdf` → `'/cv.pdf'`).
- `site.title`, `site.description` y `site.ogImage` controlan el SEO general.

Los textos de la portada (Hero, especialidades, enfoque, proceso, sobre mí, contacto) están en **`src/data/home.ts`**.

## 6. Agregar un caso de estudio

1. Crea la carpeta de imágenes: `src/content/projects/images/<slug>/` y copia allí la portada y demás imágenes (JPG, PNG, WebP o SVG). Astro las convierte a WebP, genera varios tamaños y aplica *lazy loading*.
2. Copia `docs/plantilla-caso-de-estudio.md` a `src/content/projects/<slug>.md`.
3. Rellena la cabecera (`title`, `category`, `description`, `cover`, `coverAlt`, `year`, `role`, `tools`…). Si falta un campo obligatorio o una imagen no existe, `npm run dev`/`npm run build` muestran el error exacto.
4. Escribe el contenido. Cada `## Título` crea una sección numerada y una entrada del índice lateral. **Ninguna sección es obligatoria**: usa solo las que necesite el proyecto.
5. Deja `status: draft` mientras trabajas (se ve en local, no se publica). Cambia a `status: published` para publicarlo.
6. `featured: true` lo muestra en «Proyectos destacados»; `order` define el orden.

No hace falta tocar ningún componente: la tarjeta, la ruta `/proyectos/<slug>/`, el índice, la navegación anterior/siguiente y el sitemap se generan solos.

### Recursos disponibles dentro del Markdown

| Resultado | Cómo escribirlo |
| --- | --- |
| Imagen con pie de foto | `![alt](./images/slug/x.png)` y en la línea siguiente `*Pie de foto*` |
| Hallazgo / cita destacada | `> Texto` |
| Comparación lado a lado | Dos imágenes dentro de `<div class="cs-compare">` (con líneas en blanco alrededor) |
| Rejilla de tarjetas | Párrafos que empiezan con `**Título**` dentro de `<div class="cs-grid">` |
| Tablas, listas, enlaces | Sintaxis Markdown estándar |

### Enlaces a Figma y Behance

Añade `figmaUrl` y/o `behanceUrl` en la cabecera. Los botones «Ver prototipo en Figma» y «Ver proyecto en Behance» aparecen solo si la URL existe, y se abren en una pestaña nueva con `rel="noopener noreferrer"`.

### Eliminar los proyectos demostrativos

Borra `src/content/projects/wallet-digital.md`, `src/content/projects/gestion-solicitudes.md` y las carpetas `images/wallet-digital`, `images/gestion-solicitudes` e `images/_demo`.

## 7. Reemplazar imágenes

| Imagen | Archivo | Cómo reemplazarla |
| --- | --- | --- |
| Avatar del Hero | `src/assets/images/hero-avatar-cutout.webp` (recorte sin fondo de `hero-avatar.webp`) | Ver «Cambiar el avatar del Hero» más abajo. |
| Foto «Sobre mí» | `src/assets/images/about-placeholder.svg` | Copia tu foto en `src/assets/images/` y cambia la línea `import aboutPhoto from …` de `src/components/About.astro`. Actualiza también el texto `alt`. |
| Portadas de proyectos | `src/content/projects/images/<slug>/` | Cambia el campo `cover` del `.md`. Recomendado: 1600×1100 px o más. |
| Favicon | `public/favicon.svg` | Edítalo y ejecuta `node scripts/generate-icons.mjs` para regenerar los PNG. |
| Imagen para redes (Open Graph) | `scripts/og-image.svg` → `public/og-image.png` | Edita el SVG y ejecuta `node scripts/generate-icons.mjs`. Cada caso de estudio usa su portada (si es JPG/PNG/WebP). |

### Cambiar el avatar del Hero

El Hero muestra el avatar **sin fondo**, para que se integre con el fondo oscuro y las formas doradas.

- **Si tu nueva imagen ya tiene fondo transparente** (PNG o WebP, ≈1200 px de ancho): guárdala como `src/assets/images/hero-avatar-cutout.webp` (o cambia el `import avatar from …` en `src/components/Hero.astro`).
- **Si tiene un fondo liso claro**, como la ilustración actual: guárdala como `src/assets/images/hero-avatar.webp` y genera el recorte con:

  ```powershell
  node scripts/remove-avatar-bg.cjs src/assets/images/hero-avatar.webp src/assets/images/hero-avatar-cutout.webp
  ```

  El script quita solo el fondo conectado a los bordes y suaviza el contorno; las formas que estén detrás de la figura (como los arcos negro y dorado) se conservan. Si el fondo no es crema, ajusta `ref` (color del fondo) y `T` (tolerancia) al inicio del script.

Actualiza también el texto `alt` de la imagen en `Hero.astro`.

## 8. Sistema visual

Regla **60 · 30 · 10** definida en `src/styles/tokens.css`:

| Proporción | Color | Uso |
| --- | --- | --- |
| 60 % | `#1C1C1C` | Fondos, navegación, estructura |
| 30 % | `#EDE6D8` | Tarjetas, paneles, contenido de los casos |
| 10 % | `#B58A45` | Botones principales, enlaces, indicadores |

Las variantes (`--color-accent-ink`, `--color-primary-raised`…) son tonos de la misma paleta. `--color-accent-ink` (#7A5826) se usa para texto de acento sobre beige, porque el dorado original no alcanza el contraste AA sobre ese fondo.

Tokens incluidos: tipografía (escala fluida), espaciado, radios, sombras, anchos máximos, breakpoints de referencia (768 / 1024 / 1440), duraciones y estados de foco/hover.

### Diseño responsive de la portada

| Bloque | Móvil (< 768 px) | Tableta (768–1023 px) | Escritorio (≥ 1024 px) |
| --- | --- | --- | --- |
| Hero (`Hero.astro`) | Título a todo el ancho; debajo, descripción y botones a la izquierda y el avatar **al lado**, a la derecha, saliendo un poco por el borde | Igual que en móvil, con botones en fila | Dos columnas: texto a la izquierda, avatar a la derecha |
| Especialidades (`Specialties.astro`) | Tarjeta beige de 3 columnas (icono arriba, texto debajo) superpuesta a la base del Hero | Igual, más amplia | Icono y texto en fila dentro de cada columna |
| Proyectos destacados (`FeaturedProjects.astro`) | Carrusel horizontal con tarjeta compacta (imagen a la izquierda, texto a la derecha, botón circular) y puntos de navegación | Cuadrícula de 2 columnas | Cuadrícula de 2 columnas |

- La superposición de la tarjeta de especialidades sobre el Hero se controla con `--hero-overlap` en `Hero.astro` y el `margin-top` negativo de `Specialties.astro`: si cambias uno, cambia el otro.
- La tarjeta compacta es la variante `variant="compact"` de `ProjectCard.astro`; la página `/proyectos/` usa la tarjeta normal.
- Hay un punto del carrusel por cada proyecto destacado (`featured: true`).

## 9. Accesibilidad, rendimiento y SEO

- HTML semántico, un único `h1` por página, «Saltar al contenido», foco visible, menú móvil con `aria-expanded`, cierre con Escape y foco atrapado.
- Puntos del carrusel como botones con `aria-label` y `aria-current`, área táctil de 24 px; el carrusel también se recorre deslizando.
- Respeta `prefers-reduced-motion` (sin animaciones) y funciona sin JavaScript (el contenido nunca queda oculto).
- Imágenes con `alt`, tamaños responsive, `width/height` (sin saltos de diseño) y *lazy loading*.
- Metadatos por página, Open Graph/Twitter, URL canónica, `sitemap-index.xml`, `robots.txt`, favicon y página 404.
