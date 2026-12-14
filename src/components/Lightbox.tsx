import { AnimatePresence, motion } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useSwipe } from '../hooks/useSwipe'
import { EASE_OUT_EXPO } from '../constants/animation'
import type { Foto } from '../data/proyectos'

type Ctx = { open: (src: string) => void }
const GalleryContext = createContext<Ctx>({ open: () => {} })

/** Abre el visor con la imagen indicada (por src). */
export const useGallery = () => useContext(GalleryContext)

/**
 * Provee un visor a pantalla completa para un conjunto de fotos.
 * Navegación con flechas, teclado (← → Esc) y swipe en móvil.
 */
export function GalleryProvider({ fotos, children }: { fotos: Foto[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null)

  const open = useCallback(
    (src: string) => {
      const i = fotos.findIndex((f) => f.src === src)
      setIndex(i >= 0 ? i : null)
    },
    [fotos],
  )
  const close = useCallback(() => setIndex(null), [])
  const prev = useCallback(() => setIndex((i) => (i === null ? i : Math.max(0, i - 1))), [])
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : Math.min(fotos.length - 1, i + 1))),
    [fotos.length],
  )

  return (
    <GalleryContext.Provider value={{ open }}>
      {children}
      <Lightbox fotos={fotos} index={index} onClose={close} onPrev={prev} onNext={next} />
    </GalleryContext.Provider>
  )
}

type Props = {
  fotos: Foto[]
  index: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function Lightbox({ fotos, index, onClose, onPrev, onNext }: Props) {
  const isOpen = index !== null

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose, onPrev, onNext])

  const swipe = useSwipe({ onSwipeLeft: onNext, onSwipeRight: onPrev })

  if (typeof document === 'undefined') return null
  const foto = index !== null ? fotos[index] : null

  return createPortal(
    <AnimatePresence>
      {foto && index !== null && (
        <motion.div
          key="lightbox"
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <button type="button" className="lb-close" aria-label="Cerrar imagen" onClick={onClose} autoFocus>
            Cerrar ×
          </button>

          <div
            className="lb-stage"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={swipe.onTouchStart}
            onTouchEnd={swipe.onTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                draggable={false}
              />
            </AnimatePresence>

            <div className="lb-bar">
              <button type="button" className="lb-nav" onClick={onPrev} disabled={index === 0} aria-label="Imagen anterior">
                ←
              </button>
              <span className="lb-label">
                {foto.caption}
                <span className="lb-count">
                  {String(index + 1).padStart(2, '0')} / {String(fotos.length).padStart(2, '0')}
                </span>
              </span>
              <button
                type="button"
                className="lb-nav"
                onClick={onNext}
                disabled={index === fotos.length - 1}
                aria-label="Imagen siguiente"
              >
                →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
