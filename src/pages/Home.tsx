import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { ImageReveal, Reveal, RevealLines, RuleReveal } from '../components/Reveal'
import { Link, scrollToAnchor } from '../router'
import { nombreDe, proyectos, sitio, type Proyecto } from '../data/proyectos'
import { EASE_OUT_EXPO } from '../constants/animation'
import { useIntroReady } from '../intro'
import { dimensiones } from '../data/dimensiones'
import { canales, linkProps, listaContacto } from '../data/contacto'
import { STROKE, iconoCanal } from '../components/Icons'
import { Download } from 'lucide-react'
import { TECH_ICONS } from '../components/TechIcons'
import { stack } from '../data/stack'

/** Retardo base: la portada empieza a animarse mientras sube el telón del preloader. */
const D = 0.25

export default function Home() {
  return (
    <div className="wrap">
      <Header
        variant="home"
        nav={[
          { label: 'Herramientas', anchor: 'herramientas' },
          { label: 'Proyectos', anchor: 'proyectos' },
          { label: 'Contacto', anchor: 'contacto' },
        ]}
      />
      <main>
        <Intro />
        <Stack />
        <Indice />
        <Contacto />
        <Reveal as="p" className="endnote">
          {sitio.nota}
        </Reveal>
      </main>
      <Footer tipo="home" />
    </div>
  )
}

function Intro() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Parallax sutil del retrato al hacer scroll
  const ready = useIntroReady()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])

  return (
    <section className="home-intro" id="sobre-mi" ref={ref}>
      <div>
        <Reveal className="eyebrow" immediate delay={D}>
          {sitio.eyebrow}
        </Reveal>
        <RevealLines
          as="h1"
          immediate
          delay={D + 0.1}
          stagger={0.12}
          lines={[{ text: 'Melany' }, { text: <em>Santiesteban.</em> }]}
        />
        <Reveal className="sub" immediate delay={D + 0.45}>
          {sitio.frase}
        </Reveal>
        <Reveal as="p" immediate delay={D + 0.6}>
          {sitio.intro}
        </Reveal>
        <Reveal immediate delay={D + 0.75} className="intro-actions">
          <a
            className="back-link"
            href="#proyectos"
            onClick={(e) => {
              e.preventDefault()
              scrollToAnchor('proyectos')
            }}
          >
            Explorar proyectos <span className="bounce">↓</span>
          </a>
          <a className="cv-btn" {...linkProps(canales.cv)}>
            <Download size={16} strokeWidth={1.8} aria-hidden className="cv-btn-icon" />
            Descargar CV
            <span className="cv-btn-meta" aria-hidden>
              PDF
            </span>
          </a>
        </Reveal>
      </div>
      <motion.figure
        className="portrait"
        style={{ y }}
        initial={reduce ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: D + 0.2 }}
      >
        <ImageReveal
          src={sitio.retrato}
          alt="Retrato profesional de Melany Santiesteban"
          loading="eager"
          immediate
          delay={D + 0.3}
        />
      </motion.figure>
    </section>
  )
}

function Indice() {
  const reduce = useReducedMotion()
  return (
    <section className="contents" id="proyectos">
      <RuleReveal>
        <span className="eyebrow">Contenido / Portafolio</span>
        <span className="folio">2026 · {String(proyectos.length).padStart(2, '0')} ediciones</span>
      </RuleReveal>

      {/* Índice tipográfico: único lugar donde los proyectos van numerados */}
      <nav className="indice" aria-label="Índice de proyectos">
        <RevealLines lines={[{ text: 'Índice' }]} className="indice-title" />
        <ol className="indice-list">
          {proyectos.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.7, delay: 0.08 * i, ease: EASE_OUT_EXPO }}
            >
              <Link to={`/proyectos/${p.slug}`} className="indice-item">
                <span className="indice-num" aria-hidden>
                  {p.numero}
                </span>
                <span className="indice-name">{nombreDe(p)}</span>
                <span className="indice-cat">{p.categoria}</span>
                <span className="indice-arrow" aria-hidden>
                  ↗
                </span>
              </Link>
            </motion.li>
          ))}
        </ol>
      </nav>

      <div className="contents-grid">
        {proyectos.map((p, i) => (
          <Carpeta key={p.slug} proyecto={p} delay={(i % 2) * 0.12} />
        ))}
      </div>
    </section>
  )
}

function Carpeta({ proyecto: p, delay }: { proyecto: Proyecto; delay: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()

  // "Asomo" de la hoja interior cuando la carpeta entra en pantalla
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.setTimeout(() => el.classList.add('folder-seen'), 500 + delay * 1000)
          io.disconnect()
        }
      },
      { threshold: 0.22 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay])

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, delay, ease: EASE_OUT_EXPO }}
    >
      <Link ref={ref} className="project-link" to={`/proyectos/${p.slug}`}>
        <div className="folder-cover">
          <span aria-hidden className="folder-sheet" />
          <div className="folder-front">
            <img
              alt=""
              className="coverimg"
              src={p.portada}
              width={dimensiones[p.portada]?.[0]}
              height={dimensiones[p.portada]?.[1]}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="entry-meta">
          <span>{p.categoria}</span>
          <span className="folder-action">
            Abrir proyecto
            <span aria-hidden className="folder-arrow">
              ↗
            </span>
          </span>
        </div>
        <h3>{nombreDe(p)}</h3>
        <p>{p.resumen}</p>
      </Link>
    </motion.div>
  )
}

function Stack() {
  const reduce = useReducedMotion()
  return (
    <section className="stack" id="herramientas">
      <RuleReveal>
        <span className="eyebrow">Software / Stack de trabajo</span>
        <span className="folio">{String(stack.length).padStart(2, '0')} programas</span>
      </RuleReveal>
      <div className="section-head">
        <RevealLines lines={[{ text: 'Herramientas' }, { text: 'de trabajo.', italic: true }]} />
      </div>
      <ul className="stack-grid">
        {stack.map((h, i) => {
          const Icon = TECH_ICONS[h.nombre]
          return (
            <motion.li
              key={h.nombre}
              className="stack-item"
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE_OUT_EXPO }}
            >
              <span className="stack-num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="stack-icon" aria-hidden>
                <Icon size={38} strokeWidth={3.5} />
              </span>
              <span className="stack-name">{h.nombre}</span>
              <span className="stack-nivel">{h.nivel}</span>
              <span className="stack-uso">{h.uso}</span>
              {h.certificado && <span className="stack-cert">{h.certificado}</span>}
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}

function Contacto() {
  const reduce = useReducedMotion()
  return (
    <section className="contact" id="contacto">
      <div>
        <Reveal className="eyebrow">Contacto profesional</Reveal>
        <RevealLines lines={[{ text: <>En <i>contacto.</i></> }]} />
        <Reveal as="p" delay={0.15}>
          {sitio.contacto.texto}
        </Reveal>
      </div>
      <div className="contact-links">
        {listaContacto.map((id, i) => {
          const c = canales[id]
          const Icon = iconoCanal[id]
          return (
            <motion.a
              key={id}
              {...linkProps(c)}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: EASE_OUT_EXPO }}
            >
              <span className="contact-label">
                <Icon size={17} strokeWidth={STROKE} aria-hidden className="contact-icon" />
                {c.label}
              </span>
              <span className="link-arrow" aria-hidden>
                ↗
              </span>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
