import nodemailer, { type Transporter } from 'nodemailer'

function readEnv(name: string) {
  return (process.env[name] ?? '').trim().replace(/^['"]|['"]$/g, '')
}

let cachedTransporter: Transporter | null | undefined

export function isMailConfigured() {
  return Boolean(readEnv('EMAIL_SERVER_HOST') || readEnv('EMAIL_SERVER'))
}

function getTransporter(): Transporter | null {
  if (cachedTransporter !== undefined) return cachedTransporter

  const host = readEnv('EMAIL_SERVER_HOST')
  const port = Number(readEnv('EMAIL_SERVER_PORT') || 587)
  const user = readEnv('EMAIL_SERVER_USER')
  const pass = readEnv('EMAIL_SERVER_PASSWORD')
  const server = readEnv('EMAIL_SERVER')

  try {
    if (host) {
      cachedTransporter = nodemailer.createTransport({
        host,
        port: Number.isFinite(port) ? port : 587,
        secure: port === 465,
        auth: user ? { user, pass } : undefined,
      })
    } else if (server) {
      cachedTransporter = nodemailer.createTransport(server)
    } else {
      cachedTransporter = null
    }
  } catch (error) {
    console.error('[mail] Configuração SMTP inválida:', error)
    cachedTransporter = null
  }

  return cachedTransporter
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

interface SendMailInput {
  to: string
  subject: string
  html: string
  text: string
}

export async function sendMail({ to, subject, html, text }: SendMailInput) {
  const transporter = getTransporter()

  if (!transporter) {
    console.warn('[mail] SMTP não configurado. Email não enviado para', to)
    return {
      success: false as const,
      error: 'Serviço de email não configurado.',
    }
  }

  try {
    const from = readEnv('EMAIL_FROM') || 'KShop <noreply@kshop.ao>'
    await transporter.sendMail({ from, to, subject, html, text })
    return { success: true as const }
  } catch (error) {
    console.error('[mail] Falha ao enviar email:', error)
    return {
      success: false as const,
      error: 'Não foi possível enviar o email de confirmação.',
    }
  }
}

interface VerificationEmailInput {
  to: string
  name?: string | null
  url: string
}

export async function sendVerificationEmail({
  to,
  name,
  url,
}: VerificationEmailInput) {
  const displayName = name?.trim()
  const greeting = displayName
    ? `Olá, ${escapeHtml(displayName)}!`
    : 'Olá!'
  const plainGreeting = displayName ? `Olá, ${displayName}!` : 'Olá!'
  const safeUrl = escapeHtml(url)
  const year = new Date().getFullYear()

  const html = `
  <!DOCTYPE html>
  <html lang="pt">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="color-scheme" content="dark" />
      <title>Confirme o seu email</title>
    </head>
    <body style="margin:0;padding:0;background-color:#05070f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#ffffff;">
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Confirme o seu email para activar a sua conta KShop.</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#05070f;padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#0b1220;border:1px solid #1e293b;border-radius:20px;overflow:hidden;">
              <tr>
                <td style="padding:32px 32px 8px 32px;">
                  <div style="font-size:22px;font-weight:800;letter-spacing:-0.02em;color:#ffffff;">
                    <span style="color:#22b8ff;">K</span>Shop
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 32px 0 32px;">
                  <h1 style="margin:0 0 12px 0;font-size:24px;line-height:1.3;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                    Confirme o seu email
                  </h1>
                  <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#cbd5e1;">
                    ${greeting} Obrigado por criar a sua conta na KShop. Falta apenas um passo para começar.
                  </p>
                  <p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:#cbd5e1;">
                    Clique no botão abaixo para confirmar o seu endereço de email:
                  </p>
                  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px 0;">
                    <tr>
                      <td style="border-radius:12px;background-color:#22b8ff;">
                        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:700;line-height:1;color:#03101f;text-decoration:none;border-radius:12px;">
                          Confirmar email
                        </a>
                      </td>
                    </tr>
                  </table>
                  <p style="margin:0 0 8px 0;font-size:13px;line-height:1.6;color:#94a3b8;">
                    Se o botão não funcionar, copie e cole este link no seu navegador:
                  </p>
                  <p style="margin:0 0 24px 0;font-size:12px;line-height:1.6;word-break:break-all;">
                    <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc;text-decoration:underline;">${safeUrl}</a>
                  </p>
                  <div style="border-top:1px solid #1e293b;padding-top:16px;margin-bottom:24px;">
                    <p style="margin:0;font-size:13px;line-height:1.6;color:#94a3b8;">
                      Este link é válido durante <strong style="color:#e2e8f0;">24 horas</strong>. Se não criou esta conta, pode ignorar este email com segurança.
                    </p>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:18px 32px;background-color:#070c19;border-top:1px solid #1e293b;">
                  <p style="margin:0;font-size:12px;line-height:1.5;color:#64748b;">
                    © ${year} KShop · Kodeza Lda · Feito em Angola
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`

  const text = [
    plainGreeting,
    '',
    'Obrigado por criar a sua conta na KShop. Confirme o seu email através do link abaixo:',
    url,
    '',
    'Este link é válido durante 24 horas.',
    'Se não criou esta conta, ignore este email.',
    '',
    `© ${year} KShop · Kodeza Lda`,
  ].join('\n')

  return sendMail({
    to,
    subject: 'Confirme o seu email — KShop',
    html,
    text,
  })
}
