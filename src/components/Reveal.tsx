import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { EASE_OUT_EXPO } from '../constants/animation'
import { useIntroReady } from '../intro'
import { dimensiones } from '../data/dimensiones'

/** Margen del viewport para disparar las animaciones un poco antes de entrar. */
const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  /** Desplazamiento vertical inicial en px. */
  y?: number
  as?: 'div' | 'span' | 'p' | 'figure' | 'article' | 'li'
  /** true = anima al montar (para contenido sobre el pliegue). */
  immediate?: boolean
}

/** Fade + subida suave al entrar en pantalla. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
  immediate = false,
}: RevealProps) {
  const reduce = useReducedMotion()
  const ready = useIntroReady()
  const Tag = motion[as] as typeof motion.div
  const target = { opacity: 1, y: 0 }
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      {...(immediate
        ? { animate: ready ? target : undefined }
        : { whileInView: target, viewport: VIEWPORT })}
      transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </Tag>
  )
}

type Line = { text: ReactNode; italic?: boolean }

type LinesProps = {
  lines: Line[]
  as?: ElementType
  className?: string
  delay?: number
  immediate?: boolean
  /** Separación entre líneas en segundos. */
  stagger?: number
}

const lineVariants: Variants = {
  hidden: { y: '150%' },
  shown: (i: number) => ({
    y: '0%',
    transition: { duration: 1.05, ease: EASE_OUT_EXPO, delay: i },
  }),
}

/**
 * Título que aparece línea por línea desde detrás de una máscara.
 * Cada línea se renderiza como bloque; las líneas con italic van en <i>.
 */
export function RevealLines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  immediate = false,
  stagger = 0.09,
}: LinesProps) {
  const reduce = useReducedMotion()
  const ready = useIntroReady()
  return (
    <Tag className={className ? `lines ${className}` : 'lines'}>
      {lines.map((l, i) => {
        const content = l.italic ? <i>{l.text}</i> : l.text
        if (reduce) {
          return (
            <span key={i} className="line">
              {content}
            </span>
          )
        }
        return (
          <span key={i} className="line">
            <motion.span
              className="line-inner"
              variants={lineVariants}
              custom={delay + i * stagger}
              initial="hidden"
              {...(immediate
                ? { animate: ready ? 'shown' : 'hidden' }
                : { whileInView: 'shown', viewport: VIEWPORT })}
            >
              {content}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}

type ImageRevealProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
  delay?: number
  immediate?: boolean
}

/**
 * Imagen que se descubre de abajo hacia arriba: una cortina del color del
 * fondo se retira hacia arriba mientras la imagen se asienta de una ligera
 * ampliación. La imagen nunca queda recortada, así el lazy-loading del
 * navegador la carga normalmente.
 */
export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName,
  loading = 'lazy',
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  const reduce = useReducedMotion()
  const ready = useIntroReady()
  const [w, h] = dimensiones[src] ?? [undefined, undefined]
  const imgProps = { src, alt, loading, decoding: 'async' as const, className: imgClassName, width: w, height: h }
  if (reduce) {
    return (
      <span className={`img-reveal ${className}`}>
        <img {...imgProps} />
      </span>
    )
  }
  const trigger = immediate
    ? { animate: ready ? ('shown' as const) : ('hidden' as const) }
    : { whileInView: 'shown' as const, viewport: VIEWPORT }
  return (
    <motion.span className={`img-reveal ${className}`} initial="hidden" {...trigger}>
      <motion.img
        {...imgProps}
        variants={{
          hidden: { scale: 1.14 },
          shown: { scale: 1, transition: { duration: 1.6, ease: EASE_OUT_EXPO, delay } },
        }}
      />
      <motion.span
        aria-hidden
        className="img-curtain"
        variants={{
          hidden: { scaleY: 1 },
          shown: { scaleY: 0, transition: { duration: 1.2, ease: EASE_OUT_EXPO, delay } },
        }}
      />
    </motion.span>
  )
}

/** Línea horizontal (regla) que se dibuja de izquierda a derecha. */
export function RuleReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={`rule ${className}`}>
      <motion.span
        aria-hidden
        className="rule-line"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.3, ease: EASE_OUT_EXPO }}
      />
      {children}
    </div>
  )
}

export { VIEWPORT }
