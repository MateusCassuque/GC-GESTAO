'use server'

import { createNotification } from '@/db'
import { auth } from '@/lib/auth'
import { CriptPassword } from '@/lib/criptPass'
import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate } from '@/lib/utils'
import { OrderFormData } from '@/types'
import { DeliveryStatus, OrderStatus, Prisma, StockHistoryReason, TransactionState, UserRole } from '@prisma/client'
import {
    subDays,
    addDays,
    addMonths,
    startOfDay,
    endOfDay,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    isValid,
} from 'date-fns'
import { revalidatePath } from 'next/cache'


const ORDERS_PAGE_SIZE = 6

function buildDeliveredAtFilter(deliveredAt: string | undefined, now: Date): Prisma.DateTimeNullableFilter | undefined {
    const today = { gte: startOfDay(now), lte: endOfDay(now) }

    if (!deliveredAt) return today

    switch (deliveredAt) {
        case 'all':
            return undefined
        case 'today':
            return today
        case 'yesterday': {
            const day = subDays(now, 1)
            return { gte: startOfDay(day), lte: endOfDay(day) }
        }
        case 'tomorrow': {
            const day = addDays(now, 1)
            return { gte: startOfDay(day), lte: endOfDay(day) }
        }
        case 'week':
            return {
                gte: startOfWeek(now, { weekStartsOn: 1 }),
                lte: endOfWeek(now, { weekStartsOn: 1 }),
            }
        case 'month':
            return {
                gte: startOfMonth(now),
                lte: endOfMonth(now),
            }
        case 'future':
            return { gte: today.gte, lte: endOfDay(addDays(now, 7)) }
        case 'nextMonth':
            return { gte: today.gte, lte: endOfDay(addMonths(now, 1)) }
        default: {
            const date = new Date(deliveredAt)
            if (!isValid(date)) return today
            return { gte: startOfDay(date), lte: endOfDay(date) }
        }
    }
}

export async function getOrders(
    storeId: string,
    status?: OrderStatus,
    deliveredAt?: string,
    cursor?: string,
    page?: number,
    search?: string
) {
    const now = new Date()
    const pageSize = ORDERS_PAGE_SIZE
    const searchTerm = search?.trim()

    try {
        const where: Prisma.OrderWhereInput = {
            storeId,
            AND: [
                status === undefined
                    ? { status: { not: 'ENTREGUE' } }
                    : (status as string) === 'all'
                        ? {}
                        : { status },
                { deliveredAt: buildDeliveredAtFilter(deliveredAt, now) },
                ...(searchTerm
                    ? [{
                        OR: [
                            { id: { contains: searchTerm, mode: 'insensitive' as const } },
                            { customer: { is: { name: { contains: searchTerm, mode: 'insensitive' as const } } } },
                            {
                                customer: {
                                    is: {
                                        user: {
                                            is: { telefone: { contains: searchTerm, mode: 'insensitive' as const } }
                                        }
                                    }
                                }
                            },
                            {
                                items: {
                                    some: {
                                        product: {
                                            name: { contains: searchTerm, mode: 'insensitive' as const }
                                        }
                                    }
                                }
                            },
                        ],
                    }]
                    : []),
            ],
        }

        const orders = await prisma.order.findMany({
            where,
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
            orderBy: { createdAt: 'desc' },
            ...(page
                ? {
                    skip: (page - 1) * pageSize,
                    take: pageSize,
                }
                : {
                    take: pageSize + 1,
                }),
            ...(cursor && !page ? { cursor: { id: cursor } } : {}),
        })

        const total = await prisma.order.count({ where })

        let nextCursor: string | null = null

        if (!page && orders.length > pageSize) {
            const next = orders.pop()
            nextCursor = next?.id ?? null
        }

        return { success: true, data: { orders, nextCursor, total } }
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
                },
                orderHistories: true,
                store: true,
                reviews: true
            },
        })

        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar pedidos' }
    }
}

