'use server'

import { prisma } from '@/lib/prisma'
import { CreateOrderInput, createOrderSchema, UpdateOrderInput, updateOrderSchema } from '@/lib/validations/order'
import { OrderStatus } from '@/types/generalTypes'
import { revalidatePath } from 'next/cache'
import z from 'zod'


/*** ==================== CREATE Order ====================
 * @author Mateus Cassuque
 * */
export async function createOrder(data: CreateOrderInput) {
    try {
        // Validação
        const validatedData = createOrderSchema.parse(data)

        // Calcular total
        const total = validatedData.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        )

        // Criar pedido em transação
        const order = await prisma.$transaction(async (tx) => {

            // 1. Criar o pedido
            const newOrder = validatedData.newCustomer?.name ? await tx.customer.create({
                data: {
                    name: validatedData.newCustomer.name,
                    address: validatedData.newCustomer.address,
                    fone: validatedData.newCustomer.phone,
                    storeId: validatedData.storeId || '',
                    orders: {
                        create: {
                            storeId: validatedData?.storeId || '',
                            status: validatedData.status,
                            total,
                            items: {
                                create: validatedData.items.map(item => ({
                                    productId: item.productId,
                                    quantity: item.quantity,
                                    price: item.price,
                                })),
                            },
                        }
                    }
                }
            }) : await tx.order.create({
                data: {
                    storeId: validatedData?.storeId || '',
                    customerId: validatedData?.customerId || '',
                    status: validatedData.status,
                    total,
                    items: {
                        create: validatedData.items.map(item => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            price: item.price,
                        })),
                    },
                },
                include: {
                    items: {
                        include: {
                            product: true,
                        },
                    },
                    customer: true,
                },
            })

            // 2. Atualizar estoque dos produtos
            for (const item of validatedData.items) {
                const product = await tx.product.findUnique({
                    where: { id: item.productId }
                })

                if (!product) throw new Error('Produto não encontrado')

                const newStock = product.stock - item.quantity

                if (newStock < 0) {
                    throw new Error('Stock insuficiente')
                }

                await tx.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            decrement: item.quantity,
                        },
                    },
                })

                // 3. Registrar histórico de estoque
                await tx.stockHistory.create({
                    data: {
                        productId: item.productId,
                        quantity: item.quantity,
                        type: 'OUT',
                        reason: 'ORDER_CREATE',
                        orderId: newOrder.id,
                    },
                })
            }

            return newOrder
        })

        revalidatePath('/dashboard/orders')
        revalidatePath('/dashboard')

        return {
            success: true,
            data: order,
            message: 'Pedido criado com sucesso'
        }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                error: 'Dados inválidos',
                details: error.errors
            }
        }

        console.error('Erro ao criar pedido:', error)
        return {
            success: false,
            error: 'Erro ao criar pedido, Produto não encontrado ou Stock insuficiente'
        }
    }
}

