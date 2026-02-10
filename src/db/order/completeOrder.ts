'use server'

import { prisma } from "@/lib/prisma"



export async function completeOrder(orderId: string) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
            where: { id: orderId },
            include: { store: true }
        })

        if (!order) throw new Error('Pedido não encontrado')

        const commissionRate = 0.1 // 10%
        const commission = order.total * commissionRate

        // ENTRADA - VENDA
        await tx.transaction.create({
            data: {
                storeId: order.storeId,
                type: 'ENTRADA',
                category: 'VENDA',
                amount: order.total,
                orderId: order.id
            }
        })

        // SAÍDA - COMISSÃO
        await tx.transaction.create({
            data: {
                storeId: order.storeId,
                type: 'SAIDA',
                category: 'COMISSAO',
                amount: commission,
                orderId: order.id
            }
        })

        // Atualizar balance
        await tx.balance.upsert({
            where: { storeId: order.storeId },
            update: {
                amount: {
                    increment: order.total - commission
                }
            },
            create: {
                storeId: order.storeId,
                amount: order.total - commission
            }
        })

        return { success: true }
    })
}