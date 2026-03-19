import { NuevoClienteForm, EQUIPO_MIEMBROS } from '@/lib/types'

interface Props {
  form: NuevoClienteForm
  onChange: (data: Partial<NuevoClienteForm>) => void
}

export default function Paso2Equipo({ form, onChange }: Props) {
  const toggleMiembro = (nombre: string, email: string) => {
    const existe = form.equipo.includes(nombre)
    onChange({
      equipo: existe ? form.equipo.filter((m) => m !== nombre) : [...form.equipo, nombre],
      equipoEmails: existe
        ? form.equipoEmails.filter((e) => e !== email)
        : [...form.equipoEmails, email],
    })
  }

  const handleResponsable = (nombre: string) => {
    const miembro = EQUIPO_MIEMBROS.find((m) => m.nombre === nombre)
    onChange({
      responsable: nombre,
      responsableEmail: miembro?.email || '',
    })
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Responsable principal
        </label>
        <select
          value={form.responsable}
          onChange={(e) => handleResponsable(e.target.value)}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent bg-white"
        >
          <option value="">Seleccionar responsable</option>
          {EQUIPO_MIEMBROS.map((m) => (
            <option key={m.email} value={m.nombre}>{m.nombre}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Equipo asignado
        </label>
        <div className="space-y-2">
          {EQUIPO_MIEMBROS.map((m) => (
            <label key={m.email} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.equipo.includes(m.nombre)}
                onChange={() => toggleMiembro(m.nombre, m.email)}
                className="w-4 h-4 rounded border-gray-300 text-sinag-green focus:ring-sinag-green cursor-pointer"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{m.nombre}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Notas internas
          <span className="ml-1 text-xs text-gray-400 font-normal">(no se envían al cliente)</span>
        </label>
        <textarea
          value={form.notasInternas}
          onChange={(e) => onChange({ notasInternas: e.target.value })}
          rows={4}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent resize-none"
          placeholder="Contexto interno, notas del equipo comercial..."
        />
      </div>
    </div>
  )
}
