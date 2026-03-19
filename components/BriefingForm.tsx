'use client'

import { useState } from 'react'
import { Briefing } from '@/lib/types'

interface Props {
  clienteId: string
  nombreCliente: string
  onEnviado: () => void
}

const BRIEFING_INICIAL: Briefing = {
  informacionGeneral: '',
  serviciosProductos: '',
  objetivosComerciales: '',
  publicoObjetivo: '',
  posicionamiento: '',
  tonoComunicacion: '',
  competencia: '',
  necesidadesEspecificas: '',
  otroInfo: '',
}

interface Campo {
  key: keyof Briefing
  label: string
  placeholder: string
  rows?: number
}

const CAMPOS: Campo[] = [
  {
    key: 'informacionGeneral',
    label: 'Información general del negocio',
    placeholder: '¿Cuándo se fundó? ¿Cuántos empleados? ¿Dónde operáis? ¿Qué os hace únicos?',
    rows: 3,
  },
  {
    key: 'serviciosProductos',
    label: 'Servicios o productos principales',
    placeholder: 'Describe qué vendéis, cuáles son vuestros productos o servicios estrella...',
    rows: 3,
  },
  {
    key: 'objetivosComerciales',
    label: 'Objetivos comerciales y de comunicación',
    placeholder: '¿Qué queréis conseguir? ¿Aumentar ventas, notoriedad de marca, nuevos clientes...?',
    rows: 3,
  },
  {
    key: 'publicoObjetivo',
    label: 'Público objetivo',
    placeholder: 'Edad, género, intereses, comportamiento de compra, zona geográfica...',
    rows: 3,
  },
  {
    key: 'posicionamiento',
    label: 'Posicionamiento y percepción deseada',
    placeholder: '¿Cómo queréis que os perciban vuestros clientes? ¿Qué valores quereis transmitir?',
    rows: 3,
  },
  {
    key: 'tonoComunicacion',
    label: 'Tono de comunicación preferido',
    placeholder: 'Formal, cercano, divertido, inspirador, técnico... ¿Hay marcas de referencia cuyo tono os guste?',
    rows: 2,
  },
  {
    key: 'competencia',
    label: 'Competencia directa y referentes',
    placeholder: '¿Quiénes son vuestros principales competidores? ¿Hay marcas (propias o del sector) que os inspiren?',
    rows: 3,
  },
  {
    key: 'necesidadesEspecificas',
    label: 'Necesidades específicas',
    placeholder: 'Social media, diseño, fotografía, vídeo... ¿Hay algo concreto que necesitéis o que hayáis echado en falta hasta ahora?',
    rows: 3,
  },
  {
    key: 'otroInfo',
    label: '¿Algo más que debamos saber?',
    placeholder: 'Cualquier información adicional que consideres relevante para trabajar juntos...',
    rows: 3,
  },
]

export default function BriefingForm({ clienteId, nombreCliente, onEnviado }: Props) {
  const [briefing, setBriefing] = useState<Briefing>(BRIEFING_INICIAL)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')

  const updateField = (key: keyof Briefing, value: string) => {
    setBriefing((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      const res = await fetch(`/api/briefing/${clienteId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(briefing),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error al enviar el briefing')
      onEnviado()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-sinag-green">
        <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
              <span className="text-white font-bold text-base">S</span>
            </div>
            <span className="text-white font-semibold">Sinag Agency</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Briefing de {nombreCliente || 'tu marca'}
          </h1>
          <p className="text-white/80 mt-2 text-sm leading-relaxed">
            Este formulario nos ayuda a conocer mejor tu negocio para poder
            trabajar juntos desde el primer día. Tómate el tiempo que necesites.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-4 py-8">
        <div className="space-y-5">
          {CAMPOS.map(({ key, label, placeholder, rows }) => (
            <div key={key} className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                {label}
              </label>
              <textarea
                value={briefing[key]}
                onChange={(e) => updateField(key, e.target.value)}
                rows={rows || 3}
                placeholder={placeholder}
                className="w-full text-sm text-gray-700 placeholder-gray-400 resize-none focus:outline-none leading-relaxed"
              />
            </div>
          ))}
        </div>

        {error && (
          <div className="mt-5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Todos los campos son opcionales, pero cuanto más detallado, mejor.
          </p>
          <button
            type="submit"
            disabled={enviando}
            className="bg-sinag-green text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-sinag-dark transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {enviando && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {enviando ? 'Enviando...' : 'Enviar briefing'}
          </button>
        </div>
      </form>
    </div>
  )
}
