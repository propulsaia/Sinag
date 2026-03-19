'use client'

import { useState, useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Cliente } from '@/lib/types'
import Link from 'next/link'
import ProtectedRoute from '@/components/ProtectedRoute'
import DashboardHeader from '@/components/DashboardHeader'
import { ESTADO_LABELS, ESTADO_COLORS } from '@/lib/types'
import SeccionInformacion from '@/components/secciones/SeccionInformacion'
import SeccionDocumentacion from '@/components/secciones/SeccionDocumentacion'
import SeccionEstrategia from '@/components/secciones/SeccionEstrategia'
import SeccionProduccion from '@/components/secciones/SeccionProduccion'
import SeccionAnalisis from '@/components/secciones/SeccionAnalisis'

type Tab = 'informacion' | 'documentacion' | 'estrategia' | 'produccion' | 'analisis'

const TABS: { id: Tab; label: string }[] = [
  { id: 'informacion', label: 'Información' },
  { id: 'documentacion', label: 'Documentación' },
  { id: 'estrategia', label: 'Estrategia' },
  { id: 'produccion', label: 'Producción' },
  { id: 'analisis', label: 'Análisis' },
]

export default function ClienteDetallePage({
  params,
}: {
  params: { clienteId: string }
}) {
  const { clienteId } = params
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<Tab>('informacion')

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'clientes', clienteId), (snap) => {
      if (snap.exists()) {
        setCliente({ id: snap.id, ...snap.data() } as Cliente)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [clienteId])

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-sinag-green border-t-transparent rounded-full animate-spin" />
        </div>
      </ProtectedRoute>
    )
  }

  if (!cliente) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-500">Cliente no encontrado.</p>
        </div>
      </ProtectedRoute>
    )
  }

  const badgeClass = ESTADO_COLORS[cliente.estado] || 'bg-gray-100 text-gray-700'

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
            <Link href="/dashboard" className="hover:text-sinag-green transition">
              Clientes
            </Link>
            <span>/</span>
            <span className="text-gray-700 font-medium">{cliente.nombre}</span>
          </div>

          {/* Client header */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-sinag-light flex items-center justify-center flex-shrink-0">
                  <span className="text-sinag-green font-bold text-xl">
                    {cliente.nombre.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">{cliente.nombre}</h1>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-sm text-gray-500">{cliente.sector}</span>
                    {cliente.responsable && (
                      <>
                        <span className="text-gray-300">·</span>
                        <span className="text-sm text-gray-500">{cliente.responsable}</span>
                      </>
                    )}
                    {cliente.fechaInicio && (
                      <>
                        <span className="text-gray-300">·</span>
                        <span className="text-sm text-gray-500">
                          Inicio: {new Date(cliente.fechaInicio).toLocaleDateString('es-ES')}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <span className={`text-sm font-medium px-3 py-1.5 rounded-full ${badgeClass}`}>
                {ESTADO_LABELS[cliente.estado]}
              </span>
            </div>

            {cliente.servicios?.length > 0 && (
              <div className="flex gap-2 mt-4 flex-wrap">
                {cliente.servicios.map((s) => (
                  <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 mb-6 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 min-w-[90px] px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-sinag-green text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div>
            {tab === 'informacion' && <SeccionInformacion cliente={cliente} />}
            {tab === 'documentacion' && <SeccionDocumentacion cliente={cliente} />}
            {tab === 'estrategia' && <SeccionEstrategia cliente={cliente} />}
            {tab === 'produccion' && <SeccionProduccion cliente={cliente} />}
            {tab === 'analisis' && <SeccionAnalisis cliente={cliente} />}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
