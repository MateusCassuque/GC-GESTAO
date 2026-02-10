'use server'

import { prisma } from '@/lib/prisma'

/* ======================================================
   🛒 ORDERS – SERVER ACTIONS
   ====================================================== */

/**
 * Criar pedido
 * - Verifica stock
 * - Reserva produtos
 */
export async function createOrder(data: {
    storeId: string
    customerId?: string
    items: { productId: string; quantity: number }[]
}) {
    const { storeId, customerId, items } = data

    return prisma.$transaction(async (tx) => {
        // 1️⃣ Verificar stock
        for (const item of items) {
            const product = await tx.product.findUnique({
                where: { id: item.productId }
            })
            if (!product) throw new Error(`Produto ${item.productId} não existe`)
            if (product.stock < item.quantity) {
                throw new Error(`Stock insuficiente: ${product.name}`)
            }
        }

        // 2️⃣ Criar Order
        const total = await Promise.all(
            items.map(async (i) => {
                const product = await tx.product.findUnique({ where: { id: i.productId } })
                return (product!.price || 0) * i.quantity
            })
        ).then(arr => arr.reduce((a, b) => a + b, 0))

        const order = await tx.order.create({
            data: {
                storeId,
                customerId,
                status: 'PENDENTE',
                total
            }
        })

        // 3️⃣ Criar OrderItems
        for (const item of items) {
            await tx.orderItem.create({
                data: {
                    orderId: order.id,
                    productId: item.productId,
                    quantity: item.quantity,
                    price: (await tx.product.findUnique({ where: { id: item.productId } }))!.price
                }
            })

            // Reservar stock (diminuir temporário)
            await tx.product.update({
                where: { id: item.productId },
                data: {
                    stock: { decrement: item.quantity }
                }
            })
        }

        return order
    })
}

/**
 * Confirmar entrega
 * - Atualiza status
 * - Cria transações financeiras
 */
export async function confirmOrderDelivery(orderId: string) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
            where: { id: orderId }
        })
        if (!order) throw new Error('Pedido não encontrado')

        if (order.status === 'CANCELADA') throw new Error('Pedido cancelado')

        const COMMISSION_RATE = 0.1
        const commission = order.total * COMMISSION_RATE
        const netAmount = order.total - commission

        // Atualiza status
        await tx.order.update({
            where: { id: orderId },
            data: { status: 'ENTREGUE' }
        })

        // ENTRADA (VENDA)
        await tx.transaction.create({
            data: {
                storeId: order.storeId,
                type: 'ENTRADA',
                category: 'VENDA',
                amount: order.total,
                orderId: order.id
            }
        })

        // SAÍDA (COMISSÃO)
        await tx.transaction.create({
            data: {
                storeId: order.storeId,
                type: 'SAIDA',
                category: 'COMISSAO',
                amount: commission,
                orderId: order.id
            }
        })

        // Atualiza balance
        await tx.balance.upsert({
            where: { storeId: order.storeId },
            update: { amount: { increment: netAmount } },
            create: { storeId: order.storeId, amount: netAmount }
        })

        return { success: true }
    })
}

/**
 * Cancelar pedido
 * - Atualiza status
 * - Devolve stock
 * - Ajusta financeiro se já tinha transações
 */
export async function cancelOrder(orderId: string) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
            where: { id: orderId },
            include: { items: true }
        })
        if (!order) throw new Error('Pedido não encontrado')
        if (order.status === 'CANCELADA') throw new Error('Pedido já cancelado')

        // 1️⃣ Devolver stock
        for (const item of order.items) {
            await tx.product.update({
                where: { id: item.productId },
                data: { stock: { increment: item.quantity } }
            })
        }

        // 2️⃣ Ajustar financeiro se já existirem transações
        const transactions = await tx.transaction.findMany({
            where: { orderId }
        })
        for (const t of transactions) {
            // Cria transação inversa
            await tx.transaction.create({
                data: {
                    storeId: t.storeId,
                    type: t.type === 'ENTRADA' ? 'SAIDA' : 'ENTRADA',
                    category: t.category,
                    amount: t.amount,
                    description: 'Cancelamento pedido',
                    orderId
                }
            })

            // Ajusta balance
            await tx.balance.update({
                where: { storeId: t.storeId },
                data: {
                    amount: { increment: t.type === 'ENTRADA' ? -t.amount : t.amount }
                }
            })
        }

        // 3️⃣ Atualiza status do pedido
        await tx.order.update({
            where: { id: orderId },
            data: { status: 'CANCELADA' }
        })

        return { success: true }
    })
}

/**
 * Listar pedidos da loja
 */
export async function listStoreOrders(storeId: string, limit = 50) {
    return prisma.order.findMany({
        where: { storeId },
        include: { items: true },
        orderBy: { createdAt: 'desc' },
        take: limit
    })
}

/**
 * Buscar pedido por ID
 */
export async function getOrderById(orderId: string, storeId: string) {
    return prisma.order.findFirst({
        where: { id: orderId, storeId },
        include: { items: true }
    })
}