/** ==================== READ ====================
 * @author Mateus Cassuque
**/
export async function getOrders(params?: {
    storeId?: string
    customerId?: string
    status?: OrderStatus
    page?: number
    pageSize?: number
}) {
    try {
        const {
            storeId,
            customerId,
            status,
            page = 1,
            pageSize = 10,
        } = params || {}

        const skip = (page - 1) * pageSize

        // Construir where clause
        const where: any = {}

        if (storeId) where.storeId = storeId
        if (customerId) where.customerId = customerId
        if (status) where.status = status

        // Buscar pedidos
        const [orders, total] = await Promise.all([
            prisma.order.findMany({
                where,
                include: {
                    customer: {
                        select: {
                            id: true,
                            name: true,
                            fone: true,
                            address: true,
                        },
                    },
                    items: {
                        include: {
                            product: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                        },
                    },
                    delivery: {
                        include: {
                            deliveryMan: {
                                include: {
                                    user: {
                                        select: {
                                            name: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                    transactions: true,
                },
                orderBy: {
                    createdAt: 'desc',
                },
                skip,
                take: pageSize,
            }),
            prisma.order.count({ where }),
        ])

        return {
            success: true,
            data: orders,
            pagination: {
                page,
                pageSize,
                total,
                totalPages: Math.ceil(total / pageSize),
            },
        }
    } catch (error) {
        console.error('Erro ao buscar pedidos:', error)
        return {
            success: false,
            error: 'Erro ao buscar pedidos'
        }
    }
}

/**
* @author Mateus Cassuque
 * @param id 
 * @returns 
 */
export async function getOrderById(id: string) {
    try {
        const order = await prisma.order.findUnique({
            where: { id },
            include: {
                customer: true,
                items: {
                    include: {
                        product: true,
                    },
                },
                store: true,
                delivery: {
                    include: {
                        deliveryMan: {
                            include: {
                                user: true,
                            },
                        },
                    },
                },
                transactions: true,
            },
        })

        if (!order) {
            return {
                success: false,
                error: 'Pedido não encontrado'
            }
        }

        return { success: true, data: order }
    } catch (error) {
        console.error('Erro ao buscar pedido:', error)
        return {
            success: false,
            error: 'Erro ao buscar pedido'
        }
    }
}

/** ==================== UPDATE ==================== 
 * @author Mateus Cassuque
 */
export async function updateOrder(data: UpdateOrderInput) {
    try {
        // Validação
        const validatedData = updateOrderSchema.parse(data)

        // Buscar pedido existente
        const existingOrder = await prisma.order.findUnique({
            where: { id: validatedData.id },
            include: { items: true },
        })

        if (!existingOrder) {
            return {
                success: false,
                error: 'Pedido não encontrado'
            }
        }

        // Atualizar em transação
        const order = await prisma.$transaction(async (tx) => {
            // Se houver items, recalcular total
            let total = existingOrder.total
            if (validatedData.items) {
                total = validatedData.items.reduce(
                    (sum, item) => sum + item.price * item.quantity,
                    0
                )

                // Restaurar estoque dos items antigos
                for (const oldItem of existingOrder.items) {
                    await tx.product.update({
                        where: { id: oldItem.productId },
                        data: {
                            stock: {
                                increment: oldItem.quantity,
                            },
                        },
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: oldItem.productId,
                            quantity: oldItem.quantity,
                            type: 'IN',
                            reason: 'ORDER_EDIT',
                            orderId: existingOrder.id,
                        },
                    })
                }

                // Remover items antigos
                await tx.orderItem.deleteMany({
                    where: { orderId: existingOrder.id },
                })

                // Criar novos items e atualizar estoque
                for (const newItem of validatedData.items) {
                    await tx.orderItem.create({
                        data: {
                            orderId: existingOrder.id,
                            productId: newItem.productId,
                            quantity: newItem.quantity,
                            price: newItem.price,
                        },
                    })

                    await tx.product.update({
                        where: { id: newItem.productId },
                        data: {
                            stock: {
                                decrement: newItem.quantity,
                            },
                        },
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: newItem.productId,
                            quantity: newItem.quantity,
                            type: 'OUT',
                            reason: 'ORDER_EDIT',
                            orderId: existingOrder.id,
                        },
                    })
                }
            }

            // Atualizar pedido
            const updatedOrder = await tx.order.update({
                where: { id: validatedData.id },
                data: {
                    customerId: validatedData.customerId,
                    status: validatedData.status,
                    total,
                },
                include: {
                    items: {
                        include: {
                            product: true,
                        },
                    },
                    customer: true,
                },
            })

            return updatedOrder
        })

        revalidatePath('/dashboard/orders')
        revalidatePath(`/dashboard/orders/${order.id}`)

        return {
            success: true,
            data: order,
            message: 'Pedido atualizado com sucesso'
        }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                error: 'Dados inválidos',
                details: error.errors
            }
        }

        console.error('Erro ao atualizar pedido:', error)
        return {
            success: false,
            error: 'Erro ao atualizar pedido'
        }
    }
}

/** ==================== DELETE ====================
 * @author Mateus Cassuque
 * */
export async function deleteOrder(id: string) {
    try {
        // Buscar pedido com items
        const order = await prisma.order.findUnique({
            where: { id },
            include: { items: true },
        })

        if (!order) {
            return {
                success: false,
                error: 'Pedido não encontrado'
            }
        }

        // Deletar em transação
        await prisma.$transaction(async (tx) => {
            // Restaurar estoque
            for (const item of order.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            increment: item.quantity,
                        },
                    },
                })

                // Registrar histórico
                await tx.stockHistory.create({
                    data: {
                        productId: item.productId,
                        quantity: item.quantity,
                        type: 'IN',
                        reason: 'ORDER_CANCEL',
                        orderId: order.id,
                    },
                })
            }

            // Deletar delivery associado (se existir)
            await tx.delivery.deleteMany({
                where: { orderId: id },
            })

            // Deletar items do pedido
            await tx.orderItem.deleteMany({
                where: { orderId: id },
            })

            // Deletar transações associadas
            await tx.transaction.deleteMany({
                where: { orderId: id },
            })

            // Deletar o pedido
            await tx.order.delete({
                where: { id },
            })
        })

        revalidatePath('/dashboard/orders')

        return {
            success: true,
            message: 'Pedido deletado com sucesso'
        }
    } catch (error) {
        console.error('Erro ao deletar pedido:', error)
        return {
            success: false,
            error: 'Erro ao deletar pedido'
        }
    }
}

