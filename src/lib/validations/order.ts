/**Schema de validação de dados com zod 
 * @author Mateus Cassuque
*/

import { OrderStatus } from '@prisma/client'
import { z } from 'zod'

export const newCustomerSchema = z.object({
    name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
    phone: z.string().min(9, "Telefone inválido"),
    address: z.string().min(5, "Endereço deve ter no mínimo 5 caracteres"),
})

export const orderItemSchema = z.object({
    productId: z.string().min(1, 'Selecione um produto'),
    lotId: z.string().min(1, 'Selecione a variação/lote'),
    quantity: z
        .number({ invalid_type_error: 'Informe a quantidade' })
        .int('A quantidade deve ser um número inteiro')
        .positive('Quantidade deve ser maior que 0'),
    price: z
        .number({ invalid_type_error: 'Informe o preço' })
        .positive('Preço deve ser maior que 0'),
    name: z.string(),
    id: z.string().optional()
})

export const createOrderSchemaStep3 = z.object({
    status: z.nativeEnum(OrderStatus),
})

export const createOrderSchemaStep2 = z.object({
    items: z.array(orderItemSchema).min(1, 'Adicione pelo menos um item'),
})

export const updateOrderSchema = z.object({
    id: z.string().min(1, 'ID do pedido é obrigatório'),
    customerId: z.string().optional(),
    status: z.nativeEnum(OrderStatus).optional(),
    items: z.array(orderItemSchema).optional(),
})

export const AvaliacaoSchema = z.object({
    nota: z.string(),
    comentario: z.string().max(250, 'deve conter no maxímo 250 caracteres').min(3, "deve ter pelo menos 3 caracteres"),
})

// Tipos
export type CreateOrderInputStep2 = z.infer<typeof createOrderSchemaStep2>
export type CreateOrderInputStep3 = z.infer<typeof createOrderSchemaStep3>
export type UpdateOrderInput = z.infer<typeof updateOrderSchema>