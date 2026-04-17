import { UserRole } from '@prisma/client'
import { z } from 'zod'

export const userSettingsSchema = z.object({
    role: z.nativeEnum(UserRole),
    name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
    telefone: z.string().optional(),
    address: z.string().optional(),
})

export const userPasswordSchema = z.object({
    password: z.string()
        .min(8, "A palavra-passe deve ter no mínimo 8 caracteres.")
        .regex(/[A-Z]/, "Deve conter pelo menos uma letra maiúscula.")
        .regex(/[a-z]/, "Deve conter pelo menos uma letra minúscula.")
        .regex(/[0-9]/, "Deve conter pelo menos um número.")
        .regex(/[^A-Za-z0-9]/, "Deve conter pelo menos um caractere especial."),
    passwordConfirm: z.string()
        .min(8, "A palavra-passe deve ter no mínimo 8 caracteres.")
        .regex(/[A-Z]/, "Deve conter pelo menos uma letra maiúscula.")
        .regex(/[a-z]/, "Deve conter pelo menos uma letra minúscula.")
        .regex(/[0-9]/, "Deve conter pelo menos um número.")
        .regex(/[^A-Za-z0-9]/, "Deve conter pelo menos um caractere especial."),
})

export const storeSettingsSchema1 = z.object({
    name: z.string().min(2, 'Nome da loja deve ter pelo menos 2 caracteres'),
    description: z.string(),
    nif: z.string().optional(),
})

export const storeSettingsSchema2 = z.object({
    email: z.string().email('Email inválido').optional(),
    telefone: z.string().optional(),
    address: z.string().optional(),

    // logo: z.string().optional(),
})

export const storeSettingsSchemaUpdate = storeSettingsSchema1.extend({
    email: z.string().email('Email inválido').optional(),
    telefone: z.string().optional(),
    address: z.string().optional(),
})

export type UserPassword = z.infer<typeof userPasswordSchema>
export type UserSettings = z.infer<typeof userSettingsSchema>
export type StoreSettings1 = z.infer<typeof storeSettingsSchema1>
export type StoreSettings2 = z.infer<typeof storeSettingsSchema2>
export type StoreSettingsUpdate = z.infer<typeof storeSettingsSchemaUpdate>