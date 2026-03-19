import { NuevoClienteForm, SECTORES, SERVICIOS, Sector, Servicio } from '@/lib/types'

interface Props {
  form: NuevoClienteForm
  onChange: (data: Partial<NuevoClienteForm>) => void
}

export default function Paso1DatosBasicos({ form, onChange }: Props) {
  const toggleServicio = (s: Servicio) => {
    const existe = form.servicios.includes(s)
    onChange({
      servicios: existe ? form.servicios.filter((x) => x !== s) : [...form.servicios, s],
    })
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Nombre del cliente <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.nombre}
          onChange={(e) => onChange({ nombre: e.target.value })}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent"
          placeholder="Ej. Restaurante El Rincón"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Sector <span className="text-red-500">*</span>
        </label>
        <select
          value={form.sector}
          onChange={(e) => onChange({ sector: e.target.value as Sector })}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent bg-white"
        >
          <option value="">Seleccionar sector</option>
          {SECTORES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Email de contacto <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={form.emailContacto}
          onChange={(e) => onChange({ emailContacto: e.target.value })}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent"
          placeholder="cliente@empresa.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Web o Instagram
        </label>
        <input
          type="text"
          value={form.web}
          onChange={(e) => onChange({ web: e.target.value })}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent"
          placeholder="www.ejemplo.com o @ejemplo"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Fecha de inicio
        </label>
        <input
          type="date"
          value={form.fechaInicio}
          onChange={(e) => onChange({ fechaInicio: e.target.value })}
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green focus:border-transparent bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Servicios contratados
        </label>
        <div className="grid grid-cols-2 gap-2">
          {SERVICIOS.map((s) => (
            <label key={s} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={form.servicios.includes(s)}
                onChange={() => toggleServicio(s)}
                className="w-4 h-4 rounded border-gray-300 text-sinag-green focus:ring-sinag-green cursor-pointer"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{s}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
