/**
 * Bloqueo de scroll del body con contador compartido.
 * Preloader, visor y menú radial pueden abrirse/cerrarse en cualquier orden
 * sin dejar `overflow: hidden` pegado.
 */
let locks = 0

export function lockScroll(): () => void {
  if (locks++ === 0) document.body.style.overflow = 'hidden'
  let released = false
  return () => {
    if (released) return
    released = true
    if (--locks === 0) document.body.style.overflow = ''
  }
}

/**
 * Hace inerte el contenido principal (#root) mientras un diálogo en portal
 * está abierto: el foco no puede salir del diálogo hacia contenido tapado.
 * Devuelve la función para deshacerlo.
 */
let inertCount = 0
export function inertRoot(): () => void {
  const root = document.getElementById('root')
  if (inertCount++ === 0) root?.setAttribute('inert', '')
  let released = false
  return () => {
    if (released) return
    released = true
    if (--inertCount === 0) root?.removeAttribute('inert')
  }
}

/** Comportamiento de scroll respetando "reducir movimiento". */
export const scrollBehavior = (): ScrollBehavior =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth'
