'use client'

import { useState } from 'react'
import { NuevoClienteForm } from '@/lib/types'
import Paso1DatosBasicos from './modal/Paso1DatosBasicos'
import Paso2Equipo from './modal/Paso2Equipo'
import Paso3Onboarding from './modal/Paso3Onboarding'

interface Props {
  onClose: () => void
}

const FORM_INICIAL: NuevoClienteForm = {
  nombre: '',
  sector: '',
  emailContacto: '',
  web: '',
  fechaInicio: '',
  servicios: [],
  responsable: '',
  responsableEmail: '',
  equipo: [],
  equipoEmails: [],
  notasInternas: '',
  incluirVideo: false,
  incluirBriefing: true,
  incluirCalendly: false,
}


export default function NuevoClienteModal({ onClose }: Props) {
  const [paso, setPaso] = useState(1)
  const [form, setForm] = useState<NuevoClienteForm>(FORM_INICIAL)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')

  const updateForm = (data: Partial<NuevoClienteForm>) => {
    setForm((prev) => ({ ...prev, ...data }))
  }

  const handleSubmit = async () => {
    setEnviando(true)
    setError('')
    try {
      const res = await fetch('/api/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error al dar de alta el cliente')
      onClose()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Nuevo cliente</h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-400"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Steps */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 transition ${
                  paso > n
                    ? 'bg-sinag-green text-white'
                    : paso === n
                    ? 'bg-sinag-green text-white ring-4 ring-sinag-light'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {paso > n ? (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : n}
                </div>
                <span className={`text-xs hidden sm:block ${paso === n ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
                  {n === 1 ? 'Datos básicos' : n === 2 ? 'Equipo' : 'Onboarding'}
                </span>
                {n < 3 && <div className={`flex-1 h-px ${paso > n ? 'bg-sinag-green' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {paso === 1 && <Paso1DatosBasicos form={form} onChange={updateForm} />}
          {paso === 2 && <Paso2Equipo form={form} onChange={updateForm} />}
          {paso === 3 && <Paso3Onboarding form={form} onChange={updateForm} />}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          {error && (
            <div className="mb-3 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setPaso((p) => p - 1)}
              disabled={paso === 1}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-0 disabled:pointer-events-none transition"
            >
              Atrás
            </button>
            {paso < 3 ? (
              <button
                onClick={() => setPaso((p) => p + 1)}
                disabled={
                  (paso === 1 && (!form.nombre || !form.emailContacto || !form.sector))
                }
                className="bg-sinag-green text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-sinag-dark transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={enviando}
                className="bg-sinag-green text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-sinag-dark transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {enviando && (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                {enviando ? 'Enviando...' : 'Dar de alta y enviar email'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
