/** Proporción del isologo trazado del manual de marca (340 × 361). */
const MARK_RATIO = 340 / 361

/**
 * Isologo — vectorizado desde el manual de marca.
 * El color se controla con `fill` (por defecto el vino de marca);
 * se puede sobrescribir desde CSS (p. ej. en la cabecera vino).
 */
export function LogoMark({ height = 64, className = '' }: { height?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={height * MARK_RATIO}
      height={height}
      viewBox="0 0 340 361"
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-mark ${className}`}
      fill="var(--wine)"
    >
      <path d="M0 0H100V165L38.5 113H0Z" />
      <path d="M0 124H34L100 180V361H0Z" />
      <path d="M226 94H340V293H240V103H226V213H156L135 195.5Z" />
      <path d="M240 302H340V361H240Z" />
    </svg>
  )
}
