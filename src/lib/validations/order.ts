/**Schema de validação de dados com zod 
 * @author Mateus Cassuque
*/

import { OrderStatus } from '@/types/generalTypes'
import { z } from 'zod'

export const newCustomerSchema = z.object({
    name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
    phone: z.string().min(10, "Telefone inválido"),
    address: z.string().min(5, "Endereço deve ter no mínimo 5 caracteres"),
})

export const orderItemSchema = z.object({
    productId: z.string().min(1, 'Produto é obrigatório'),
    quantity: z.number().int().positive('Quantidade deve ser maior que 0'),
    price: z.number().positive('Preço deve ser maior que 0'),
    name:z.string()
})

export const createOrderSchema = z.object({
    storeId: z.string().min(1, 'Loja é obrigatória'),
    customerId: z.string().optional(),
    items: z.array(orderItemSchema).min(1, 'Adicione pelo menos um item'),
    newCustomer: newCustomerSchema.optional(),
    status: z.nativeEnum(OrderStatus),
})

export const updateOrderSchema = z.object({
    id: z.string().min(1, 'ID do pedido é obrigatório'),
    customerId: z.string().optional(),
    status: z.nativeEnum(OrderStatus).optional(),
    items: z.array(orderItemSchema).optional(),
})

// Tipos
export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type UpdateOrderInput = z.infer<typeof updateOrderSchema>