export async function createOrder(storeId: string, data: OrderFormData) {
    try {
        const session = await auth()
        const start = data.deliveredAt ? new Date(data.deliveredAt).toISOString() : new Date().toISOString()
        const cliente = session?.user.role === 'CUSTOMER'

        if (!data.customerId && !data.customer?.name) {
            return { success: false, error: 'Cliente não informado' }
        }

        // if (!session) return { success: false, error: 'Vendedor não autorizado' }

        // Calcula total
        const total = data.items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
        const totalWithDelivery = total + (data.deliveryFee || 0)

        // Cria pedido
        const order = await prisma.$transaction(async (tx) => {
            // Cria ou busca cliente
            const password = CriptPassword('tudoAqui123#')

            const customerId = data.customerId ? data.customerId : (await tx.user.create({
                data: {
                    name: data.customer?.name || '',
                    email: `${Date.now()}@temp.com`, // Email temporário
                    role: 'CUSTOMER' as UserRole,
                    telefone: data.customer?.telefone || '',
                    address: data.customer?.address || '',
                    password,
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
                throw new Error('Cliente não informado')
            }

            const newOrder = await tx.order.create({
                data: {
                    storeId,
                    customerId,
                    status: data.local ? 'ENTREGUE' : data.status || 'PENDENTE',
                    total: totalWithDelivery,
                    deliveryAddress: !data.local ? data.deliveryAddress : undefined,
                    deliveryFee: data.deliveryFee || 0,
                    deliveredAt: start,
                    items: {
                        create: data.items.map(item => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            price: item.price,
                            lotId: item.lotId
                        }))
                    },
                    salerId: session?.user?.id
                },
                include: {
                    customer: { include: { user: true } }
                }
            })

            if (data.deliveryManId && !cliente) {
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
                    storeId
                })
            }

            // Registra transação financeira da Entrega
            if (!data.local) await tx.transaction.create({
                data: {
                    storeId: newOrder.storeId,
                    type: 'SAIDA',
                    category: 'ENTREGA',
                    status: TransactionState.PENDENTE,
                    amount: -(newOrder?.deliveryFee || 0),
                    orderId: newOrder.id,
                    description: `Entrega do Pedido #${newOrder.id.slice(0, 8)}`,
                }
            })

            // Registra transação financeira da Venda
            await tx.transaction.create({
                data: {
                    storeId,
                    type: 'ENTRADA',
                    category: 'VENDA',
                    status: data.local ? TransactionState.REALIZADA : TransactionState.PENDENTE,
                    amount: totalWithDelivery,
                    description: data.local ? `Venda local #${newOrder.id.slice(0, 8)}` : `Pedido #${newOrder.id.slice(0, 8)}`,
                    orderId: newOrder.id
                }
            })


            if (data.local) {
                // Cria histórico de estoque
                for (const item of data.items) {
                    const pr = await tx.product.findUniqueOrThrow({ where: { id: item.productId } })

                    if (!pr) { throw new Error('Produto não encontrado') }

                    const lot = await tx.lot.findFirstOrThrow({
                        where: { id: item.lotId }
                    })

                    const newSt = pr.stock - item.quantity
                    if (newSt < 0) { throw new Error('Stock indisponível') }

                    const newStL = lot.quantity - item.quantity
                    if (newStL < 0) { throw new Error('Stock insuficiente') }

                    await tx.product.update({
                        where: { id: item.productId },
                        data: { stock: { decrement: item.quantity } }
                    })

                    await tx.lot.update({
                        where: { id: lot?.id, },
                        data: { quantity: { decrement: item.quantity } }
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: item.productId,
                            quantity: -item.quantity,
                            type: 'OUT',
                            reason: StockHistoryReason.ORDER_CREATE,
                            orderId: newOrder.id,
                            lotId: lot?.id || ''
                        }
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
                }

                // BALANCE
                await tx.balance.upsert({
                    where: { storeId: newOrder.storeId },
                    create: {
                        storeId: newOrder.storeId,
                        amount: totalWithDelivery
                    },
                    update: {
                        amount: { increment: totalWithDelivery }
                    }
                })

            }

            const customer = await tx.customer.findUnique({ where: { id: customerId }, include: { user: true } })

            if (!session || session.user.role === 'CUSTOMER') {
                await createNotification({
                    title: 'Nova Encomenda',
                    message: `Nova Encomenda enviada com sucesso.`,
                    link: `/orders/${newOrder.id}`,
                    customerId: newOrder.customerId
                })

                await createNotification({
                    title: 'Nova Encomenda',
                    message: `Tem uma nova Encomenda de ${newOrder.customer?.name || ''}`,
                    link: `/orders/${newOrder.id}`,
                    storeId: storeId
                })
            }

            await tx.orderHistory.create({
                data: {
                    orderId: newOrder.id,
                    userid: session?.user?.id || newOrder.customer?.userId || '',
                    tipo: 'new',
                    descricao:
                        `Pedido registrado por ${session?.user?.name || newOrder.customer?.name} - ${session?.user?.role
                            ? session.user.role === 'STORE_OWNER' ? 'Gerente'
                                : session.user.role === 'CUSTOMER' ? 'Cliente'
                                    : ''
                            : 'Loja'}`
                }
            })


            return { newOrder, customer }
        })

        revalidatePath('/pedidos')
        return { success: true, data: order }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao finalizar venda" }
    }
}

