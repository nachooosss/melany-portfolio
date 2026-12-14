import { forwardRef, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { scrollBehavior } from './scrollLock'

/**
 * Router mínimo basado en History API (sin dependencias).
 * Rutas: "/" (inicio) y "/proyectos/:slug".
 * Vercel reescribe /proyectos/* a index.html (ver vercel.json).
 */

const EVENT = 'app:navigate'

/** Ancla pendiente para hacer scroll después de cambiar de vista. */
let pendingAnchor: string | null = null

export function navigate(path: string, anchor?: string) {
  pendingAnchor = anchor ?? null
  if (path !== location.pathname) {
    history.pushState(null, '', path)
    window.dispatchEvent(new Event(EVENT))
  } else if (anchor) {
    scrollToAnchor(anchor)
    pendingAnchor = null
  } else {
    scrollToTop()
  }
}

/**
 * Desplaza hasta una sección y le pasa el foco (como haría un ancla nativa),
 * para que el siguiente Tab continúe desde ahí.
 */
export function scrollToAnchor(id: string, behavior: ScrollBehavior = scrollBehavior(), focus = true) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior, block: 'start' })
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

/** Vuelve al inicio de la página respetando "reducir movimiento". */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() })
}

/** Consume el ancla pendiente (se llama cuando la nueva vista ya montó). */
export function takePendingAnchor() {
  const a = pendingAnchor
  pendingAnchor = null
  return a
}

export function usePath() {
  const [path, setPath] = useState(() => location.pathname)
  useEffect(() => {
    const update = () => setPath(location.pathname)
    window.addEventListener('popstate', update)
    window.addEventListener(EVENT, update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener(EVENT, update)
    }
  }, [])
  return path
}

export type Route = { name: 'home' } | { name: 'proyecto'; slug: string }

export function matchRoute(path: string): Route {
  const m = path.match(/^\/proyectos\/([\w-]+)\/?$/)
  if (m) return { name: 'proyecto', slug: m[1] }
  return { name: 'home' }
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string
  anchor?: string
}

/** Enlace interno: navega sin recargar y opcionalmente baja a un ancla. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, anchor, onClick, children, ...rest },
  ref,
) {
  const href = anchor ? `${to}#${anchor}` : to
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    navigate(to, anchor)
  }
  return (
    <a ref={ref} href={href} onClick={handle} {...rest}>
      {children}
    </a>
  )
})
