'use client'

import { useState } from 'react'
import { Cliente, TareaProduccion, EstadoProduccion, TIPOS_PRODUCCION, ESTADO_PRODUCCION_LABELS, ESTADO_PRODUCCION_COLORS } from '@/lib/types'
import { useSeccion } from '@/lib/useSeccion'

interface Props { cliente: Cliente }

export default function SeccionProduccion({ cliente }: Props) {
  const items = cliente.produccion || []
  const { agregar, eliminar, actualizar, guardando } = useSeccion<TareaProduccion>(cliente.id, 'produccion', items)

  const [abierto, setAbierto] = useState(false)
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [tipo, setTipo] = useState('')
  const [estado, setEstado] = useState<EstadoProduccion>('pendiente')

  const handleAgregar = async () => {
    if (!titulo.trim()) return
    await agregar({ titulo, descripcion, tipo, estado } as Omit<TareaProduccion, 'id' | 'fecha' | 'autor'>)
    setTitulo('')
    setDescripcion('')
    setTipo('')
    setEstado('pendiente')
    setAbierto(false)
  }

  const pendientes = items.filter((i) => i.estado === 'pendiente')
  const enProgreso = items.filter((i) => i.estado === 'en_progreso')
  const completados = items.filter((i) => i.estado === 'completado')

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span>{pendientes.length} pendiente{pendientes.length !== 1 ? 's' : ''}</span>
          <span className="text-gray-300">·</span>
          <span>{enProgreso.length} en progreso</span>
          <span className="text-gray-300">·</span>
          <span>{completados.length} completado{completados.length !== 1 ? 's' : ''}</span>
        </div>
        <button
          onClick={() => setAbierto(true)}
          className="bg-sinag-green text-white px-3.5 py-2 rounded-lg text-sm font-medium hover:bg-sinag-dark transition flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nueva tarea
        </button>
      </div>

      {abierto && (
        <div className="bg-white rounded-xl border border-sinag-green/30 p-4 space-y-3">
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Título de la tarea *"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green"
            autoFocus
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green bg-white"
            >
              <option value="">Tipo</option>
              {TIPOS_PRODUCCION.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              value={estado}
              onChange={(e) => setEstado(e.target.value as EstadoProduccion)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green bg-white"
            >
              {(Object.keys(ESTADO_PRODUCCION_LABELS) as EstadoProduccion[]).map((e) => (
                <option key={e} value={e}>{ESTADO_PRODUCCION_LABELS[e]}</option>
              ))}
            </select>
          </div>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Descripción (opcional)..."
            rows={2}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green resize-none"
          />
          <div className="flex gap-2 justify-end">
            <button onClick={() => setAbierto(false)} className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700">
              Cancelar
            </button>
            <button
              onClick={handleAgregar}
              disabled={guardando || !titulo.trim()}
              className="bg-sinag-green text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-sinag-dark transition disabled:opacity-50"
            >
              {guardando ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </div>
      )}

      {items.length === 0 && !abierto ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-400 text-sm">Sin tareas de producción todavía.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium text-sm text-gray-900">{item.titulo}</p>
                  {item.tipo && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{item.tipo}</span>
                  )}
                </div>
                {item.descripcion && (
                  <p className="text-sm text-gray-500 mt-1">{item.descripcion}</p>
                )}
                <p className="text-xs text-gray-400 mt-1.5">
                  {item.autor} · {new Date(item.fecha).toLocaleDateString('es-ES')}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <select
                  value={item.estado}
                  onChange={(e) => actualizar(item.id, { estado: e.target.value as EstadoProduccion })}
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border-0 focus:ring-2 focus:ring-sinag-green cursor-pointer ${ESTADO_PRODUCCION_COLORS[item.estado]}`}
                >
                  {(Object.keys(ESTADO_PRODUCCION_LABELS) as EstadoProduccion[]).map((e) => (
                    <option key={e} value={e}>{ESTADO_PRODUCCION_LABELS[e]}</option>
                  ))}
                </select>
                <button
                  onClick={() => eliminar(item.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-400 transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
