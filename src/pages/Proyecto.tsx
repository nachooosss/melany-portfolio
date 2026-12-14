import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'
import Header, { type NavItem } from '../components/Header'
import Footer from '../components/Footer'
import Photo from '../components/Photo'
import ProjectSwitcher from '../components/ProjectSwitcher'
import ProjectPager from '../components/ProjectPager'
import { GalleryProvider, useGallery } from '../components/Lightbox'
import { ImageReveal, Reveal, RevealLines, RuleReveal, VIEWPORT } from '../components/Reveal'
import { galeriaDe, type Color, type Lamina, type Proyecto as P, type Titulo2 } from '../data/proyectos'
import { EASE_OUT_EXPO } from '../constants/animation'

const D = 0.2

const lineas = ([a, b]: Titulo2) => [{ text: a }, { text: b, italic: true }]

export default function Proyecto({ proyecto: p }: { proyecto: P }) {
  const fotos = useMemo(() => galeriaDe(p), [p])

  const nav: NavItem[] = [
    { label: 'Concepto', anchor: 'concepto' },
    { label: 'Materialidad', anchor: 'materialidad' },
    ...(p.planos ? [{ label: 'Planos', anchor: 'planos' }] : []),
  ]

  const titulo = [
    ...p.titulo.map((t) => ({ text: t })),
    ...(p.tituloEm ? [{ text: <em>{p.tituloEm}</em> }] : []),
  ]

  return (
    <GalleryProvider fotos={fotos}>
      <div className="wrap">
        <Header nav={nav} extra={<ProjectSwitcher actual={p} />} />
        <main>
          <section className="intro" id="concepto">
            <div>
              <Reveal className="eyebrow" immediate delay={D}>
                {p.eyebrow}
              </Reveal>
              <RevealLines as="h1" className={p.tituloTamano} lines={titulo} immediate delay={D + 0.1} stagger={0.1} />
              <Reveal className="sub" immediate delay={D + 0.4}>
                {p.sub}
              </Reveal>
            </div>
            <div>
              <Reveal as="p" immediate delay={D + 0.5}>
                {p.intro}
              </Reveal>
              <Reveal className="meta" immediate delay={D + 0.6}>
                {p.meta}
              </Reveal>
            </div>
          </section>

          <Photo foto={p.hero} className="hero" priority />

          <section className="feature">
            <Photo foto={p.concepto.foto} />
            <div className="copy">
              <Reveal className="eyebrow">El concepto</Reveal>
              <RevealLines lines={lineas(p.concepto.titulo)} />
              <Reveal as="p" delay={0.15}>
                {p.concepto.texto}
              </Reveal>
              <Reveal className="note" delay={0.25}>
                {p.concepto.nota}
              </Reveal>
            </div>
          </section>

          <section className="section-gap" id="materialidad">
            <RuleReveal>
              <span className="eyebrow">{p.materialidad.regla[0]}</span>
              <span className="folio">{p.materialidad.regla[1]}</span>
            </RuleReveal>
            <div className="section-head">
              <RevealLines lines={lineas(p.materialidad.titulo)} />
              <Reveal as="p" delay={0.2}>
                {p.materialidad.texto}
              </Reveal>
            </div>
            {p.materialidad.foto && <Photo foto={p.materialidad.foto} />}
            <div className="details">
              <Photo foto={p.materialidad.detalles[0]} />
              <Photo foto={p.materialidad.detalles[1]} />
            </div>
            <RuleReveal>
              <span className="eyebrow">Paleta cromática</span>
              <span className="folio">Tonos de referencia</span>
            </RuleReveal>
            <Paleta colores={p.materialidad.paleta} />
            {p.materialidad.acabados && <Acabados {...p.materialidad.acabados} />}
          </section>

          {p.planos && (
            <section className="section-gap" id="planos">
              <RuleReveal>
                <span className="eyebrow">{p.planos.regla}</span>
                <span className="folio">Documentación técnica</span>
              </RuleReveal>
              <div className="section-head">
                <RevealLines lines={lineas(p.planos.titulo)} />
                <Reveal as="p" delay={0.2}>
                  {p.planos.texto}
                </Reveal>
              </div>
              <div className={`plan-grid${p.planos.tres ? ' three' : ''}`}>
                {p.planos.laminas.map((l, i) => (
                  <Plancha key={l.codigo} lamina={l} delay={(i % 2) * 0.1} />
                ))}
              </div>
              <Reveal as="p" className="section-note">
                Planos seleccionados · Pulsa sobre cualquier dibujo para ampliarlo. Las dimensiones se
                conservan tal como aparecen en los documentos originales.
              </Reveal>
            </section>
          )}
          <ProjectPager actual={p} />
        </main>
        <Footer tipo="proyecto" />
      </div>
    </GalleryProvider>
  )
}

function Paleta({ colores }: { colores: Color[] }) {
  const reduce = useReducedMotion()
  return (
    <div className="palette">
      {colores.map((c, i) => (
        <div key={c.nombre + c.hex}>
          <motion.div
            className="swatch"
            style={{ ['--c' as string]: c.hex }}
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, delay: i * 0.07, ease: EASE_OUT_EXPO }}
          />
          <motion.span
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.07 }}
          >
            {c.nombre}
          </motion.span>
        </div>
      ))}
    </div>
  )
}

function Acabados({ texto, imagenes }: { texto: string; imagenes: string[] }) {
  const { open } = useGallery()
  const reduce = useReducedMotion()
  return (
    <div className="acabados">
      <RuleReveal>
        <span className="eyebrow">Acabados</span>
        <span className="folio">Muestrario · {imagenes.length} materiales</span>
      </RuleReveal>
      <Reveal as="p" className="acabados-texto">
        {texto}
      </Reveal>
      <ul className="acabados-grid">
        {imagenes.map((src, i) => {
          const n = String(i + 1).padStart(2, '0')
          return (
            <motion.li
              key={src}
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, delay: (i % 9) * 0.04, ease: EASE_OUT_EXPO }}
            >
              <button type="button" className="acabado" aria-label={`Ampliar acabado ${n}`} onClick={() => open(src)}>
                <img src={src} alt={`Acabado ${n}`} loading="lazy" decoding="async" />
              </button>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}

function Plancha({ lamina: l, delay }: { lamina: Lamina; delay: number }) {
  const { open } = useGallery()
  return (
    <Reveal as="article" className={`plate${l.ancha ? ' wide' : ''}`} delay={delay}>
      <div className="eyebrow">{l.codigo}</div>
      <h3>{l.titulo}</h3>
      <p>{l.descripcion}</p>
      <button type="button" className="photo" aria-label={`Ampliar ${l.titulo}`} onClick={() => open(l.src)}>
        <ImageReveal src={l.src} alt={l.titulo} delay={0.15} />
      </button>
    </Reveal>
  )
}
