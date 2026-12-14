import { motion, useReducedMotion } from 'framer-motion'
import { Link } from '../router'
import { nombreDe, vecinosDe, type Proyecto } from '../data/proyectos'
import { dimensiones } from '../data/dimensiones'
import { EASE_OUT_EXPO } from '../constants/animation'
import { VIEWPORT } from './Reveal'

/**
 * Navegación al final de cada proyecto: anterior / siguiente (circular),
 * con portada y título, para recorrer el portafolio sin volver al índice.
 */
export default function ProjectPager({ actual }: { actual: Proyecto }) {
  const { anterior, siguiente } = vecinosDe(actual)
  return (
    <nav className="pager" aria-label="Otros proyectos">
      <PagerCard p={anterior} dir="prev" delay={0} />
      <PagerCard p={siguiente} dir="next" delay={0.1} />
    </nav>
  )
}

function PagerCard({ p, dir, delay }: { p: Proyecto; dir: 'prev' | 'next'; delay: number }) {
  const reduce = useReducedMotion()
  const label = dir === 'prev' ? '← Proyecto anterior' : 'Siguiente proyecto →'
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
    >
      <Link to={`/proyectos/${p.slug}`} className={`pager-card pager-${dir}`}>
        <span className="pager-label">{label}</span>
        <span className="pager-thumb">
          <img
            src={p.portada}
            alt=""
            width={dimensiones[p.portada]?.[0]}
            height={dimensiones[p.portada]?.[1]}
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="pager-meta">
          {p.numero} / {p.categoria}
        </span>
        <span className="pager-title">{nombreDe(p)}</span>
        <span className="pager-sub">{p.resumen}</span>
      </Link>
    </motion.div>
  )
}
