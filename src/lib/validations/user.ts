import { UserRole } from "@prisma/client"
import z from "zod"


export const userRegisterSchema = z.object({
    name: z.string().trim().max(50, 'nome grande de mais').min(3, "Pelo menos 3 caracteres"),
    // O email é opcional: se ficar vazio, o servidor gera um email temporário.
    email: z
        .string()
        .trim()
        .optional()
        .refine(
            (value) => !value || z.string().email().safeParse(value).success,
            'Introduza um email válido'
        ),
    telefone: z.string().trim().max(30, 'telefone grande de mais').optional(),
    address: z.string().trim().max(200, 'endereço grande de mais').optional(),
    role: z.nativeEnum(UserRole),
})


export const passwordSchema = z.object({
    password: z.string()
        .min(8, "A palavra-passe deve ter no mínimo 8 caracteres.")
        .regex(/[A-Z]/, "Deve conter pelo menos uma letra maiúscula.")
        .regex(/[a-z]/, "Deve conter pelo menos uma letra minúscula.")
        .regex(/[0-9]/, "Deve conter pelo menos um número.")
        .regex(/[^A-Za-z0-9]/, "Deve conter pelo menos um caractere especial."),
    confirmePassword: z.string()
        .min(8, "A palavra-passe deve ter no mínimo 8 caracteres.")
        .regex(/[A-Z]/, "Deve conter pelo menos uma letra maiúscula.")
        .regex(/[a-z]/, "Deve conter pelo menos uma letra minúscula.")
        .regex(/[0-9]/, "Deve conter pelo menos um número.")
        .regex(/[^A-Za-z0-9]/, "Deve conter pelo menos um caractere especial."),
})

export type USerRegisterType = z.infer<typeof userRegisterSchema>
export type passwordType = z.infer<typeof passwordSchema>