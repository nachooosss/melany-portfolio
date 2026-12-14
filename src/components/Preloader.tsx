import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE_OUT_EXPO, EASE_OVERSHOOT } from '../constants/animation'
import { setIntroReady } from '../intro'
import { lockScroll } from '../scrollLock'

const MIN_SHOW_MS = 1500
const MAX_SHOW_MS = 2000

/** Piezas del isologo (mismo trazado que LogoMark) con su dirección de entrada. */
const PIECES = [
  { d: 'M0 0H100V165L38.5 113H0Z', from: { y: -40 } },
  { d: 'M0 124H34L100 180V361H0Z', from: { y: 40 } },
  { d: 'M226 94H340V293H240V103H226V213H156L135 195.5Z', from: { x: 40 } },
  { d: 'M240 302H340V361H240Z', from: { y: 40 } },
]

/**
 * Pantalla de carga en vino: el isologo se arma pieza por pieza y luego
 * el panel sube como un telón, revelando la portada (también en vino).
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const start = performance.now()
    let done = false

    const hide = () => {
      if (done) return
      done = true
      const wait = Math.max(0, (reduce ? 300 : MIN_SHOW_MS) - (performance.now() - start))
      window.setTimeout(() => setVisible(false), wait)
    }
    const maxTimer = window.setTimeout(hide, MAX_SHOW_MS)
    if (document.readyState === 'complete') hide()
    else window.addEventListener('load', hide, { once: true })

    return () => {
      window.clearTimeout(maxTimer)
      window.removeEventListener('load', hide)
    }
  }, [reduce])

  // Bloquea el scroll solo mientras se ve (con limpieza, apto para StrictMode)
  useEffect(() => {
    if (!visible) return
    return lockScroll()
  }, [visible])

  useEffect(() => {
    if (!visible) setIntroReady()
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="loader"
          aria-hidden
          exit={
            reduce
              ? { opacity: 0, transition: { duration: 0.3 } }
              : { y: '-100%', transition: { duration: 0.9, ease: EASE_OVERSHOOT } }
          }
        >
          <motion.svg
            viewBox="0 0 340 361"
            width={96}
            height={102}
            fill="#f7f3eb"
            exit={reduce ? undefined : { y: -30, opacity: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } }}
          >
            {PIECES.map((p, i) => (
              <motion.path
                key={i}
                d={p.d}
                initial={reduce ? false : { opacity: 0, ...p.from }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE_OUT_EXPO }}
              />
            ))}
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
