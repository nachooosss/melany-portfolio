/**
 * Stack de software (rescatado de la web anterior: herramientas y
 * certificaciones USMA 2025).
 */
export type Herramienta = {
  nombre: 'AutoCAD' | 'SketchUp' | 'D5 Render' | 'Twinmotion' | 'Photoshop'
  uso: string
  /** Nivel de dominio. */
  nivel: 'Avanzado' | 'Intermedio'
  /** Certificación asociada, si la hay. */
  certificado?: string
}

export const stack: Herramienta[] = [
  { nombre: 'AutoCAD', nivel: 'Avanzado', uso: 'Planimetría técnica', certificado: 'Certificado USMA · may 2025' },
  { nombre: 'SketchUp', nivel: 'Avanzado', uso: 'Modelado 3D', certificado: 'Certificado USMA · jun 2025' },
  { nombre: 'Photoshop', nivel: 'Intermedio', uso: 'Postproducción y láminas' },
  { nombre: 'D5 Render', nivel: 'Intermedio', uso: 'Render fotorrealista', certificado: 'Certificado USMA · ago 2025' },
  { nombre: 'Twinmotion', nivel: 'Intermedio', uso: 'Visualización y recorridos', certificado: 'Certificado USMA · ago 2025' },
]
