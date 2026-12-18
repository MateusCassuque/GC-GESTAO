'use server'

import { z } from 'zod'

import {
    resendVerificationForEmail,
    verifyEmailWithToken,
} from './emailVerificationCore'

const emailSchema = z.string().trim().email()

export async function verifyEmailToken(email: string, token: string) {
    if (
        typeof email !== 'string' ||
        typeof token !== 'string' ||
        !email ||
        !token
    ) {
        return {
            success: false,
            error: 'Link de confirmação inválido.',
        }
    }

    const parsedEmail = emailSchema.safeParse(email)
    if (!parsedEmail.success) {
        return {
            success: false,
            error: 'Link de confirmação inválido.',
        }
    }

    try {
        return await verifyEmailWithToken(parsedEmail.data, token)
    } catch (error) {
        console.error('[auth] Erro ao confirmar email:', error)
        return {
            success: false,
            error: 'Não foi possível confirmar o email. Tente novamente.',
        }
    }
}

export async function resendVerificationEmail(email: string) {
    const parsedEmail = emailSchema.safeParse(email)
    if (!parsedEmail.success) {
        return {
            success: false,
            error: 'Indique um endereço de email válido.',
        }
    }

    try {
        return await resendVerificationForEmail(parsedEmail.data)
    } catch (error) {
        console.error('[auth] Erro ao reenviar email de confirmação:', error)
        return {
            success: false,
            error: 'Não foi possível reenviar o email de confirmação. Tente novamente.',
        }
    }
}
