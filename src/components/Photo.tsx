import { motion, useReducedMotion } from 'framer-motion'
import { ImageReveal, VIEWPORT } from './Reveal'
import { useGallery } from './Lightbox'
import { EASE_OUT_EXPO } from '../constants/animation'
import type { Foto } from '../data/proyectos'
import { useIntroReady } from '../intro'

type Props = {
  foto: Foto
  className?: string
  /** Primera imagen visible: carga inmediata y anima al montar. */
  priority?: boolean
}

/** Figura editorial ampliable: imagen con revelado + pie de foto. */
export default function Photo({ foto, className, priority = false }: Props) {
  const { open } = useGallery()
  const reduce = useReducedMotion()
  const ready = useIntroReady()
  const shown = { opacity: 1, y: 0 }
  return (
    <figure className={className}>
      <button
        type="button"
        className="photo"
        aria-label={`Ampliar ${foto.alt}`}
        onClick={() => open(foto.src)}
      >
        <ImageReveal
          src={foto.src}
          alt={foto.alt}
          loading={priority ? 'eager' : 'lazy'}
          immediate={priority}
          delay={priority ? 0.35 : 0}
        />
      </button>
      <motion.figcaption
        initial={reduce ? false : { opacity: 0, y: 8 }}
        {...(priority ? { animate: ready ? shown : undefined } : { whileInView: shown, viewport: VIEWPORT })}
        transition={{ duration: 0.8, delay: priority ? 0.8 : 0.25, ease: EASE_OUT_EXPO }}
      >
        <span>{foto.caption}</span>
        <span>{foto.nota ?? ''}</span>
      </motion.figcaption>
    </figure>
  )
}
