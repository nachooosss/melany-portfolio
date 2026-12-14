import {
  ArrowRight,
  Briefcase,
  ChevronUp,
  Compass,
  Download,
  FileText,
  Home,
  ImageIcon,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Send,
  type LucideIcon,
} from 'lucide-react'
import type { CanalId } from '../data/contacto'

/** Iconos rescatados de la web anterior (lucide-react, trazo fino). */
export const iconoCanal: Record<CanalId, LucideIcon> = {
  whatsapp: MessageCircle,
  email: Mail,
  telefono: Phone,
  instagram: Instagram,
  linkedin: Linkedin,
  cv: Download,
}

/** Iconos para accesos de navegación del menú rápido. */
export const iconoSeccion = {
  inicio: Home,
  proyectos: ImageIcon,
  contacto: Send,
  concepto: Compass,
  materialidad: Layers,
  planos: FileText,
  indice: Briefcase,
  siguiente: ArrowRight,
} satisfies Record<string, LucideIcon>

export type SeccionIcono = keyof typeof iconoSeccion

export { ChevronUp, Plus }

/** Grosor de trazo común, igual que en la web anterior. */
export const STROKE = 1.7
