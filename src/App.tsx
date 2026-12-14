import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useLayoutEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Preloader from './components/Preloader'
import QuickMenu, { type Acceso } from './components/QuickMenu'
import Home from './pages/Home'
import Proyecto from './pages/Proyecto'
import { matchRoute, navigate, scrollToAnchor, scrollToTop, takePendingAnchor, usePath } from './router'
import { getProyecto, proyectos, type Proyecto as ProyectoData } from './data/proyectos'
import { aplicarMeta, metaPara } from './seo'
import { EASE_OUT_EXPO } from './constants/animation'

export default function App() {
  const path = usePath()
  const route = matchRoute(path)
  const proyecto = route.name === 'proyecto' ? getProyecto(route.slug) : undefined

  // Slug inexistente → volver al inicio sin dejar la URL rota
  useEffect(() => {
    if (route.name === 'proyecto' && !proyecto) history.replaceState(null, '', '/')
  }, [route, proyecto])

  // Título, descripción, URL canónica e imagen social según la vista
  useEffect(() => aplicarMeta(metaPara(proyecto)), [proyecto])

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

/**
 * Accesos del menú radial (móvil): inicio, cada proyecto (con su número)
 * y contacto. En el inicio, "Inicio" sube arriba; en un proyecto, vuelve a la portada.
 */
function accesosPara(p?: ProyectoData): Acceso[] {
  const aProyecto = (slug: string) => () => navigate(`/proyectos/${slug}`)
  return [
    p
      ? { label: 'Inicio', icono: 'inicio', ir: () => navigate('/') }
      : { label: 'Inicio', icono: 'inicio', ir: scrollToTop },
    ...proyectos.map((x) => ({
      label: x.corto,
      icono: 'proyectos' as const,
      numero: x.numero,
      actual: x.slug === p?.slug,
      ir: x.slug === p?.slug ? scrollToTop : aProyecto(x.slug),
    })),
    p
      ? { label: 'Contacto', icono: 'contacto', ir: () => navigate('/', 'contacto') }
      : { label: 'Contacto', icono: 'contacto', ir: () => scrollToAnchor('contacto') },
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
