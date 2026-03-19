export default function BriefingNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Enlace no válido</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Este enlace de briefing no existe o ha caducado. Si crees que hay un error,
          contacta con el equipo de Sinag.
        </p>
      </div>
    </div>
  )
}
