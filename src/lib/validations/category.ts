import z from "zod";


export const categoryRegisterSchema = z.object({
    name: z.string().max(25, 'nome grande de mais').min(3, "Pelo menos 3 caracteres"),
})

export type CategoryRegisterType = z.infer<typeof categoryRegisterSchema>