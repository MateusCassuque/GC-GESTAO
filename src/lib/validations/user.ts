import z from "zod";


export const userRegisterSchema = z.object({
    name: z.string().max(50, 'nome grande de mais').min(3, "Pelo menos 3 caracteres"),
    email: z.string(),
    fone: z.string(),
    role: z.string(),
    password: z.string().min(6, 'Clica em gerar palavra passe'),
})

export type USerRegisterType = z.infer<typeof userRegisterSchema>