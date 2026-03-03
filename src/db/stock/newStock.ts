"use server"
import { prisma } from "@/lib/prisma"

export async function registerProductAndStock(data: any) {
    let productId = data.productId

    if (data.isNewProduct && data.newProductData) {
        const { name, price, cost, quantity, categoryId } = data.newProductData
        const product = await prisma.product.create({
            data: { name, price, stock: quantity, storeId: data.storeId, categoryId }
        })
        // cria lote inicial
        await prisma.lot.create({
            data: {
                productId: product.id,
                quantity,
                unitCost: cost,
                expiryAt: data.expirationAt
            }
        })
        productId = product.id
    } else {
        // atualiza stock e cria lote/entrada
        await prisma.lot.create({
            data: {
                productId,
                quantity: data.quantity,
                unitCost: data.unitCost!,
                expiryAt: data.expirationAt
            }
        })
    }

    const stockHistory = await prisma.stockHistory.create({
        data: {
            productId,
            quantity: data.quantity,
            type: "IN",
            reason: data.isNewProduct ? "PRODUCT_ENTRY" : data.reason,
            // createdAt: new Date()
        }
    })

    return { productId, stockHistory }
}