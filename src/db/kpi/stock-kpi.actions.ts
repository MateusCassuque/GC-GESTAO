"use server"

import { prisma } from "@/lib/prisma"

export async function getStockKPIs(storeId: string) {
    try {
        const [products, lowStock, valueSeler, lotCost, history] = await Promise.all([
            prisma.product.count({ where: { storeId } }),

            prisma.product.count({
                where: { storeId, stock: { lt: 5 } }
            }),

            prisma.product.findMany({
                where: { storeId },
                select: { price: true, stock: true }
            }),

            prisma.lot.findMany({
                where: { product: { storeId } },
                select: { unitCost: true, quantity: true }
            }),

            prisma.stockHistory.findMany({
                where: { product: { storeId } },
                select: { type: true, quantity: true }
            })
        ])

        const totalReceitas = valueSeler.reduce(
            (acc, p) => acc + p.price * p.stock,
            0
        )

        const totalCusto = lotCost.reduce(
            (acc, l) => acc + l.unitCost * l.quantity,
            0
        )

        const totalStock = history.reduce(
            (acc, p) => acc + p.quantity,
            0
        )

        const totalVendido = history.filter(e => e.type === 'OUT').reduce(
            (acc, p) => acc + p.quantity,
            0
        ) * -1

        const data = {
            totalProducts: products,
            lowStockProducts: lowStock,
            receitas: totalReceitas,
            lucros: totalReceitas - totalCusto,
            totalStock,
            totalVendido
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar Stock-KPI' }
    }
}

export async function getDeliveryStockKPI(storeId: string) {
    try {
        const dlyRes = await prisma.deliveryStock.groupBy({
            by: ['productId', 'unitCost', 'salePrice'],
            orderBy: { salePrice: 'asc' },
            where: {
                product: { storeId },
                quantityRemaining: {
                    gt: 0
                }
            },
            _count: { deliveryManId: true },
            // _sum: { quantityRemaining: true, quantityAssigned: true, quantitySold: true, quantityReturned: true }
            _sum: { quantityRemaining: true }
        })

        const totalConsigned = dlyRes.reduce((acc, dly) => acc + (dly.salePrice || 0) * (dly._sum.quantityRemaining || 1), 0)
        const totalUnidades = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantityRemaining || 1), 0)
        const totalDeliverys = dlyRes.reduce((acc, dly) => acc + dly._count.deliveryManId, 0)

        return { success: true, data: { totalDeliverys, totalConsigned, totalUnidades } }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }
    }
}