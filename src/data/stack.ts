/**
 * Stack de software (rescatado de la web anterior: herramientas y
 * certificaciones USMA 2025).
 */
export type Herramienta = {
  nombre: 'AutoCAD' | 'SketchUp' | 'D5 Render' | 'Twinmotion' | 'Photoshop'
  uso: string
  /** Certificación asociada, si la hay. */
  certificado?: string
}

export const stack: Herramienta[] = [
  { nombre: 'AutoCAD', uso: 'Planimetría técnica', certificado: 'Certificado USMA · may 2025' },
  { nombre: 'SketchUp', uso: 'Modelado 3D', certificado: 'Certificado USMA · jun 2025' },
  { nombre: 'D5 Render', uso: 'Render fotorrealista', certificado: 'Certificado USMA · ago 2025' },
  { nombre: 'Twinmotion', uso: 'Visualización y recorridos', certificado: 'Certificado USMA · ago 2025' },
  { nombre: 'Photoshop', uso: 'Postproducción y láminas' },
]
