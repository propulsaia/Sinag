import Link from 'next/link'
import { Cliente, ESTADO_LABELS, ESTADO_COLORS } from '@/lib/types'

interface Props {
  cliente: Cliente
  compact?: boolean
}

export default function ClienteCard({ cliente, compact }: Props) {
  const badgeClass = ESTADO_COLORS[cliente.estado] || 'bg-gray-100 text-gray-700'

  return (
    <Link href={`/dashboard/clientes/${cliente.id}`}>
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 hover:border-sinag-green hover:shadow-sm transition cursor-pointer">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-sinag-light flex items-center justify-center flex-shrink-0">
              <span className="text-sinag-green font-semibold text-sm">
                {cliente.nombre.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{cliente.nombre}</h3>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <span className="text-xs text-gray-500">{cliente.sector}</span>
                {cliente.responsable && (
                  <>
                    <span className="text-gray-300">·</span>
                    <span className="text-xs text-gray-500">{cliente.responsable}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {!compact && cliente.servicios?.length > 0 && (
              <div className="hidden sm:flex gap-1 flex-wrap justify-end max-w-[200px]">
                {cliente.servicios.slice(0, 2).map((s) => (
                  <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                    {s}
                  </span>
                ))}
                {cliente.servicios.length > 2 && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                    +{cliente.servicios.length - 2}
                  </span>
                )}
              </div>
            )}
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${badgeClass}`}>
              {ESTADO_LABELS[cliente.estado]}
            </span>
          </div>
        </div>

        {!compact && cliente.emailContacto && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-4 text-xs text-gray-400">
            <span>{cliente.emailContacto}</span>
            {cliente.fechaAlta && (
              <span>Alta: {new Date(cliente.fechaAlta).toLocaleDateString('es-ES')}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
