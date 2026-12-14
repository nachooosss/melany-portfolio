/**
 * Metadatos por ruta (título, descripción, URL canónica, imagen social).
 * Se usan en el navegador (App.tsx) y en el build (vite.config.ts genera
 * un HTML por proyecto para que buscadores y redes vean los datos correctos
 * sin ejecutar JavaScript).
 */
import { nombreDe, proyectos, sitio, type Proyecto } from './data/proyectos'
import { dimensiones } from './data/dimensiones'

export const SITE_URL = 'https://melany-portfolio-indol.vercel.app'

export type Meta = {
  title: string
  description: string
  /** Ruta sin dominio, p. ej. "/" o "/proyectos/estampa". */
  path: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  /** Imagen crítica de la vista (para <link rel=preload>). */
  preload: string
}

const DESCRIPCION_HOME =
  'Portafolio de interiores de Melany Santiesteban, Panamá. Proyectos comerciales, gastronómicos y residenciales: concepto, perspectivas y documentación técnica.'

export function metaPara(p?: Proyecto): Meta {
  if (!p) {
    return {
      title: `${sitio.nombre} — Portafolio de interiores`,
      description: DESCRIPCION_HOME,
      path: '/',
      image: `${SITE_URL}/og-image.webp`,
      imageAlt: `${sitio.nombre} — Portafolio de interiores · Panamá`,
      imageWidth: 1200,
      imageHeight: 630,
      preload: sitio.retrato,
    }
  }
  const [w, h] = dimensiones[p.portada] ?? [1200, 630]
  return {
    title: `${nombreDe(p)} — ${sitio.nombre}`,
    description: `${p.sub} ${p.intro}`,
    path: `/proyectos/${p.slug}`,
    image: `${SITE_URL}${p.portada}`,
    imageAlt: `${nombreDe(p)} — ${p.hero.caption.replace(/^\d+\s*\/\s*/, '')}`,
    imageWidth: w,
    imageHeight: h,
    preload: p.hero.src,
  }
}

/** Todas las rutas con su meta (para el build). */
export const rutas = () => proyectos.map((p) => ({ slug: p.slug, meta: metaPara(p) }))

const url = (m: Meta) => SITE_URL + (m.path === '/' ? '/' : m.path)

/** Aplica la meta al documento actual (navegación en el cliente). */
export function aplicarMeta(m: Meta) {
  document.title = m.title
  const set = (sel: string, attr: string, value: string) =>
    document.querySelectorAll(sel).forEach((el) => el.setAttribute(attr, value))
  set('meta[name="description"]', 'content', m.description)
  set('link[rel="canonical"]', 'href', url(m))
  set('link[rel="alternate"][hreflang]', 'href', url(m))
  set('meta[property="og:url"]', 'content', url(m))
  set('meta[property="og:title"], meta[name="twitter:title"]', 'content', m.title)
  set('meta[property="og:description"], meta[name="twitter:description"]', 'content', m.description)
  set('meta[property="og:image"], meta[property="og:image:secure_url"], meta[name="twitter:image"]', 'content', m.image)
  set('meta[property="og:image:alt"], meta[name="twitter:image:alt"]', 'content', m.imageAlt)
  set('meta[property="og:image:width"]', 'content', String(m.imageWidth))
  set('meta[property="og:image:height"]', 'content', String(m.imageHeight))
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Aplica la meta a un HTML (texto) — usado al generar los HTML por proyecto. */
export function metaEnHtml(html: string, m: Meta): string {
  const attr = (re: RegExp, value: string) => {
    html = html.replace(re, (_tag, pre: string, post: string) => `${pre}${esc(value)}${post}`)
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
  attr(/(<meta name="description" content=")[^"]*(")/g, m.description)
  attr(/(<link rel="canonical" href=")[^"]*(")/g, url(m))
  attr(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*(")/g, url(m))
  attr(/(<meta property="og:url" content=")[^"]*(")/g, url(m))
  attr(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")/g, m.title)
  attr(/(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*(")/g, m.description)
  attr(/(<meta (?:property="og:image"|property="og:image:secure_url"|name="twitter:image") content=")[^"]*(")/g, m.image)
  attr(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*(")/g, m.imageAlt)
  attr(/(<meta property="og:image:width" content=")[^"]*(")/g, String(m.imageWidth))
  attr(/(<meta property="og:image:height" content=")[^"]*(")/g, String(m.imageHeight))
  attr(/(<link rel="preload" as="image" href=")[^"]*(")/, m.preload)
  return html
}
