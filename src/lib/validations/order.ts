import { z } from "zod"

// export const orderItemSchema = z.object({
//     productId: z.string(),
//     name: z.string(),
//     price: z.number(),
//     stock: z.number(),
//     quantity: z
//         .number()
//         .min(1, "Quantidade mínima é 1"),
// })

// export const orderSchema = z.object({
//     customerId: z.string().min(1, "Cliente obrigatório"),
//     items: z
//         .array(orderItemSchema)
//         .min(1, "Adicione ao menos um produto"),
// })

// export type OrderFormValues = z.infer<typeof orderSchema>


// import { z } from "zod"

// export const orderSchema = z.object({
//     customerName: z.string().min(2, "Nome obrigatório"),
//     total: z.coerce.number().min(1, "Total inválido"),
//     status: z.enum(["PENDING", "PAID", "DELIVERED", "CANCELLED"]),
// })

// export type OrderFormValues = z.infer<typeof orderSchema>

// Arquivo: lib/validations/order.ts

export const orderItemSchema = z.object({
    productId: z.string().min(1, "Produto é obrigatório"),
    quantity: z.number().min(1, "Quantidade deve ser no mínimo 1"),
    price: z.number().positive("Preço deve ser positivo"),
    name: z.string().optional(),
});

export const newCustomerSchema = z.object({
    name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
    phone: z.string().min(10, "Telefone inválido"),
    address: z.string().min(5, "Endereço deve ter no mínimo 5 caracteres"),
});

export const orderSchema = z.object({
    customerId: z.string(),
    newCustomer: newCustomerSchema,
    items: z.array(orderItemSchema).min(1, "Adicione pelo menos um item"),
    status: z.enum(["PENDENTE", "CONFIRMADA", "EM_PREPARACAO", "PRONTA", "EM_ENTREGA", "ENTREGUE", "CANCELADA"]),
});

export type OrderFormData = z.infer<typeof orderSchema>;
export type OrderItemFormData = z.infer<typeof orderItemSchema>;
export type NewCustomerData = z.infer<typeof newCustomerSchema>;