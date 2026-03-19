import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebaseAdmin'
import { Resend } from 'resend'
import { generarEmailBienvenida } from '@/lib/emailTemplate'
import { NuevoClienteForm } from '@/lib/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const form: NuevoClienteForm = await req.json()

    if (!form.nombre || !form.emailContacto || !form.sector) {
      return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 })
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const ahora = new Date().toISOString()

    // 1. Crear documento en Firestore con Admin SDK (bypasea las reglas de seguridad)
    const docRef = await adminDb.collection('clientes').add({
      nombre: form.nombre,
      sector: form.sector,
      emailContacto: form.emailContacto,
      web: form.web || '',
      fechaInicio: form.fechaInicio || '',
      servicios: form.servicios || [],
      responsable: form.responsable || '',
      responsableEmail: form.responsableEmail || '',
      equipo: form.equipo || [],
      equipoEmails: form.equipoEmails || [],
      notasInternas: form.notasInternas || '',
      estado: 'briefing_pendiente',
      fechaAlta: ahora,
      incluirVideo: form.incluirVideo,
      incluirBriefing: form.incluirBriefing,
      incluirCalendly: form.incluirCalendly,
      fechaEmailOnboarding: null,
    })

    const clienteId = docRef.id

    // 2. Enviar email (si falla, el cliente ya está creado — no bloqueamos)
    let emailEnviado = false
    try {
      const htmlEmail = generarEmailBienvenida({
        nombre: form.nombre,
        clienteId,
        incluirBriefing: form.incluirBriefing,
        incluirVideo: form.incluirVideo,
        incluirCalendly: form.incluirCalendly,
        baseUrl,
      })

      await resend.emails.send({
        from: 'Sinag Agency <onboarding@sinag.agency>',
        to: form.emailContacto,
        subject: `Bienvenido/a a Sinag, ${form.nombre}`,
        html: htmlEmail,
      })

      emailEnviado = true

      // 3. Actualizar fecha de envío del email
      await adminDb.collection('clientes').doc(clienteId).update({
        fechaEmailOnboarding: new Date().toISOString(),
      })
    } catch (emailErr) {
      // El email falló pero el cliente está creado — logueamos y seguimos
      console.error('Error al enviar email (cliente creado igualmente):', emailErr)
    }

    return NextResponse.json({ success: true, clienteId, emailEnviado })
  } catch (err: unknown) {
    console.error('Error al crear cliente:', err)
    const message = err instanceof Error ? err.message : 'Error interno del servidor'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
