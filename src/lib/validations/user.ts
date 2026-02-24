import { UserRole } from "@prisma/client"
import z from "zod"


export const userRegisterSchema = z.object({
    name: z.string().max(50, 'nome grande de mais').min(3, "Pelo menos 3 caracteres"),
    email: z.string(),
    telefone: z.string().optional(),
    address: z.string().optional(),
    role: z.nativeEnum(UserRole),
})

export type USerRegisterType = z.infer<typeof userRegisterSchema>