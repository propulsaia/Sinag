import { NuevoClienteForm } from '@/lib/types'

interface Props {
  form: NuevoClienteForm
  onChange: (data: Partial<NuevoClienteForm>) => void
}

export default function Paso3Onboarding({ form, onChange }: Props) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-3">Incluir en el email</h3>
        <div className="space-y-2.5">
          {[
            { key: 'incluirBriefing', label: 'Enlace al formulario de briefing', desc: 'Recomendado' },
            { key: 'incluirVideo', label: 'Vídeo de presentación del equipo', desc: '' },
            { key: 'incluirCalendly', label: 'Enlace Calendly de bienvenida', desc: '' },
          ].map(({ key, label, desc }) => (
            <label key={key} className="flex items-start gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={form[key as keyof NuevoClienteForm] as boolean}
                onChange={(e) => onChange({ [key]: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-sinag-green focus:ring-sinag-green cursor-pointer mt-0.5"
              />
              <div>
                <span className="text-sm text-gray-700 group-hover:text-gray-900">{label}</span>
                {desc && <span className="ml-1.5 text-xs text-sinag-green font-medium">{desc}</span>}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Email preview */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Vista previa del email</h3>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-sinag-green px-5 py-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded bg-white/20 flex items-center justify-center">
                <span className="text-white font-bold text-xs">S</span>
              </div>
              <span className="text-white font-semibold text-sm">Sinag Agency</span>
            </div>
          </div>
          <div className="bg-white px-5 py-4 text-sm text-gray-700 space-y-3">
            <p>
              <strong>Asunto:</strong>{' '}
              <span className="text-gray-900">
                Bienvenido/a a Sinag, {form.nombre || '[Nombre del cliente]'}
              </span>
            </p>
            <div className="border-t border-gray-100 pt-3 space-y-2 text-gray-600 leading-relaxed">
              <p>
                Hola <strong>{form.nombre || '[Nombre]'}</strong>,
              </p>
              <p>
                Nos alegramos de empezar a trabajar juntos. En Sinag nos encargaremos de llevar
                vuestra presencia digital al siguiente nivel.
              </p>
              {form.incluirBriefing && (
                <div className="bg-sinag-light border border-sinag-green/20 rounded-lg px-3 py-2.5 mt-2">
                  <p className="font-medium text-sinag-green text-xs mb-1">Formulario de briefing</p>
                  <p className="text-xs text-gray-500 break-all">
                    {baseUrl}/briefing/<span className="font-mono">[id-cliente]</span>
                  </p>
                </div>
              )}
              {form.incluirVideo && (
                <p className="text-xs text-gray-500 italic">+ Enlace al vídeo de presentación</p>
              )}
              {form.incluirCalendly && (
                <p className="text-xs text-gray-500 italic">+ Enlace Calendly para reunión de bienvenida</p>
              )}
              <p className="pt-1">
                ¡Bienvenido/a al equipo!<br />
                <strong>El equipo de Sinag</strong>
              </p>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3 text-xs text-gray-400 text-center border-t border-gray-100">
            Este email se enviará a <strong>{form.emailContacto || '[email del cliente]'}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
