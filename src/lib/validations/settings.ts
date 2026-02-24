import { UserRole } from '@prisma/client'
import { z } from 'zod'

export const userSettingsSchema = z.object({
    role: z.nativeEnum(UserRole),
    name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
    telefone: z.string().optional(),
    address: z.string().optional(),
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

export const storeSettingsSchemaUpdate= storeSettingsSchema1.extend({
    email: z.string().email('Email inválido').optional(),
    telefone: z.string().optional(),
    address: z.string().optional(),
})

export type UserSettings = z.infer<typeof userSettingsSchema>
export type StoreSettings1 = z.infer<typeof storeSettingsSchema1>
export type StoreSettings2 = z.infer<typeof storeSettingsSchema2>
export type StoreSettingsUpdate = z.infer<typeof storeSettingsSchemaUpdate>