"use server"

import { prisma } from "@/lib/prisma"
import { StockHistoryReason, StockHistoryType } from "@prisma/client"



export async function returnDeliveryStock(deliveryStockId: string, quantity: number,) {
    try {
        await prisma.$transaction(async (tx) => {

            const deliveryStock = await tx.deliveryStock.findUnique({
                where: { id: deliveryStockId }
            })

            if (!deliveryStock) {
                throw new Error("Stock do entregador não encontrado")
            }

            if (deliveryStock.quantityRemaining < quantity) {
                throw new Error("Quantidade insuficiente para devolução")
            }

            // 1️⃣ reduzir stock do entregador
            await tx.deliveryStock.update({
                where: { id: deliveryStockId },
                data: {
                    quantityRemaining: {
                        decrement: quantity
                    }
                }
            })

            // 2️⃣ devolver ao stock da loja
            await tx.product.update({
                where: { id: deliveryStock.productId },
                data: {
                    stock: {
                        increment: quantity
                    }
                }
            })

            // 3️⃣ devolver ao lote
            if (deliveryStock.lotId) {
                await tx.lot.update({
                    where: { id: deliveryStock.lotId },
                    data: {
                        quantity: {
                            increment: quantity
                        }
                    }
                })
            }

            // 4️⃣ registrar histórico
            await tx.stockHistory.create({
                data: {
                    productId: deliveryStock.productId,
                    lotId: deliveryStock.lotId,
                    quantity,
                    type: StockHistoryType.IN,
                    reason: StockHistoryReason.DELIVERY_RETURN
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