'use client'

import { useState, useEffect } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Cliente } from '@/lib/types'
import ProtectedRoute from '@/components/ProtectedRoute'
import DashboardHeader from '@/components/DashboardHeader'
import ClienteCard from '@/components/ClienteCard'
import NuevoClienteModal from '@/components/NuevoClienteModal'

export default function DashboardPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [filtroEstado, setFiltroEstado] = useState<string>('todos')

  useEffect(() => {
    const q = query(collection(db, 'clientes'), orderBy('fechaAlta', 'desc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Cliente))
      setClientes(data)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const clientesFiltrados = filtroEstado === 'todos'
    ? clientes
    : clientes.filter((c) => c.estado === filtroEstado)

  const estadisticas = {
    total: clientes.length,
    onboarding: clientes.filter((c) => c.estado === 'onboarding').length,
    briefing_pendiente: clientes.filter((c) => c.estado === 'briefing_pendiente').length,
    briefing_recibido: clientes.filter((c) => c.estado === 'briefing_recibido').length,
    activo: clientes.filter((c) => c.estado === 'activo').length,
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader onNuevoCliente={() => setShowModal(true)} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Estadísticas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total clientes', value: estadisticas.total, color: 'text-gray-900' },
              { label: 'Briefing pendiente', value: estadisticas.briefing_pendiente, color: 'text-amber-600' },
              { label: 'Briefing recibido', value: estadisticas.briefing_recibido, color: 'text-purple-600' },
              { label: 'Activos', value: estadisticas.activo, color: 'text-emerald-600' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-4">
                <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Filtros */}
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            {[
              { value: 'todos', label: 'Todos' },
              { value: 'onboarding', label: 'Onboarding' },
              { value: 'briefing_pendiente', label: 'Briefing pendiente' },
              { value: 'briefing_recibido', label: 'Briefing recibido' },
              { value: 'activo', label: 'Activos' },
            ].map((f) => (
              <button
                key={f.value}
                onClick={() => setFiltroEstado(f.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  filtroEstado === f.value
                    ? 'bg-sinag-green text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-sinag-green hover:text-sinag-green'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Lista de clientes */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-sinag-green border-t-transparent rounded-full animate-spin" />
            </div>
          ) : clientesFiltrados.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-gray-500 font-medium">
                {filtroEstado === 'todos' ? 'No hay clientes aún' : 'No hay clientes con este estado'}
              </p>
              {filtroEstado === 'todos' && (
                <button
                  onClick={() => setShowModal(true)}
                  className="mt-4 text-sm text-sinag-green hover:underline"
                >
                  Dar de alta el primer cliente
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {clientesFiltrados.map((cliente) => (
                <ClienteCard key={cliente.id} cliente={cliente} />
              ))}
            </div>
          )}
        </main>

        {showModal && (
          <NuevoClienteModal onClose={() => setShowModal(false)} />
        )}
      </div>
    </ProtectedRoute>
  )
}
