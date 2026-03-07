"use server"

import { prisma } from "@/lib/prisma"



export async function transferDeliveryStock(fromDeliveryStockId: string, toDeliveryManId: string, quantity: number,) {
    try {
        await prisma.$transaction(async (tx) => {

            const originStock = await tx.deliveryStock.findUnique({
                where: { id: fromDeliveryStockId }
            })

            if (!originStock) {
                throw new Error("Stock de origem não encontrado")
            }

            if (originStock.quantityRemaining < quantity) {
                throw new Error("Stock insuficiente para transferência")
            }

            // 1️⃣ reduzir origem
            await tx.deliveryStock.update({
                where: { id: fromDeliveryStockId },
                data: {
                    quantityRemaining: {
                        decrement: quantity
                    }
                }
            })

            // 2️⃣ procurar se destino já tem stock desse lote
            const targetStock = await tx.deliveryStock.findFirst({
                where: {
                    deliveryManId: toDeliveryManId,
                    productId: originStock.productId,
                    lotId: originStock.lotId
                }
            })

            if (targetStock) {

                // 3️⃣ aumentar existente
                await tx.deliveryStock.update({
                    where: { id: targetStock.id },
                    data: {
                        quantityAssigned: {
                            increment: quantity
                        },
                        quantityRemaining: {
                            increment: quantity
                        }
                    }
                })

            } else {

                // 4️⃣ criar novo
                await tx.deliveryStock.create({
                    data: {
                        deliveryManId: toDeliveryManId,
                        productId: originStock.productId,
                        lotId: originStock.lotId,
                        quantityAssigned: quantity,
                        quantityRemaining: quantity,
                        unitCost: originStock.unitCost,
                        salePrice: originStock.salePrice
                    }
                })

            }

            // 5️⃣ histórico saída
            await tx.stockHistory.create({
                data: {
                    productId: originStock.productId,
                    lotId: originStock.lotId,
                    quantity,
                    type: "OUT",
                    reason: "DELIVERY_TRANSFER"
                }
            })

            // 6️⃣ histórico entrada
            await tx.stockHistory.create({
                data: {
                    productId: originStock.productId,
                    lotId: originStock.lotId,
                    quantity,
                    type: "IN",
                    reason: "DELIVERY_TRANSFER"
                }
            })

            return {
                success: true
            }

        })

        return { success: true }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao transferir Stock" }
    }
}