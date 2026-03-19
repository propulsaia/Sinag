import { Cliente } from '@/lib/types'

interface Props { cliente: Cliente }

function Campo({ label, value }: { label: string; value?: string | string[] }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null
  return (
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      {Array.isArray(value) ? (
        <div className="flex flex-wrap gap-1.5">
          {value.map((v) => (
            <span key={v} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg">{v}</span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-800">{value}</p>
      )}
    </div>
  )
}

export default function SeccionInformacion({ cliente }: Props) {
  return (
    <div className="space-y-4">
      {/* Datos del cliente */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Datos de contacto</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Campo label="Email de contacto" value={cliente.emailContacto} />
          <Campo label="Web / Instagram" value={cliente.web} />
          <Campo label="Sector" value={cliente.sector} />
          <Campo label="Fecha de inicio" value={
            cliente.fechaInicio
              ? new Date(cliente.fechaInicio).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
              : undefined
          } />
          <Campo label="Servicios contratados" value={cliente.servicios} />
          <Campo label="Alta en Sinag" value={
            cliente.fechaAlta
              ? new Date(cliente.fechaAlta).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
              : undefined
          } />
        </div>
      </div>

      {/* Equipo */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Equipo asignado</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Campo label="Responsable" value={cliente.responsable} />
          <Campo label="Equipo" value={cliente.equipo} />
        </div>
        {cliente.notasInternas && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1.5">Notas internas</p>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{cliente.notasInternas}</p>
          </div>
        )}
      </div>

      {/* Briefing */}
      {cliente.briefing && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Briefing del cliente</h3>
            {cliente.fechaBriefing && (
              <span className="text-xs text-gray-400">
                Recibido el {new Date(cliente.fechaBriefing).toLocaleDateString('es-ES')}
              </span>
            )}
          </div>
          <div className="space-y-4">
            {[
              { label: 'Información general', value: cliente.briefing.informacionGeneral },
              { label: 'Servicios / Productos', value: cliente.briefing.serviciosProductos },
              { label: 'Objetivos comerciales', value: cliente.briefing.objetivosComerciales },
              { label: 'Público objetivo', value: cliente.briefing.publicoObjetivo },
              { label: 'Posicionamiento deseado', value: cliente.briefing.posicionamiento },
              { label: 'Tono de comunicación', value: cliente.briefing.tonoComunicacion },
              { label: 'Competencia y referentes', value: cliente.briefing.competencia },
              { label: 'Necesidades específicas', value: cliente.briefing.necesidadesEspecificas },
              { label: 'Información adicional', value: cliente.briefing.otroInfo },
            ].map(({ label, value }) =>
              value ? (
                <div key={label}>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{value}</p>
                </div>
              ) : null
            )}
          </div>
        </div>
      )}

      {!cliente.briefing && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-sm text-amber-700 font-medium">Briefing pendiente</p>
          <p className="text-xs text-amber-600 mt-1">
            El cliente aún no ha completado el formulario de briefing.
          </p>
        </div>
      )}
    </div>
  )
}
