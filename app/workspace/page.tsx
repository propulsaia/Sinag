'use client'

import { useState, useEffect } from 'react'
import { collection, query, onSnapshot } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAuth } from '@/contexts/AuthContext'
import { Cliente, ESTADO_LABELS, ClienteEstado, EQUIPO_MIEMBROS } from '@/lib/types'
import ProtectedRoute from '@/components/ProtectedRoute'
import DashboardHeader from '@/components/DashboardHeader'
import ClienteCard from '@/components/ClienteCard'

const ESTADO_ORDER: ClienteEstado[] = ['onboarding', 'briefing_pendiente', 'briefing_recibido', 'activo']

const ESTADO_SECTION_COLORS: Record<ClienteEstado, string> = {
  onboarding: 'border-gray-200 bg-gray-50',
  briefing_pendiente: 'border-gray-300 bg-gray-100',
  briefing_recibido: 'border-gray-400 bg-gray-200',
  activo: 'border-gray-900 bg-gray-900',
}

const ESTADO_BADGE_COLORS: Record<ClienteEstado, string> = {
  onboarding: 'bg-gray-100 text-gray-600',
  briefing_pendiente: 'bg-gray-200 text-gray-700',
  briefing_recibido: 'bg-gray-800 text-white',
  activo: 'bg-black text-white',
}

export default function WorkspacePage() {
  const { user } = useAuth()
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(collection(db, 'clientes'))
    const unsubscribe = onSnapshot(q, (snap) => {
      const todos = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Cliente))
      const email = user?.email || ''
      // Obtener el nombre del usuario a partir de su email (para clientes legacy sin equipoEmails)
      const nombreUsuario = EQUIPO_MIEMBROS.find((m) => m.email === email)?.nombre || ''
      const miClientes = todos.filter(
        (c) =>
          c.responsableEmail === email ||
          (c.equipoEmails && c.equipoEmails.includes(email)) ||
          // Fallback para clientes creados antes de añadir los campos de email
          (nombreUsuario && (c.responsable === nombreUsuario || (c.equipo && c.equipo.includes(nombreUsuario))))
      )
      setClientes(miClientes)
      setLoading(false)
    })
    return unsubscribe
  }, [user])

  const porEstado = ESTADO_ORDER.reduce((acc, estado) => {
    acc[estado] = clientes.filter((c) => c.estado === estado)
    return acc
  }, {} as Record<ClienteEstado, Cliente[]>)

  const estadosConClientes = ESTADO_ORDER.filter((e) => porEstado[e].length > 0)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header personal */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Mi espacio</h1>
            <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-sinag-green border-t-transparent rounded-full animate-spin" />
            </div>
          ) : clientes.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-700 mb-1">Sin clientes asignados</h2>
              <p className="text-sm text-gray-400 max-w-xs mx-auto">
                Aparecerán aquí los clientes donde figures como responsable o miembro del equipo.
              </p>
              <p className="text-xs text-gray-400 mt-3">
                Asegúrate de que tu email ({user?.email}) coincide con el configurado en{' '}
                <code className="bg-gray-100 px-1 rounded">lib/types.ts</code>
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Resumen rápido */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ESTADO_ORDER.map((estado) => (
                  <div
                    key={estado}
                    className={`rounded-xl border p-3 ${ESTADO_SECTION_COLORS[estado]}`}
                  >
                    <p className="text-xs text-gray-500 mb-0.5">{ESTADO_LABELS[estado]}</p>
                    <p className={`text-2xl font-bold ${estado === 'activo' ? 'text-white' : estado === 'briefing_recibido' ? 'text-white' : 'text-gray-900'}`}>
                      {porEstado[estado].length}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clientes agrupados por estado */}
              {estadosConClientes.map((estado) => (
                <div key={estado}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${ESTADO_BADGE_COLORS[estado]}`}>
                      {ESTADO_LABELS[estado]}
                    </span>
                    <span className="text-sm text-gray-400">{porEstado[estado].length} cliente{porEstado[estado].length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="space-y-2">
                    {porEstado[estado].map((cliente) => (
                      <ClienteCard key={cliente.id} cliente={cliente} compact />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}
