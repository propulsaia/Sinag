interface Props {
  nombre?: string
  yaEnviado?: boolean
}

export default function BriefingConfirmacion({ nombre, yaEnviado }: Props) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-sinag-light flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-sinag-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {yaEnviado ? (
          <>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Briefing ya enviado</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Ya hemos recibido el briefing de <strong>{nombre || 'tu empresa'}</strong>.
              Nuestro equipo lo está revisando y se pondrá en contacto pronto.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Briefing recibido</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Muchas gracias, <strong>{nombre || ''}</strong>. Hemos recibido tu briefing
              correctamente. Nuestro equipo lo revisará y se pondrá en contacto contigo
              en los próximos días.
            </p>
          </>
        )}

        <div className="mt-6 p-4 bg-white rounded-xl border border-gray-200">
          <div className="flex items-center gap-2 justify-center">
            <div className="w-6 h-6 rounded bg-sinag-green flex items-center justify-center">
              <span className="text-white font-bold text-xs">S</span>
            </div>
            <span className="text-sm font-medium text-gray-700">Sinag Agency</span>
          </div>
        </div>
      </div>
    </div>
  )
}
