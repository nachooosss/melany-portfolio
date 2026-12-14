import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useLayoutEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Preloader from './components/Preloader'
import QuickMenu, { type Acceso } from './components/QuickMenu'
import Home from './pages/Home'
import Proyecto from './pages/Proyecto'
import { matchRoute, navigate, scrollToAnchor, takePendingAnchor, usePath } from './router'
import { getProyecto, nombreDe, sitio, type Proyecto as ProyectoData } from './data/proyectos'
import { EASE_OUT_EXPO } from './constants/animation'

const DESCRIPCION_HOME =
  'Portafolio de interiores de Melany Santiesteban, Panamá. Proyectos comerciales, gastronómicos y residenciales: concepto, perspectivas y documentación técnica.'

function setMeta(title: string, description: string) {
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
}

export default function App() {
  const path = usePath()
  const route = matchRoute(path)
  const proyecto = route.name === 'proyecto' ? getProyecto(route.slug) : undefined

  // Slug inexistente → volver al inicio sin dejar la URL rota
  useEffect(() => {
    if (route.name === 'proyecto' && !proyecto) history.replaceState(null, '', '/')
  }, [route, proyecto])

  useEffect(() => {
    if (proyecto) {
      setMeta(`${nombreDe(proyecto)} — ${sitio.nombre}`, `${proyecto.sub} ${proyecto.intro}`)
    } else {
      setMeta(`${sitio.nombre} — Portafolio de interiores`, DESCRIPCION_HOME)
    }
  }, [proyecto])

  const key = proyecto ? proyecto.slug : 'home'

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      {proyecto && <ProgressBar />}
      <QuickMenu accesos={accesosPara(proyecto)} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={key}
          className="view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5, ease: EASE_OUT_EXPO } }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <ScrollOnMount />
          {proyecto ? <Proyecto proyecto={proyecto} /> : <Home />}
        </motion.div>
      </AnimatePresence>
      <Analytics />
    </MotionConfig>
  )
}

/** Accesos del menú rápido (móvil) según la vista actual. */
function accesosPara(p?: ProyectoData): Acceso[] {
  const ir = (id: string) => () => scrollToAnchor(id)
  if (!p) {
    return [
      { label: 'Inicio', icono: 'inicio', ir: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
      { label: 'Proyectos', icono: 'proyectos', ir: ir('proyectos') },
      { label: 'Contacto', icono: 'contacto', ir: ir('contacto') },
    ]
  }
  return [
    { label: 'Concepto', icono: 'concepto', ir: ir('concepto') },
    { label: 'Materialidad', icono: 'materialidad', ir: ir('materialidad') },
    ...(p.planos ? [{ label: 'Planos', icono: 'planos' as const, ir: ir('planos') }] : []),
    { label: 'Índice', icono: 'indice', ir: () => navigate('/', 'proyectos') },
  ]
}

/** Al montar una vista: ir al ancla pendiente (o del hash) o al inicio. */
function ScrollOnMount() {
  useLayoutEffect(() => {
    const anchor = takePendingAnchor() ?? (location.hash ? location.hash.slice(1) : null)
    if (anchor) {
      // Espera un frame para que el layout esté listo
      requestAnimationFrame(() => scrollToAnchor(anchor, 'instant' as ScrollBehavior))
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [])
  return null
}

/** Barra fina de progreso de lectura en las páginas de proyecto. */
function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden />
}
