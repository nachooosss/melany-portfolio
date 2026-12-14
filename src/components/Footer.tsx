import { Link } from '../router'
import { sitio } from '../data/proyectos'
import { canales, footerCanales, linkProps } from '../data/contacto'
import { STROKE, iconoCanal } from './Icons'

type Props = { tipo: 'home' | 'proyecto' }

export default function Footer({ tipo }: Props) {
  return (
    <footer className="project-footer site-footer">
      <div className="footer-id">
        <span className="name">{sitio.nombre}</span>
        <span className="footer-meta">Portafolio de interiores · Panamá</span>
      </div>

      <ul className="footer-icons" aria-label="Contacto">
        {footerCanales.map((id) => {
          const Icon = iconoCanal[id]
          const c = canales[id]
          return (
            <li key={id}>
              <a {...linkProps(c)} aria-label={c.label} title={c.corto}>
                <Icon size={18} strokeWidth={STROKE} aria-hidden />
              </a>
            </li>
          )
        })}
      </ul>

      {tipo === 'home' ? (
        <a
          className="back"
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          Volver arriba ↑
        </a>
      ) : (
        <Link className="back" to="/" anchor="proyectos">
          Volver a proyectos ↗
        </Link>
      )}
    </footer>
  )
}
