import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { Download } from 'lucide-react'
import { Link, scrollToAnchor, scrollToTop } from '../router'
import { LogoMark } from './Logo'
import { sitio } from '../data/proyectos'
import { canales, linkProps } from '../data/contacto'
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

function NavLinks({ nav }: { nav: NavItem[] }) {
  return (
    <>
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
    </>
  )
}

export default function Header({ variant = 'proyecto', nav, extra }: Props) {
  const reduce = useReducedMotion()
  const ready = useIntroReady()
  return (
    <>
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
          <NavLinks nav={nav} />
          {extra}
        </nav>
      </motion.header>
      <StickyBar nav={nav} extra={extra} />
    </>
  )
}

/** A partir de este scroll (px) la barra queda fijada arriba. */
const UMBRAL = 160

/**
 * Barra de navegación fijada al hacer scroll (solo escritorio), rescatada de
 * la web anterior: panel translúcido con filete vino y marcas en las esquinas.
 */
function StickyBar({ nav, extra }: { nav: NavItem[]; extra?: ReactNode }) {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  const reduce = useReducedMotion()
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > UMBRAL))

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky"
          className="sticky-bar"
          initial={reduce ? { opacity: 0 } : { y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: -90, opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <div className="sticky-inner">
            <div className="sticky-panel">
              <span aria-hidden className="sticky-strip" />
              <span aria-hidden className="sticky-tick tl" />
              <span aria-hidden className="sticky-tick tr" />
              <span aria-hidden className="sticky-tick bl" />
              <span aria-hidden className="sticky-tick br" />
              <a
                className="name"
                href="#top"
                aria-label="Volver arriba"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTop()
                }}
              >
                <LogoMark height={26} className="name-mark" />
                {sitio.nombre}
              </a>
              <nav aria-label="Navegación fija" className="nav sticky-nav">
                <NavLinks nav={nav} />
                {extra}
                <a className="sticky-cv" {...linkProps(canales.cv)}>
                  <Download size={14} strokeWidth={1.8} aria-hidden />
                  CV
                </a>
              </nav>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
