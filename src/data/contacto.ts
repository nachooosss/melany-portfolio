/**
 * Canales de contacto — única fuente para la sección Contacto,
 * el menú lateral de acceso rápido y el footer.
 */

export type CanalId = 'whatsapp' | 'email' | 'telefono' | 'instagram' | 'linkedin' | 'cv'

export type Canal = {
  id: CanalId
  /** Texto largo (lista de contacto). */
  label: string
  /** Texto corto (tooltips, menú, footer). */
  corto: string
  href: string
  externo?: boolean
  /** Nombre de archivo si el enlace es una descarga. */
  descarga?: string
}

const TELEFONO = '+50765776878'

export const canales: Record<CanalId, Canal> = {
  whatsapp: {
    id: 'whatsapp',
    label: 'WhatsApp · +507 6577 6878',
    corto: 'WhatsApp',
    href: `https://wa.me/${TELEFONO.slice(1)}?text=${encodeURIComponent(
      'Hola Melany, vi tu portafolio y me gustaría hablar contigo.',
    )}`,
    externo: true,
  },
  email: {
    id: 'email',
    label: 'Correo electrónico',
    corto: 'Correo',
    href: 'mailto:msantiestebangs@gmail.com',
  },
  telefono: {
    id: 'telefono',
    label: '+507 6577 6878',
    corto: 'Llamar',
    href: `tel:${TELEFONO}`,
  },
  instagram: {
    id: 'instagram',
    label: 'Instagram · @mavee__design',
    corto: 'Instagram',
    href: 'https://www.instagram.com/mavee__design/',
    externo: true,
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn · Melany Santiesteban',
    corto: 'LinkedIn',
    href: 'https://www.linkedin.com/in/melany-santiesteban-b9960a402',
    externo: true,
  },
  cv: {
    id: 'cv',
    label: 'Descargar CV',
    corto: 'Descargar CV',
    href: '/docs/Melany-Santiesteban-CV.pdf',
    descarga: 'Melany-Santiesteban-CV.pdf',
  },
}

/** Orden de la lista de la sección Contacto (como en el diseño + WhatsApp). */
export const listaContacto: CanalId[] = ['email', 'telefono', 'whatsapp', 'instagram', 'linkedin']

/** Pila del menú lateral (escritorio). El primero se destaca. */
export const menuLateral: CanalId[] = ['whatsapp', 'instagram', 'email', 'linkedin', 'cv']

/** Iconos del footer. */
export const footerCanales: CanalId[] = ['whatsapp', 'instagram', 'email', 'linkedin', 'telefono']

/** Props de <a> para un canal (target, rel, download). */
export function linkProps(c: Canal) {
  return {
    href: c.href,
    ...(c.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    ...(c.descarga ? { download: c.descarga } : {}),
  }
}
