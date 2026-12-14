import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link, usePath } from '../router'
import { nombreDe, proyectos, type Proyecto } from '../data/proyectos'
import { dimensiones } from '../data/dimensiones'
import { EASE_OUT_EXPO } from '../constants/animation'

/**
 * Selector de proyectos en la cabecera: permite saltar a otro proyecto
 * sin volver a la portada. Panel desplegable accesible (botón con
 * aria-expanded, cierre con Esc / clic fuera / cambio de ruta).
 */
export default function ProjectSwitcher({ actual }: { actual: Proyecto }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const path = usePath()

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const indice = proyectos.findIndex((p) => p.slug === actual.slug)

  return (
    <div
      className="switcher"
      ref={wrapRef}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null
        if (next && !e.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <button
        ref={btnRef}
        type="button"
        className="switcher-btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        Proyectos
        <span className="switcher-count" aria-hidden>
          {String(indice + 1).padStart(2, '0')}/{String(proyectos.length).padStart(2, '0')}
        </span>
        <ChevronDown size={14} strokeWidth={1.8} aria-hidden className="switcher-chevron" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            className="switcher-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          >
            <ul>
              {proyectos.map((p) => {
                const current = p.slug === actual.slug
                return (
                  <li key={p.slug}>
                    <Link
                      to={`/proyectos/${p.slug}`}
                      className={`switcher-item${current ? ' is-current' : ''}`}
                      aria-current={current ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <img
                        src={p.portada}
                        alt=""
                        width={dimensiones[p.portada]?.[0]}
                        height={dimensiones[p.portada]?.[1]}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="switcher-text">
                        <span className="switcher-meta">
                          {p.numero} / {p.categoria}
                        </span>
                        <span className="switcher-name">{nombreDe(p)}</span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link to="/" anchor="proyectos" className="switcher-all" onClick={() => setOpen(false)}>
              Ver índice completo ↗
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
