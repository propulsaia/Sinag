import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebaseAdmin'
import { Briefing } from '@/lib/types'

export async function POST(
  req: NextRequest,
  { params }: { params: { clienteId: string } }
) {
  try {
    const { clienteId } = params
    const briefing: Briefing = await req.json()

    // Verificar que el cliente existe
    const clienteSnap = await adminDb.collection('clientes').doc(clienteId).get()
    if (!clienteSnap.exists) {
      return NextResponse.json({ error: 'Cliente no encontrado' }, { status: 404 })
    }

    // Guardar briefing y actualizar estado
    await adminDb.collection('clientes').doc(clienteId).update({
      briefing,
      estado: 'briefing_recibido',
      fechaBriefing: new Date().toISOString(),
    })

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    console.error('Error al guardar briefing:', err)
    const message = err instanceof Error ? err.message : 'Error interno del servidor'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
