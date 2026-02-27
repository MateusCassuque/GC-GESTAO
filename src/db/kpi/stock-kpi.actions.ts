"use server"

import { prisma } from "@/lib/prisma"

export async function getStockKPIs(storeId: string) {
    try {
        const [products, lowStock, stockValue] = await Promise.all([
            prisma.product.count({ where: { storeId } }),

            prisma.product.count({
                where: { storeId, stock: { lt: 5 } }
            }),

            prisma.product.findMany({
                where: { storeId },
                select: { price: true, stock: true }
            })
        ])

        const totalValue = stockValue.reduce(
            (acc, p) => acc + p.price * p.stock,
            0
        )

        const totalStock = stockValue.reduce(
            (acc, p) => acc + p.stock,
            0
        )

        const data = {
            totalProducts: products,
            lowStockProducts: lowStock,
            stockValue: totalValue,
            totalStock
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar Stock-KPI' }
    }
}