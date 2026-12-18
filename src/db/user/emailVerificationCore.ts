import { createHash, randomBytes } from 'crypto'

import { getAppUrl } from '@/lib/appUrl'
import { sendVerificationEmail } from '@/lib/mail'
import { prisma } from '@/lib/prisma'

export const VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000
/** Intervalo mínimo entre pedidos de reenvio do mesmo email. */
const RESEND_COOLDOWN_MS = 5 * 60 * 1000

function normalizeEmail(email: string) {
    return email.trim().toLowerCase()
}

export function hashVerificationToken(token: string) {
    return createHash('sha256').update(token).digest('hex')
}

interface VerificationUser {
    email: string
    name?: string | null
}

export interface SendVerificationResult {
    sent: boolean
    rateLimited?: boolean
    error?: string
}

/**
 * Cria um novo token (substituindo os anteriores) e envia o email com o link
 * de confirmação. O token guardado na base de dados é apenas o seu hash.
 */
export async function sendVerificationEmailToUser(
    user: VerificationUser,
    options?: { enforceCooldown?: boolean }
): Promise<SendVerificationResult> {
    const email = normalizeEmail(user.email)

    if (options?.enforceCooldown) {
        const existing = await prisma.verificationToken.findFirst({
            where: { identifier: email },
            orderBy: { expires: 'desc' },
            select: { expires: true },
        })

        // Como a expiração é sempre criada a +24h, um valor ainda muito próximo
        // do máximo indica que o token foi emitido há poucos minutos.
        if (
            existing &&
            existing.expires.getTime() - Date.now() >
                VERIFICATION_TOKEN_TTL_MS - RESEND_COOLDOWN_MS
        ) {
            return { sent: false, rateLimited: true }
        }
    }

    const rawToken = randomBytes(32).toString('hex')
    const tokenHash = hashVerificationToken(rawToken)
    const expires = new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS)

    await prisma.$transaction([
        prisma.verificationToken.deleteMany({ where: { identifier: email } }),
        prisma.verificationToken.create({
            data: {
                identifier: email,
                token: tokenHash,
                expires,
            },
        }),
    ])

    const appUrl = await getAppUrl()
    const verificationUrl = `${appUrl}/confirmar-email?email=${encodeURIComponent(
        email
    )}&token=${encodeURIComponent(rawToken)}`

    const result = await sendVerificationEmail({
        to: email,
        name: user.name,
        url: verificationUrl,
    })

    if (!result.success) {
        // Mantém o token para que o utilizador continue marcado como não
        // verificado, mas encurta a expiração para permitir um novo envio
        // imediato (sem esperar o período de cooldown).
        await prisma.verificationToken.updateMany({
            where: { identifier: email, token: tokenHash },
            data: {
                expires: new Date(
                    Date.now() + VERIFICATION_TOKEN_TTL_MS - RESEND_COOLDOWN_MS
                ),
            },
        })
        return { sent: false, error: result.error }
    }

    return { sent: true }
}

export interface VerifyEmailResult {
    success: boolean
    alreadyVerified?: boolean
    email?: string
    error?: string
}

export async function verifyEmailWithToken(
    emailInput: string,
    tokenInput: string
): Promise<VerifyEmailResult> {
    const email = normalizeEmail(emailInput || '')
    const token = (tokenInput || '').trim()

    if (!email || !token) {
        return {
            success: false,
            error: 'Link de confirmação inválido.',
        }
    }

    const record = await prisma.verificationToken.findUnique({
        where: { token: hashVerificationToken(token) },
    })

    if (!record || record.identifier !== email) {
        // Pode ser um link já utilizado: se a conta já estiver confirmada,
        // tratamos como sucesso para manter o fluxo idempotente.
        const user = await prisma.user.findUnique({
            where: { email },
            select: { emailVerified: true },
        })
        if (user?.emailVerified) {
            return { success: true, alreadyVerified: true, email }
        }
        return {
            success: false,
            error: 'Link de confirmação inválido ou já utilizado.',
        }
    }

    if (record.expires.getTime() <= Date.now()) {
        return {
            success: false,
            error: 'O link de confirmação expirou. Peça um novo email de confirmação.',
        }
    }

    const user = await prisma.user.findUnique({
        where: { email },
        select: { id: true },
    })

    if (!user) {
        return {
            success: false,
            error: 'Não encontrámos nenhuma conta associada a este email.',
        }
    }

    await prisma.$transaction([
        prisma.user.update({
            where: { id: user.id },
            data: { emailVerified: new Date() },
        }),
        prisma.verificationToken.deleteMany({ where: { identifier: email } }),
    ])

    return { success: true, email }
}

export interface ResendVerificationResult {
    success: boolean
    rateLimited?: boolean
    alreadyVerified?: boolean
    message?: string
    error?: string
}

export async function resendVerificationForEmail(
    emailInput: string
): Promise<ResendVerificationResult> {
    const email = normalizeEmail(emailInput || '')

    const user = await prisma.user.findUnique({
        where: { email },
        select: { id: true, email: true, name: true, emailVerified: true },
    })

    if (!user) {
        // Resposta genérica para não revelar se o email está registado.
        return {
            success: true,
            message:
                'Se existir uma conta com este email, enviámos um novo link de confirmação.',
        }
    }

    if (user.emailVerified) {
        return {
            success: true,
            alreadyVerified: true,
            message: 'Este email já está confirmado. Já pode iniciar sessão.',
        }
    }

    const result = await sendVerificationEmailToUser(user, {
        enforceCooldown: true,
    })

    if (result.rateLimited) {
        return {
            success: true,
            rateLimited: true,
            message:
                'Já enviámos um email de confirmação há pouco. Verifique a sua caixa de entrada e a pasta de spam.',
        }
    }

    if (!result.sent) {
        return {
            success: false,
            error:
                result.error ||
                'Não foi possível enviar o email de confirmação. Tente novamente.',
        }
    }

    return {
        success: true,
        message: 'Email de confirmação enviado. Verifique a sua caixa de entrada.',
    }
}
