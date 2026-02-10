'use server'

import { prisma } from '@/lib/prisma'

export async function createOrder(data: { storeId: string; customerId?: string; items: { productId: string; quantity: number }[] }) {
    const { storeId, customerId, items } = data
    return prisma.$transaction(async (tx) => {
        for (const item of items) {
            const product = await tx.product.findUnique({ where: { id: item.productId } })
            if (!product) throw new Error(`Produto ${item.productId} não existe`)
            if (product.stock < item.quantity) throw new Error(`Stock insuficiente: ${product.name}`)
        }
        const total = (await Promise.all(items.map(async i => (await tx.product.findUnique({ where: { id: i.productId } }))!.price * i.quantity))).reduce((a, b) => a + b, 0)
        const order = await tx.order.create({ data: { storeId, customerId, status: 'PENDENTE', total } })
        for (const item of items) {
            await tx.orderItem.create({ data: { orderId: order.id, productId: item.productId, quantity: item.quantity, price: (await tx.product.findUnique({ where: { id: item.productId } }))!.price } })
            await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } })
        }
        return order
    })
}

export async function confirmOrderDelivery(orderId: string) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({ where: { id: orderId } })
        if (!order) throw new Error('Pedido não encontrado')
        if (order.status === 'CANCELADA') throw new Error('Pedido cancelado')
        const COMMISSION_RATE = 0.1
        const commission = order.total * COMMISSION_RATE
        const netAmount = order.total - commission
        await tx.order.update({ where: { id: orderId }, data: { status: 'ENTREGUE' } })
        await tx.transaction.create({ data: { storeId: order.storeId, type: 'ENTRADA', category: 'VENDA', amount: order.total, orderId: order.id } })
        await tx.transaction.create({ data: { storeId: order.storeId, type: 'SAIDA', category: 'COMISSAO', amount: commission, orderId: order.id } })
        await tx.balance.upsert({ where: { storeId: order.storeId }, update: { amount: { increment: netAmount } }, create: { storeId: order.storeId, amount: netAmount } })
        return { success: true }
    })
}

export async function cancelOrder(orderId: string) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({ where: { id: orderId }, include: { items: true } })
        if (!order) throw new Error('Pedido não encontrado')
        if (order.status === 'CANCELADA') throw new Error('Pedido já cancelado')
        for (const item of order.items) await tx.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } })
        const transactions = await tx.transaction.findMany({ where: { orderId } })
        for (const t of transactions) {
            await tx.transaction.create({ data: { storeId: t.storeId, type: t.type === 'ENTRADA' ? 'SAIDA' : 'ENTRADA', category: t.category, amount: t.amount, description: 'Cancelamento pedido', orderId } })
            await tx.balance.update({ where: { storeId: t.storeId }, data: { amount: { increment: t.type === 'ENTRADA' ? -t.amount : t.amount } } })
        }
        await tx.order.update({ where: { id: orderId }, data: { status: 'CANCELADA' } })
        return { success: true }
    })
}

export async function listStoreOrders(storeId: string, limit = 50) {
    return prisma.order.findMany({ where: { storeId }, include: { items: true }, orderBy: { createdAt: 'desc' }, take: limit })
}

export async function getOrderById(orderId: string, storeId: string) {
    return prisma.order.findFirst({ where: { id: orderId, storeId }, include: { items: true } })
}