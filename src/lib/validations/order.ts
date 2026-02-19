import { z } from "zod"

export const orderItemSchema = z.object({
    productId: z.string(),
    name: z.string(),
    price: z.number(),
    stock: z.number(),
    quantity: z
        .number()
        .min(1, "Quantidade mínima é 1"),
})

export const orderSchema = z.object({
    customerId: z.string().min(1, "Cliente obrigatório"),
    items: z
        .array(orderItemSchema)
        .min(1, "Adicione ao menos um produto"),
})

export type OrderFormValues = z.infer<typeof orderSchema>


// import { z } from "zod"

// export const orderSchema = z.object({
//     customerName: z.string().min(2, "Nome obrigatório"),
//     total: z.coerce.number().min(1, "Total inválido"),
//     status: z.enum(["PENDING", "PAID", "DELIVERED", "CANCELLED"]),
// })

// export type OrderFormValues = z.infer<typeof orderSchema>