/** ==================== UPDATE STATUS ====================
 * @author Mateus Cassuque
*/
export async function updateOrderStatus(
    orderId: string,
    status: OrderStatus
) {
    try {
        const order = await prisma.order.update({
            where: { id: orderId },
            data: { status },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        })

        // Se status for CANCELADA, restaurar estoque
        if (status === OrderStatus.CANCELADA) {
            await prisma.$transaction(async (tx) => {
                for (const item of order.items) {
                    await tx.product.update({
                        where: { id: item.productId },
                        data: {
                            stock: {
                                increment: item.quantity,
                            },
                        },
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: item.productId,
                            quantity: item.quantity,
                            type: 'IN',
                            reason: 'ORDER_CANCEL',
                            orderId: order.id,
                        },
                    })
                }
            })
        }

        revalidatePath('/dashboard/orders')
        revalidatePath(`/dashboard/orders/${orderId}`)

        return {
            success: true,
            data: order,
            message: 'Status atualizado com sucesso'
        }
    } catch (error) {
        console.error('Erro ao atualizar status:', error)
        return {
            success: false,
            error: 'Erro ao atualizar status'
        }
    }
}

/** ==================== GET CUSTOMERS ====================
* @author Mateus Cassuque
*/
export async function getCustomers(storeId: string) {
    try {
        const customers = await prisma.customer.findMany({
            where: { storeId },
            orderBy: { name: 'asc' },
        })

        return { success: true, data: customers }
    } catch (error) {
        console.error('Erro ao buscar clientes:', error)
        return {
            success: false,
            error: 'Erro ao buscar clientes'
        }
    }
}

/** 
@author Mateus Cassuque
@returns {sucess: boolean, data: Product}
==================== GET PRODUCTS ====================
*/
export async function getProducts(storeId: string) {
    try {
        const products = await prisma.product.findMany({
            where: {
                storeId,
                isActive: true,
                stock: { gt: 0 }
            },
            orderBy: { name: 'asc' },
        })

        return { success: true, data: products }
    } catch (error) {
        console.error('Erro ao buscar produtos:', error)
        return {
            success: false,
            error: 'Erro ao buscar produtos'
        }
    }
}