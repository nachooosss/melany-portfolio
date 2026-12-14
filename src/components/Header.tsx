import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link, scrollToAnchor } from '../router'
import { LogoMark } from './Logo'
import { sitio } from '../data/proyectos'
import { EASE_OUT_EXPO } from '../constants/animation'
import { useIntroReady } from '../intro'

export type NavItem =
  /** Ancla dentro de la vista actual. */
  | { label: string; anchor: string }
  /** Enlace a otra vista (opcionalmente a un ancla). */
  | { label: string; to: string; anchor?: string }

type Props = {
  variant?: 'home' | 'proyecto'
  nav: NavItem[]
  /** Elemento extra al final del nav (p. ej. selector de proyectos). */
  extra?: ReactNode
}

export default function Header({ variant = 'proyecto', nav, extra }: Props) {
  const reduce = useReducedMotion()
  const ready = useIntroReady()
  return (
    <motion.header
      className={variant === 'home' ? 'home-header' : undefined}
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT_EXPO }}
    >
      <Link className="name" to="/" aria-label={`${sitio.nombre} — Inicio`}>
        <LogoMark height={33} className="name-mark" />
        {sitio.nombre}
      </Link>
      <nav aria-label="Navegación" className="nav">
        {nav.map((item) =>
          'to' in item ? (
            <Link key={item.label} to={item.to} anchor={item.anchor}>
              {item.label}
            </Link>
          ) : (
            <a
              key={item.label}
              href={`#${item.anchor}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToAnchor(item.anchor)
              }}
            >
              {item.label}
            </a>
          ),
        )}
        {extra}
      </nav>
    </motion.header>
  )
}
