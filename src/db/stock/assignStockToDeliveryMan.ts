"use server"

import { prisma } from "@/lib/prisma"

interface AssignStockInput {
    deliveryManId: string
    productId: string
    quantity: number
}

export async function assignStockToDeliveryMan(data: AssignStockInput) {
    try {
        const { deliveryManId, productId, quantity } = data

        const dly = await prisma.$transaction(async (tx) => {

            const product = await tx.product.findUnique({
                where: { id: productId }
            })

            if (!product) {
                throw new Error("Produto não encontrado")
            }

            if (product.stock < quantity) {
                throw new Error("Stock insuficiente")
            }

            let unitCost = 0

            const lot = await tx.lot.findFirstOrThrow({
                where: { productId, quantity: { not: 0 } },
                orderBy: { createdAt: 'asc' }
            })

            if (!lot) {
                throw new Error("Lote não encontrado")
            }

            unitCost = lot.unitCost

            if (lot.quantity < quantity) {
                throw new Error("Quantidade insuficiente no lote")
            }

            await tx.lot.update({
                where: { id: lot.id },
                data: {
                    quantity: {
                        decrement: quantity
                    }
                }
            })

            const deliverS = await tx.deliveryStock.findFirst({
                where: {
                    deliveryManId,
                    productId,
                    lotId: lot.id
                }
            })

            const deliveryStock = deliverS ? await tx.deliveryStock.update({
                where: { id: deliverS.id },
                data: {
                    quantityAssigned: { increment: quantity },
                    quantityRemaining: { increment: quantity },
                }
            }) : await tx.deliveryStock.create({
                data: {
                    deliveryManId,
                    productId,
                    lotId: lot.id,
                    quantityAssigned: quantity,
                    quantityRemaining: quantity,
                    unitCost,
                    salePrice: product.price
                }
            })

            await tx.product.update({
                where: { id: productId },
                data: {
                    stock: {
                        decrement: quantity
                    }
                }
            })

            await tx.stockHistory.create({
                data: {
                    productId,
                    lotId: lot.id,
                    quantity: -quantity,
                    type: "OUT",
                    reason: "DELIVERY_ASSIGN"
                }
            })

            return deliveryStock
        })

        return { success: true, data: dly }
    } catch (error) {
        return { success: false, error: 'Error atribuir stock' }
    }
}