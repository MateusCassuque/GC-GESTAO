'use server'

import { prisma } from '@/lib/prisma'
import { OrderFormData } from '@/types'
import { DeliveryStatus, OrderStatus, UserRole } from '@prisma/client'
import { revalidatePath } from 'next/cache'

export async function getOrders(storeId: string, status?: OrderStatus) {
    try {
        const orders = await prisma.order.findMany({
            where: {
                storeId,
                ...(status && { status })
            },
            include: {
                customer: true,
                items: {
                    include: {
                        product: true
                    }
                },
                delivery: {
                    include: {
                        deliveryMan: {
                            include: {
                                user: true
                            }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, data: orders }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar pedidos' }
    }
}

export async function createOrder(storeId: string, data: OrderFormData) {
    try {
        // Cria ou busca cliente
        let customerId = data.customerId

        if (!customerId && data.customer) {
            const user = await prisma.user.create({
                data: {
                    name: data.customer.name,
                    email: `${Date.now()}@temp.com`, // Email temporário
                    role: 'CUSTOMER' as UserRole,
                    customer: {
                        create: {
                            name: data.customer.name,
                            fone: data.customer.fone,
                            address: data.customer.address,
                            storeId,

                        }
                    }
                }, include: { customer: true }
            })
            customerId = user.customer?.id
        }

        if (!customerId) {
            return { success: false, error: 'Cliente não informado' }
        }

        // Calcula total
        const total = data.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
        const totalWithDelivery = total + (data.deliveryFee || 0)

        // Cria pedido
        const order = await prisma.$transaction(async (tx) => {
            const newOrder = await tx.order.create({
                data: {
                    storeId,
                    customerId,
                    status: data.status || 'PENDENTE',
                    total: totalWithDelivery,
                    deliveryAddress: data.deliveryAddress,
                    deliveryFee: data.deliveryFee || 0,
                    items: {
                        create: data.items.map(item => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            price: item.price
                        }))
                    }
                },
                include: {
                    customer: true,
                    items: {
                        include: { product: true }
                    }
                }
            })

            // Registra transação financeira
            await tx.transaction.create({
                data: {
                    storeId,
                    type: 'ENTRADA',
                    category: 'VENDA',
                    amount: totalWithDelivery,
                    description: `Pedido #${newOrder.id.slice(0, 8)}`,
                    orderId: newOrder.id
                }
            })

            // Atualiza balanço da loja
            await tx.balance.upsert({
                where: { storeId },
                update: { amount: { increment: totalWithDelivery } },
                create: {
                    storeId,
                    amount: totalWithDelivery
                }
            })

            // Cria histórico de estoque
            for (const item of data.items) {
                const pr = await prisma.product.findUnique({ where: { id: item.productId } })

                if (!pr) { throw new Error('Produto não encontrado') }

                const newSt = pr.stock - item.quantity
                if (newSt < 0) { throw new Error('Stock indisponível') }

                await tx.stockHistory.create({
                    data: {
                        productId: item.productId,
                        quantity: -item.quantity,
                        type: 'OUT',
                        reason: 'ORDER_CREATE',
                        orderId: newOrder.id
                    }
                })

                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { decrement: item.quantity } }
                })
            }

            return newOrder
        })

        revalidatePath('/pedidos')
        return { success: true, data: order }
    } catch (error) {
        console.error(error)
        return { success: false, error: 'Erro ao criar pedido' }
    }
}

export async function updateOrder(orderId: string, data: Partial<OrderFormData>) {
    try {
        const order = await prisma.$transaction(async (tx) => {
            const existingOrder = await tx.order.findUnique({
                where: { id: orderId },
                include: { items: true }
            })

            if (!existingOrder) throw new Error('Pedido não encontrado')

            // Se status mudou para ENTREGUE
            if (data.status === 'ENTREGUE' && existingOrder.status !== 'ENTREGUE') {
                await tx.order.update({
                    where: { id: orderId },
                    data: {
                        customerId: data.customerId || '',
                        deliveryAddress: data.deliveryAddress,
                        deliveryFee: data.deliveryFee,
                        status: data.status,
                        deliveredAt: new Date(),
                    }
                })
            } else {
                await tx.order.update({
                    where: { id: orderId },
                    data: {
                        customerId: data.customerId || '',
                        deliveryAddress: data.deliveryAddress,
                        deliveryFee: data.deliveryFee,
                        // items: data.items ,
                        status: data.status,
                    }
                })
            }

            // Se items foram alterados, ajusta estoque
            // if (data.items) {
            //     // Reverte estoque antigo
            //     for (const item of existingOrder.items) {
            //         await tx.product.update({
            //             where: { id: item.productId },
            //             data: { stock: { increment: item.quantity } }
            //         })
            //     }

            //     // Aplica novo estoque
            //     for (const item of data.items) {
            //         await tx.product.update({
            //             where: { id: item.productId },
            //             data: { stock: { decrement: item.quantity } }
            //         })
            //     }
            // }

            return tx.order.findUnique({
                where: { id: orderId },
                include: {
                    customer: true,
                    items: { include: { product: true } },
                    delivery: { include: { deliveryMan: { include: { user: true } } } }
                }
            })
        })

        revalidatePath('/pedidos')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao atualizar pedido' }
    }
}

export async function assignDelivery(orderId: string, deliveryManId: string) {
    try {
        const order = await prisma.order.update({
            where: { id: orderId },
            data: {
                status: 'EM_ENTREGA',
                delivery: {
                    create: {
                        deliveryManId,
                        status: 'ATRIBUIDA'
                    }
                }
            },
            include: {
                delivery: {
                    include: { deliveryMan: { include: { user: true } } }
                }
            }
        })

        revalidatePath('/pedidos')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao atribuir entregador' }
    }
}

export async function updateDeliveryStatus(deliveryId: string, orderId: string, status: DeliveryStatus) {
    try {
        const delivery = await prisma.delivery.update({
            where: { id: deliveryId },
            data: {
                status,
                ...(status === 'ENTREGUE' && { completedAt: new Date() })
            }
        })

        // Se entrega foi concluída, atualiza status do pedido
        if (status === 'ENTREGUE') {
            await prisma.order.update({
                where: { id: orderId },
                data: {
                    status: 'ENTREGUE',
                    deliveredAt: new Date()
                }
            })
        }

        revalidatePath('/pedidos')
        return { success: true, data: delivery }
    } catch (error) {
        return { success: false, error: 'Erro ao atualizar entrega' }
    }
}