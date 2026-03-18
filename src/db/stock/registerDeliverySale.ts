"use server"

import { prisma } from "@/lib/prisma"
import { OrderStatus, TransactionCategory, TransactionState, TransactionType } from "@prisma/client"

type Input = {
    deliveryStockId: string
    quantity: number
    storeId: string
    customerId: string
}

export async function registerDeliverySale({
    deliveryStockId,
    quantity,
    storeId,
    customerId
}: Input) {

    return prisma.$transaction(async (tx) => {

        const deliveryStock = await tx.deliveryStock.findUnique({
            where: { id: deliveryStockId },
            include: {
                product: true,
                deliveryMan: true
            }
        })

        if (!deliveryStock) {
            throw new Error("Stock do entregador não encontrado")
        }

        if (deliveryStock.quantitySold < quantity) {
            throw new Error("Quantidade insuficiente")
        }

        const price = deliveryStock.product?.price || 0

        const total = price * quantity

        // 1️⃣ diminuir stock do entregador
        await tx.deliveryStock.update({
            where: { id: deliveryStockId },
            data: {
                quantitySold: {
                    decrement: quantity
                }
            }
        })

        // 2️⃣ criar order
        const order = await tx.order.create({
            data: {
                storeId,
                customerId,
                total,
                status: OrderStatus.ENTREGUE
            }
        })

        // 3️⃣ criar order item
        await tx.orderItem.create({
            data: {
                orderId: order.id,
                productId: deliveryStock.productId,
                quantity,
                price
            }
        })

        // 4️⃣ registrar transação
        await tx.transaction.create({
            data: {
                storeId,
                type: TransactionType.ENTRADA,
                category: TransactionCategory.VENDA,
                status: TransactionState.REALIZADA,
                amount: total,
                orderId: order.id
            }
        })

        // 5️⃣ registrar histórico de stock
        await tx.stockHistory.create({
            data: {
                productId: deliveryStock.productId,
                lotId: deliveryStock.lotId,
                orderId: order.id,
                quantity,
                type: "OUT",
                reason: "ORDER_CREATE"
            }
        })

        return order
    })
}