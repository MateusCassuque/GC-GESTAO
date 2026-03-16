'use server'

import { createNotification } from '@/db'
import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate } from '@/lib/utils'
import { OrderFormData } from '@/types'
import { DeliveryStatus, OrderStatus, TransactionState, UserRole } from '@prisma/client'
import { subDays, subMonths } from 'date-fns'
import { revalidatePath } from 'next/cache'


export async function getOrders(storeId: string, status?: OrderStatus, deliveredAt?: string, diferenca?: string) {
    const agora = Date.now()

    const hoje = new Date(agora).toISOString()
    const estaSemana = subDays(hoje, 7).toISOString()
    const esteMes = subMonths(hoje, 1).toISOString()
    const ontem = deliveredAt && (deliveredAt != 'today' && deliveredAt != 'week' && deliveredAt != 'month' && deliveredAt != 'all') ?
        subDays(deliveredAt, 1).toISOString() : subDays(hoje, 1).toISOString()

    try {
        const orders = await prisma.order.findMany({
            where: {
                storeId,

                AND: [
                    status ? {
                        status
                    } : {
                        status: { not: 'ENTREGUE' }
                    },

                    deliveredAt ? {
                        deliveredAt: deliveredAt === 'today' ? {
                            gte: ontem,
                            lte: hoje
                        } : deliveredAt === 'week' ? {
                            gte: estaSemana,
                            lte: hoje
                        } : deliveredAt === 'month' ? {
                            gte: esteMes,
                            lte: hoje
                        } : deliveredAt === 'all' ? undefined
                            : {
                                gte: ontem,
                                lte: new Date(deliveredAt).toISOString()
                            }
                    } : {
                        deliveredAt: {
                            gte: ontem,
                            lte: hoje
                        }
                    }
                ]
            },
            include: {
                customer: { include: { user: true } },
                items: {
                    include: {
                        product: true
                    }
                },
                delivery: {
                    include: {
                        deliveryMan: true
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

export async function getOrderById(orderId: string) {
    try {
        const order = await prisma.order.findUnique({
            where: {
                id: orderId
            },
            include: {
                customer: { include: { user: true } },
                items: {
                    include: {
                        product: true
                    }
                },
                delivery: {
                    include: {
                        deliveryMan: true
                    }
                }
            },
        })

        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar pedidos' }
    }
}

export async function createOrder(storeId: string, data: OrderFormData) {
    try {
        const start = data.deliveredAt ? new Date(data.deliveredAt).toISOString() : undefined

        if (!data.customerId && !data.customer?.name) {
            return { success: false, error: 'Cliente não informado' }
        }

        // Calcula total
        const total = data.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
        const totalWithDelivery = total + (data.deliveryFee || 0)

        // Cria pedido
        const order = await prisma.$transaction(async (tx) => {
            // Cria ou busca cliente
            const customerId = data.customerId ? data.customerId : (await tx.user.create({
                data: {
                    name: data.customer?.name || '',
                    email: `${Date.now()}@temp.com`, // Email temporário
                    role: 'CUSTOMER' as UserRole,
                    telefone: data.customer?.telefone || '',
                    address: data.customer?.address || '',
                    storeId,
                    customer: {
                        create: {
                            name: data.customer?.name || '',
                            storeId,

                        }
                    }
                }, include: { customer: true }
            })).customer?.id

            if (!customerId) {
                return { success: false, error: 'Cliente não informado' }
            }

            const newOrder = await tx.order.create({
                data: {
                    storeId,
                    customerId,
                    status: data.status || 'PENDENTE',
                    total: totalWithDelivery,
                    deliveryAddress: data.deliveryAddress,
                    deliveryFee: data.deliveryFee || 0,
                    deliveredAt: start,
                    items: {
                        create: data.items.map(item => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            price: item.price
                        }))
                    },
                },
            })

            const newOrderDelivery = data.local ? null : await tx.order.update({
                where: { id: newOrder.id },
                data: {
                    delivery: {
                        create: {
                            storeid: storeId,
                            deliveryManId: data.deliveryManId || '',
                            status: DeliveryStatus.ATRIBUIDA,
                            startedAt: start
                        }
                    }
                },
                include: {
                    delivery: {
                        include: { deliveryMan: { include: { user: true } } }
                    },
                    customer: true,
                    items: {
                        include: { product: true }
                    }
                }
            })

            if (newOrderDelivery) await createNotification({
                title: 'Nova Entraga agendada',
                message: `Tens uma nova entrega em ${newOrderDelivery.deliveryAddress} aos ${formatDate(newOrderDelivery.delivery?.startedAt || '')}`,
                link: `/orders/${newOrderDelivery.id}`,
                userId: newOrderDelivery.delivery?.deliveryMan.userId
            })

            if (data.local) {
                // Registra transação financeira da Entrega
                await tx.transaction.create({
                    data: {
                        storeId,
                        type: 'ENTRADA',
                        category: 'VENDA',
                        status: TransactionState.REALIZADA,
                        amount: totalWithDelivery,
                        description: `Venda local #${newOrder.id.slice(0, 8)}`,
                        orderId: newOrder.id
                    }
                })

                // Cria histórico de estoque
                for (const item of data.items) {
                    const pr = await tx.product.findUniqueOrThrow({ where: { id: item.productId } })

                    if (!pr) { throw new Error('Produto não encontrado') }

                    const newSt = pr.stock - item.quantity
                    if (newSt < 0) { throw new Error('Stock indisponível') }

                    await tx.product.update({
                        where: { id: item.productId },
                        data: { stock: { decrement: item.quantity } }
                    })

                    const lot = await tx.lot.findFirstOrThrow({
                        where: { productId: item.productId, quantity: { gt: 0 } },
                        orderBy: { createdAt: 'asc' }
                    })

                    await tx.lot.update({
                        where: { id: lot?.id, },
                        data: { quantity: { decrement: item.quantity } }
                    })

                    // Registra transação financeira da CMV
                    await tx.transaction.create({
                        data: {
                            storeId,
                            type: 'SAIDA',
                            category: 'COMISSAO',
                            status: TransactionState.REALIZADA,
                            amount: -(lot.unitCost * item.quantity),
                            description: `CMV de #${item.quantity} - ${item.name} a ${formatCurrency(lot.unitCost)}`,
                            orderId: newOrder.id
                        }
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: item.productId,
                            quantity: -item.quantity,
                            type: 'OUT',
                            reason: 'ORDER_CREATE',
                            orderId: newOrder.id,
                            lotId: lot?.id || ''
                        }
                    })
                }
            }

            return newOrder
        })

        revalidatePath('/pedidos')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Pedido não registrado, Stock indisponível ou Produto não encontrado' }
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

export async function assignDelivery(orderId: string, deliveryManId: string, storeId: string, startedAt?: string | null) {
    const start = startedAt ? new Date(startedAt).toISOString() : undefined

    try {
        const order = await prisma.$transaction(async (tx) => {
            const or = await tx.order.update({
                where: { id: orderId },
                data: {
                    status: 'PRONTA',
                    delivery: {
                        create: {
                            storeid: storeId,
                            deliveryManId,
                            status: 'ATRIBUIDA',
                            startedAt: start
                        }
                    }
                },
                include: {
                    delivery: {
                        include: { deliveryMan: { include: { user: true } } }
                    }
                }
            })

            await createNotification({
                title: 'Nova Entraga agendada',
                message: `Tens uma nova entrega em ${or.deliveryAddress} aos ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                userId: or.delivery?.deliveryMan.userId
            })

            return or
        })

        revalidatePath('/orders')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao atribuir entregador' }
    }
}

export async function markAsRun(orderId: string) {
    try {
        const order = await prisma.$transaction(async (tx) => {
            const or = await tx.order.update({
                where: { id: orderId },
                data: {
                    status: 'EM_ENTREGA',
                    delivery: {
                        update: {
                            status: 'EM_ENTREGA',
                            startedAt: new Date().toISOString()
                        }
                    }
                },
                include: {
                    delivery: {
                        include: { deliveryMan: { include: { user: true } } }
                    }
                }
            })

            await createNotification({
                title: 'Nova Entraga Em Rota',
                message: `Pedido #${or.id.substring(0, 7)} foi marcado em Rota as ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                // userId: deliveryManId
                storeId: or.storeId
            })

            return or
        })

        revalidatePath('/orders')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao atribuir entregador' }
    }
}

export async function markAsCancel(orderId: string) {
    try {
        const order = await prisma.$transaction(async (tx) => {
            const or = await tx.order.update({
                where: { id: orderId },
                data: {
                    status: 'CANCELADA',
                    delivery: {
                        update: {
                            status: 'CANCELADA',
                            startedAt: new Date().toISOString()
                        }
                    }
                },
                include: {
                    delivery: {
                        include: { deliveryMan: { include: { user: true } } }
                    }
                }
            })

            await createNotification({
                title: 'Entrega cancelada',
                message: `Pedido #${or.id.substring(0, 7)} foi cancelado as ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                // userId: deliveryManId
                storeId: or.storeId
            })

            return or
        })

        revalidatePath('/orders')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao atribuir entregador' }
    }
}

export async function updateDeliveryStatus(deliveryId: string, orderId: string, status: DeliveryStatus) {
    try {
        const delivery = await prisma.$transaction(async (tx) => {
            const dly = await tx.delivery.update({
                where: { id: deliveryId },
                data: {
                    status,
                    ...(status === 'ENTREGUE' && { completedAt: new Date() })
                }
            })

            // Se entrega foi concluída, atualiza status do pedido
            await tx.order.update({
                where: { id: orderId },
                data: {
                    status: 'ENTREGUE',
                    deliveredAt: new Date()
                }
            })

            await createNotification({
                title: 'Nova Entraga Concluida',
                message: `Pedido #${orderId.substring(0, 7)} foi marcado ${status.toLowerCase()} as ${formatDate(new Date().toISOString())}`,
                link: `/orders/${orderId}`,
                // userId: deliveryManId
                storeId: dly.storeid
            })

            return dly
        })

        revalidatePath('/pedidos')
        return { success: true, data: delivery }
    } catch (error) {
        return { success: false, error: 'Erro ao atualizar entrega' }
    }
}