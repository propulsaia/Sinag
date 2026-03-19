export type ClienteEstado = 'onboarding' | 'briefing_pendiente' | 'briefing_recibido' | 'activo'

export type Sector =
  | 'Restauración'
  | 'Salud'
  | 'Retail'
  | 'Servicios'
  | 'Marca de producto'
  | 'Otro'

export type Servicio =
  | 'Social media'
  | 'Estrategia'
  | 'Fotografía'
  | 'Vídeo/Reels'
  | 'Diseño gráfico'
  | 'Publicidad'

export type EstadoProduccion = 'pendiente' | 'en_progreso' | 'completado'

export interface Briefing {
  informacionGeneral: string
  serviciosProductos: string
  objetivosComerciales: string
  publicoObjetivo: string
  posicionamiento: string
  tonoComunicacion: string
  competencia: string
  necesidadesEspecificas: string
  otroInfo: string
}

export interface NotaSeccion {
  id: string
  titulo: string
  contenido: string
  url?: string
  fecha: string
  autor: string
}

export interface TareaProduccion {
  id: string
  titulo: string
  descripcion: string
  estado: EstadoProduccion
  tipo: string
  fecha: string
  autor: string
}

export interface Cliente {
  id: string
  nombre: string
  sector: Sector
  emailContacto: string
  web: string
  fechaInicio: string
  servicios: Servicio[]
  responsable: string
  responsableEmail: string
  equipo: string[]
  equipoEmails: string[]
  notasInternas: string
  estado: ClienteEstado
  fechaAlta: string
  fechaEmailOnboarding?: string
  briefing?: Briefing
  fechaBriefing?: string
  incluirVideo: boolean
  incluirBriefing: boolean
  incluirCalendly: boolean
  // Secciones internas
  documentacion?: NotaSeccion[]
  estrategia?: NotaSeccion[]
  produccion?: TareaProduccion[]
  analisis?: NotaSeccion[]
}

export interface NuevoClienteForm {
  nombre: string
  sector: Sector | ''
  emailContacto: string
  web: string
  fechaInicio: string
  servicios: Servicio[]
  responsable: string
  responsableEmail: string
  equipo: string[]
  equipoEmails: string[]
  notasInternas: string
  incluirVideo: boolean
  incluirBriefing: boolean
  incluirCalendly: boolean
}

export const SECTORES: Sector[] = [
  'Restauración',
  'Salud',
  'Retail',
  'Servicios',
  'Marca de producto',
  'Otro',
]

export const SERVICIOS: Servicio[] = [
  'Social media',
  'Estrategia',
  'Fotografía',
  'Vídeo/Reels',
  'Diseño gráfico',
  'Publicidad',
]

// Actualiza estos nombres y emails con los del equipo real de Sinag
export const EQUIPO_MIEMBROS: { nombre: string; email: string }[] = [
  { nombre: 'Ana García', email: 'ana@sinag.agency' },
  { nombre: 'Carlos López', email: 'carlos@sinag.agency' },
  { nombre: 'María Martínez', email: 'maria@sinag.agency' },
  { nombre: 'Juan Rodríguez', email: 'juan@sinag.agency' },
  { nombre: 'Laura Sánchez', email: 'laura@sinag.agency' },
  { nombre: 'Pedro Fernández', email: 'pedro@sinag.agency' },
]

export const ESTADO_LABELS: Record<ClienteEstado, string> = {
  onboarding: 'Onboarding',
  briefing_pendiente: 'Briefing pendiente',
  briefing_recibido: 'Briefing recibido',
  activo: 'Activo',
}

export const ESTADO_COLORS: Record<ClienteEstado, string> = {
  onboarding: 'bg-gray-100 text-gray-600',
  briefing_pendiente: 'bg-gray-200 text-gray-700',
  briefing_recibido: 'bg-gray-800 text-white',
  activo: 'bg-black text-white',
}

export const TIPOS_PRODUCCION = [
  'Post',
  'Story',
  'Reel',
  'Fotografía',
  'Vídeo',
  'Diseño',
  'Copy',
  'Campaña',
  'Otro',
]

export const ESTADO_PRODUCCION_LABELS: Record<EstadoProduccion, string> = {
  pendiente: 'Pendiente',
  en_progreso: 'En progreso',
  completado: 'Completado',
}

export const ESTADO_PRODUCCION_COLORS: Record<EstadoProduccion, string> = {
  pendiente: 'bg-gray-100 text-gray-600',
  en_progreso: 'bg-gray-700 text-white',
  completado: 'bg-black text-white',
}
