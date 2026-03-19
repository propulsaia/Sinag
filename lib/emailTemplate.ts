interface EmailParams {
  nombre: string
  clienteId: string
  incluirBriefing: boolean
  incluirVideo: boolean
  incluirCalendly: boolean
  baseUrl: string
}

export function generarEmailBienvenida({
  nombre,
  clienteId,
  incluirBriefing,
  incluirVideo,
  incluirCalendly,
  baseUrl,
}: EmailParams): string {
  const briefingUrl = `${baseUrl}/briefing/${clienteId}`

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bienvenido/a a Sinag</title>
</head>
<body style="margin:0;padding:0;background:#f8f9fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8f9fa;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#0a0a0a;border-radius:12px 12px 0 0;padding:28px 32px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background:rgba(255,255,255,0.2);border-radius:8px;width:32px;height:32px;text-align:center;vertical-align:middle;">
                          <span style="color:#fff;font-weight:700;font-size:16px;">S</span>
                        </td>
                        <td style="padding-left:10px;">
                          <span style="color:#fff;font-weight:600;font-size:15px;">Sinag Agency</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:32px 32px 24px;">
              <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#1a1a1a;">
                ¡Bienvenido/a, ${nombre}!
              </h1>
              <p style="margin:0 0 20px;color:#666;font-size:14px;line-height:1.5;">
                Nos alegramos de empezar a trabajar juntos. En Sinag nos encargaremos de llevar
                vuestra presencia digital al siguiente nivel.
              </p>
              <p style="margin:0 0 20px;color:#666;font-size:14px;line-height:1.5;">
                En los próximos días nuestro equipo se pondrá en contacto contigo para
                concretar los siguientes pasos. Mientras tanto, aquí tienes lo que necesitas
                para empezar:
              </p>

              ${incluirBriefing ? `
              <!-- Briefing CTA -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                <tr>
                  <td style="background:#f5f5f5;border:1px solid #e0e0e0;border-radius:10px;padding:20px 24px;">
                    <p style="margin:0 0 4px;font-size:13px;font-weight:600;color:#0a0a0a;">
                      Formulario de briefing
                    </p>
                    <p style="margin:0 0 14px;font-size:13px;color:#555;line-height:1.5;">
                      Para que podamos conocer mejor tu negocio y arrancar con buen pie,
                      rellena el formulario de briefing. Solo te llevará unos minutos.
                    </p>
                    <a href="${briefingUrl}"
                       style="display:inline-block;background:#0a0a0a;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-size:13px;font-weight:600;">
                      Completar briefing →
                    </a>
                  </td>
                </tr>
              </table>
              ` : ''}

              ${incluirVideo ? `
              <p style="margin:0 0 16px;color:#666;font-size:14px;line-height:1.5;">
                <strong style="color:#1a1a1a;">Conócenos:</strong>
                Hemos preparado un vídeo de presentación del equipo para que sepas quiénes somos.
              </p>
              ` : ''}

              ${incluirCalendly ? `
              <p style="margin:0 0 16px;color:#666;font-size:14px;line-height:1.5;">
                <strong style="color:#1a1a1a;">Reunión de bienvenida:</strong>
                Reserva tu sesión de onboarding a través de nuestro Calendly.
              </p>
              ` : ''}

              <p style="margin:24px 0 0;color:#999;font-size:13px;line-height:1.5;border-top:1px solid #f0f0f0;padding-top:20px;">
                Si tienes cualquier duda, responde directamente a este email.<br>
                <strong style="color:#1a1a1a;">El equipo de Sinag</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fa;border-radius:0 0 12px 12px;padding:16px 32px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#aaa;">
                © ${new Date().getFullYear()} Sinag Agency · Este mensaje es confidencial
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`.trim()
}