export async function updateOrder(orderId: string, deliveryId: string, data: Partial<OrderFormData>) {
    try {
        const order = await prisma.$transaction(async (tx) => {
            const existingOrder = await tx.order.findUnique({
                where: { id: orderId },
                include: {
                    customer: true,
                    items: { include: { product: true } },
                    delivery: { include: { deliveryMan: { include: { user: true } } } }
                }
            })

            if (!existingOrder) throw new Error('Pedido não encontrado')

            const total = data.items?.reduce((acc, it) => acc + (it.quantity * it.price), 0)

            let customerId = data.customerId
            if (!customerId && data.customer?.name) {
                const password = CriptPassword('tudoAqui123#')
                const newCustomer = await tx.user.create({
                    data: {
                        name: data.customer.name,
                        email: `${Date.now()}@temp.com`,
                        role: 'CUSTOMER' as UserRole,
                        telefone: data.customer.telefone || '',
                        address: data.customer.address || '',
                        password,
                        storeId: existingOrder.storeId,
                        customer: {
                            create: {
                                name: data.customer.name,
                                storeId: existingOrder.storeId,
                            }
                        }
                    },
                    include: { customer: true }
                })

                customerId = newCustomer.customer?.id
            }

            const deliveredAt = data.deliveredAt ? new Date(data.deliveredAt) : undefined
            const validDeliveredAt =
                deliveredAt && !Number.isNaN(deliveredAt.getTime())
                    ? deliveredAt.toISOString()
                    : undefined

            await tx.order.update({
                where: { id: orderId },
                data: {
                    ...(customerId ? { customer: { connect: { id: customerId } } } : {}),
                    deliveryAddress: data.deliveryAddress,
                    deliveryFee: data.deliveryFee,
                    ...(validDeliveredAt ? { deliveredAt: validDeliveredAt } : {}),
                    ...(data.deliveryManId
                        ? existingOrder.delivery
                            ? {
                                delivery: {
                                    update: {
                                        deliveryManId: data.deliveryManId,
                                        ...(validDeliveredAt ? { startedAt: validDeliveredAt } : {}),
                                    }
                                }
                            }
                            : {
                                delivery: {
                                    create: {
                                        storeid: existingOrder.storeId,
                                        deliveryManId: data.deliveryManId,
                                        status: DeliveryStatus.ATRIBUIDA,
                                        ...(validDeliveredAt ? { startedAt: validDeliveredAt } : {}),
                                    }
                                }
                            }
                        : {}),
                    total: total !== undefined ? total : data.total ?? existingOrder.total
                }
            })

            // await tx.delivery.update({
            //     where: { id: deliveryId },
            //     data: {}
            // })

            if (data?.items)
                await tx.orderItem.deleteMany({
                    where: {
                        orderId: existingOrder.id
                    }
                })

            if (data?.items)
                for (const item of data?.items) {
                    await tx.orderItem.create({
                        data: {
                            orderId: existingOrder.id,
                            productId: item.productId,
                            lotId: item.lotId,
                            quantity: item.quantity,
                            price: item.price,
                        }
                    })
                }


            return await tx.order.findUnique({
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
        return { success: false, error: (error as Error).message || "Erro ao atualizar pedido" }
    }
}

export async function assignDelivery(orderId: string, deliveryManId: string, storeId: string, startedAt?: string | null) {
    const start = startedAt ? new Date(startedAt).toISOString() : undefined
    const session = await auth()

    if (!session) return { success: false, error: 'Erro ao atribuir entregador, usuário não autorizado.' }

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

            await tx.orderHistory.create({
                data: {
                    orderId: or.id,
                    userid: session.user?.id || '',
                    tipo: 'update',
                    descricao:
                        `Pedido Atribuida ao Entregador por ${session?.user?.name} - ${session?.user?.role ? session.user.role === 'STORE_OWNER' ? 'Gerente' : 'Vendedor' : 'Cliente'}`
                }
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
        const session = await auth()
        if (!session) throw new Error('Usuário não autenticado')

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
                    },
                    customer: { include: { user: true } }
                }
            })

            await tx.transaction.updateMany({
                where: { orderId: or.id }, data: {
                    status: 'PENDENTE'
                }
            })

            await tx.orderHistory.create({
                data: {
                    orderId: or.id,
                    userid: session.user.id,
                    tipo: 'update',
                    descricao: `Pedido marcado Em Rota por ${session.user.name} - ${session?.user?.role ? session.user.role === 'STORE_OWNER' ? 'Gerente' : 'Vendedor' : 'Cliente'}`
                }
            })

            await createNotification({
                title: 'Nova Entraga Em Rota',
                message: `Pedido #${or.id.substring(0, 7)} foi marcado em Rota as ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                storeId: or.storeId
            })

            await createNotification({
                title: 'Nova Entraga Em Rota',
                message: `Pedido #${or.id.substring(0, 7)} foi marcado em Rota as ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                customerId: or.customerId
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
        const session = await auth()
        if (!session) throw new Error('Usuário não autenticado')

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
                    },
                    customer: { include: { user: true } }
                }
            })

            await tx.transaction.updateMany({
                where: { orderId: or.id }, data: {
                    status: 'CANCELADA'
                }
            })

            await createNotification({
                title: 'Entrega cancelada',
                message: `Pedido #${or.id.substring(0, 7)} foi cancelado as ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                userId: or.delivery?.deliveryMan.userId
            })

            await createNotification({
                title: 'Entrega cancelada',
                message: `Pedido #${or.id.substring(0, 7)} foi cancelado as ${formatDate(or.delivery?.startedAt || '')}`,
                link: `/orders/${or.id}`,
                customerId: or.customerId
            })

            await tx.orderHistory.create({
                data: {
                    orderId: or.id,
                    userid: session.user.id,
                    tipo: 'cancel',
                    descricao: `Pedido cancelado por ${session.user.name} - ${session.user.role}`
                }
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
        const session = await auth()
        if (!session) throw new Error('Usuário não autenticado')

        const delivery = await prisma.$transaction(async (tx) => {
            const dly = await tx.delivery.update({
                where: { id: deliveryId },
                data: {
                    status,
                    ...(status === 'ENTREGUE' && { completedAt: new Date() })
                }
            })

            // Se entrega foi concluída, atualiza status do pedido
            const or = await tx.order.update({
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

            await tx.orderHistory.create({
                data: {
                    orderId: or.id,
                    userid: session.user.id,
                    tipo: 'update',
                    descricao: `Pedido atualizado por ${session.user.name} - ${session.user.role}`
                }
            })

            return dly
        })

        revalidatePath('/pedidos')
        return { success: true, data: delivery }
    } catch (error) {
        return { success: false, error: 'Erro ao atualizar entrega' }
    }
}