type Props = {
  className?: string
  /**
   * Altura del isologo en px. El nombre escala en proporción a este valor.
   */
  height?: number
  alt?: string
  /**
   * 'horizontal' (default): isologo a la izquierda + nombre a la derecha.
   *   Ideal para nav y footer.
   * 'stacked': isologo arriba, nombre centrado debajo. Ideal para preloader.
   * 'mark': solo el isologo, para espacios reducidos.
   */
  layout?: 'horizontal' | 'stacked' | 'mark'
}

/** Proporción del isologo trazado del manual de marca (340 × 361). */
const MARK_RATIO = 340 / 361

/**
 * Isologo de la marca — vectorizado desde el manual de marca.
 * Usa var(--accent) (Vino Profundo) como relleno.
 */
export function LogoMark({ height = 64, className = '' }: { height?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={height * MARK_RATIO}
      height={height}
      viewBox="0 0 340 361"
      xmlns="http://www.w3.org/2000/svg"
      className={`block shrink-0 ${className}`}
      fill="var(--accent)"
    >
      <path d="M0 0H100V165L38.5 113H0Z" />
      <path d="M0 124H34L100 180V361H0Z" />
      <path d="M226 94H340V293H240V103H226V213H156L135 195.5Z" />
      <path d="M240 302H340V361H240Z" />
    </svg>
  )
}

export default function Logo({
  className = '',
  height = 64,
  alt = 'Melany Santiesteban — Portafolio',
  layout = 'horizontal',
}: Props) {
  if (layout === 'mark') {
    return (
      <span role="img" aria-label={alt} className={`inline-block select-none ${className}`}>
        <LogoMark height={height} />
      </span>
    )
  }

  const stacked = layout === 'stacked'
  const nameSize = height * (stacked ? 0.26 : 0.36)
  const tagSize = Math.max(9, height * (stacked ? 0.1 : 0.15))

  return (
    <span
      role="img"
      aria-label={alt}
      className={`inline-flex select-none text-ink ${
        stacked ? 'flex-col items-center text-center' : 'items-center'
      } ${className}`}
      style={{ gap: height * (stacked ? 0.22 : 0.24) }}
    >
      <LogoMark height={height} />
      <span
        aria-hidden
        className={`flex flex-col ${stacked ? 'items-center' : 'items-start'}`}
        style={{ lineHeight: 1.05 }}
      >
        <span
          className="font-display font-medium whitespace-nowrap"
          style={{ fontSize: nameSize }}
        >
          Melany Santiesteban
        </span>
        <span
          className="uppercase text-muted"
          style={{
            fontSize: tagSize,
            letterSpacing: '0.3em',
            marginRight: stacked ? '-0.3em' : 0,
            marginTop: nameSize * 0.3,
          }}
        >
          Portafolio
        </span>
      </span>
    </span>
  )
}
