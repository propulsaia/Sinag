'use client'

import { useState } from 'react'
import { Cliente, NotaSeccion } from '@/lib/types'
import { useSeccion } from '@/lib/useSeccion'

interface Props { cliente: Cliente }

export default function SeccionDocumentacion({ cliente }: Props) {
  const items = cliente.documentacion || []
  const { agregar, eliminar, guardando } = useSeccion<NotaSeccion>(cliente.id, 'documentacion', items)

  const [abierto, setAbierto] = useState(false)
  const [titulo, setTitulo] = useState('')
  const [contenido, setContenido] = useState('')
  const [url, setUrl] = useState('')

  const handleAgregar = async () => {
    if (!titulo.trim()) return
    await agregar({ titulo, contenido, url } as Omit<NotaSeccion, 'id' | 'fecha' | 'autor'>)
    setTitulo('')
    setContenido('')
    setUrl('')
    setAbierto(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{items.length} documento{items.length !== 1 ? 's' : ''}</p>
        <button
          onClick={() => setAbierto(true)}
          className="bg-sinag-green text-white px-3.5 py-2 rounded-lg text-sm font-medium hover:bg-sinag-dark transition flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Añadir
        </button>
      </div>

      {abierto && (
        <div className="bg-white rounded-xl border border-sinag-green/30 p-4 space-y-3">
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Título del documento *"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green"
          />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enlace (Google Drive, Notion, Figma...)"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sinag-green"
          />
          <textarea
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            placeholder="Notas o descripción..."
            rows={3}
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
          <p className="text-gray-400 text-sm">Sin documentos todavía. Añade el primero.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{item.titulo}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-sinag-green hover:underline mt-0.5 block truncate"
                    >
                      {item.url}
                    </a>
                  )}
                  {item.contenido && (
                    <p className="text-sm text-gray-600 mt-1.5 whitespace-pre-wrap">{item.contenido}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    {item.autor} · {new Date(item.fecha).toLocaleDateString('es-ES')}
                  </p>
                </div>
                <button
                  onClick={() => eliminar(item.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-400 transition flex-shrink-0"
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
