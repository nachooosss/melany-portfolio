import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { canales, linkProps, menuLateral, type CanalId } from '../data/contacto'
import { ChevronUp, Plus, STROKE, iconoCanal, iconoSeccion, type SeccionIcono } from './Icons'
import { EASE_OUT_EXPO } from '../constants/animation'
import { inertRoot, lockScroll } from '../scrollLock'
import { scrollToTop, usePath } from '../router'

/** Acceso de navegación (sección de la vista actual u otra vista). */
export type Acceso = {
  label: string
  icono: SeccionIcono
  ir: () => void
  /** Si se indica, se muestra el número (p. ej. "03") en lugar del icono. */
  numero?: string
  /** Marca el acceso como la vista actual. */
  actual?: boolean
}

type Props = {
  /** Accesos de navegación para el menú radial en móvil. */
  accesos: Acceso[]
}

/** Píxeles de scroll a partir de los cuales aparece el menú. */
const UMBRAL = 520

/**
 * Menú lateral de acceso rápido (rescatado de la web anterior y adaptado):
 * - Escritorio: pila vertical fija a la derecha con los canales de contacto
 *   (WhatsApp destacado) + volver arriba. Tooltip con el nombre al pasar.
 * - Móvil: botón flotante que abre un menú radial con navegación rápida,
 *   WhatsApp y descarga del CV.
 */
export default function QuickMenu({ accesos }: Props) {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const path = usePath()

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > UMBRAL))

  // Al cambiar de vista (incluido el botón Atrás) el menú no debe quedar abierto
  useEffect(() => setOpen(false), [path])

  const irArriba = () => scrollToTop()

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.aside
            key="quick-desktop"
            className="quick-stack"
            aria-label="Contacto rápido"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            <ul>
              {menuLateral.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.06 * i, ease: EASE_OUT_EXPO }}
                >
                  <CanalBoton id={id} primario={i === 0} />
                </motion.li>
              ))}
            </ul>
            <button type="button" className="quick-btn quick-top" onClick={irArriba} aria-label="Volver arriba">
              <ChevronUp size={22} strokeWidth={STROKE} aria-hidden />
              <span className="quick-tip" aria-hidden>
                Volver arriba
              </span>
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <motion.div
            key="quick-fab"
            className="quick-fab-wrap"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <motion.button
              type="button"
              className="quick-fab"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú de acceso rápido"
              aria-expanded={open}
              aria-haspopup="dialog"
              whileTap={{ scale: 0.92 }}
            >
              <span aria-hidden className="quick-pulse" />
              <Plus size={26} strokeWidth={2} aria-hidden />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <Radial open={open} onClose={() => setOpen(false)} accesos={accesos} />
    </>
  )
}

function CanalBoton({ id, primario }: { id: CanalId; primario?: boolean }) {
  const c = canales[id]
  const Icon = iconoCanal[id]
  return (
    <a {...linkProps(c)} className={`quick-btn${primario ? ' is-primary' : ''}`} aria-label={c.corto}>
      <Icon size={22} strokeWidth={STROKE} aria-hidden />
      {primario && <span aria-hidden className="quick-pulse" />}
      <span className="quick-tip" aria-hidden>
        {c.corto}
      </span>
    </a>
  )
}

type RadialItem =
  | { key: string; label: string; Icon: (typeof iconoCanal)[CanalId]; primario?: boolean; canal: CanalId }
  | { key: string; label: string; Icon: (typeof iconoCanal)[CanalId]; ir: () => void; numero?: string; actual?: boolean }

function Radial({ open, onClose, accesos }: { open: boolean; onClose: () => void; accesos: Acceso[] }) {
  const firstRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null)

  /** Destino del foco al cerrar tras elegir un acceso (la sección elegida lo toma). */
  const skipRestore = useRef(false)

  // Bloquea scroll y fondo, cierra con Esc, enfoca el primer acceso y al cerrar
  // devuelve el foco a quien abrió el menú.
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const unlock = lockScroll()
    const uninert = inertRoot()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const t = window.setTimeout(() => firstRef.current?.focus(), 350)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(t)
      unlock()
      uninert()
      if (skipRestore.current) skipRestore.current = false
      else if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  const items: RadialItem[] = [
    { key: 'whatsapp', label: canales.whatsapp.corto, Icon: iconoCanal.whatsapp, primario: true, canal: 'whatsapp' },
    ...accesos.map((a) => ({ key: a.label, label: a.label, Icon: iconoSeccion[a.icono], ir: a.ir, numero: a.numero, actual: a.actual })),
    { key: 'cv', label: 'CV', Icon: iconoCanal.cv, canal: 'cv' as const },
  ]
  const n = items.length

  const run = (ir: () => void) => {
    if (!open) return
    skipRestore.current = true
    ;(document.activeElement as HTMLElement | null)?.blur()
    onClose()
    // Espera a que se libere el scroll del body antes de desplazarse
    requestAnimationFrame(() => requestAnimationFrame(ir))
  }

  return createPortal(
    <div
      className={`radial-overlay${open ? ' is-open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de acceso rápido"
      aria-hidden={!open}
    >
      <div
        className={`menu-radial${open ? ' active' : ''}`}
        style={{ ['--n' as string]: n, ['--r' as string]: n >= 8 ? '128px' : '108px' } as CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <ul>
          {items.map((item, i) => {
            const style = { ['--i' as string]: i } as CSSProperties
            const content = (
              <>
                {'numero' in item && item.numero ? (
                  <span className="menu-radial-num" aria-hidden>
                    {item.numero}
                  </span>
                ) : (
                  <item.Icon size={22} strokeWidth={1.8} aria-hidden />
                )}
                <span className="menu-radial-label">{item.label}</span>
              </>
            )
            const ref = i === 0 ? (el: HTMLAnchorElement | HTMLButtonElement | null) => (firstRef.current = el) : undefined
            return (
              <li key={item.key} className={'primario' in item && item.primario ? 'primary' : ''} style={style}>
                {'canal' in item ? (
                  <a
                    {...linkProps(canales[item.canal])}
                    ref={ref}
                    aria-label={canales[item.canal].label}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => {
                      if (!open) {
                        e.preventDefault()
                        return
                      }
                      onClose()
                    }}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    type="button"
                    ref={ref}
                    aria-label={item.numero ? `Proyecto ${item.numero}: ${item.label}` : item.label}
                    aria-current={item.actual ? 'page' : undefined}
                    className={item.actual ? 'is-current' : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={() => run(item.ir)}
                  >
                    {content}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
        <button type="button" className="menu-toggle" onClick={onClose} aria-label="Cerrar menú" tabIndex={open ? 0 : -1}>
          <Plus size={28} strokeWidth={2} aria-hidden />
        </button>
      </div>
    </div>,
    document.body,
  )
}
