'use client'

import { useState, useEffect } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import BriefingForm from '@/components/BriefingForm'
import BriefingConfirmacion from '@/components/BriefingConfirmacion'
import BriefingNotFound from '@/components/BriefingNotFound'

interface Props {
  params: { clienteId: string }
}

export default function BriefingPage({ params }: Props) {
  const { clienteId } = params
  const [nombreCliente, setNombreCliente] = useState('')
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    const cargarCliente = async () => {
      try {
        const snap = await getDoc(doc(db, 'clientes', clienteId))
        if (!snap.exists()) {
          setNotFound(true)
        } else {
          const data = snap.data()
          setNombreCliente(data.nombre || '')
          if (data.estado === 'briefing_recibido' || data.estado === 'activo') {
            setEnviado(true)
          }
        }
      } catch {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    cargarCliente()
  }, [clienteId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-sinag-green border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (notFound) return <BriefingNotFound />

  if (enviado) return <BriefingConfirmacion nombre={nombreCliente} yaEnviado />

  return (
    <BriefingForm
      clienteId={clienteId}
      nombreCliente={nombreCliente}
      onEnviado={() => setEnviado(true)}
    />
  )
}
