"use server"

import { prisma } from "@/lib/prisma"

export async function getStockKPIs(storeId: string) {
    try {
        const [products, lotCost, history, deliveryKpi] = await Promise.all([
            prisma.product.findMany({ where: { storeId } }),

            prisma.lot.findMany({
                where: { product: { storeId } },
                select: { unitCost: true, quantity: true }
            }),

            prisma.stockHistory.findMany({
                where: { product: { storeId } },
                include: { product: true }
            }),

            getDeliveryStockKPI(storeId)
        ])

        const totalReceitas = products.reduce(
            (acc, p) => acc + (p?.price || 0) * p.stock,
            0
        )

        const totalCusto = lotCost.reduce(
            (acc, l) => acc + l.unitCost * l.quantity,
            0
        )

        const lowStock = products.filter((e) => e.slowStock >= e.stock).length

        const storeStock = products.reduce(
            (acc, p) => acc + p.stock,
            0
        )

        const totalSalles = history.filter(e => e.type === 'OUT' && (e.reason === 'ORDER_CREATE' || e.reason === 'DELIVERY_SALLE')).reduce(
            (acc, p) => acc + p.quantity,
            0
        ) * -1

        const totalSallesValue = history.filter(e => e.type === 'OUT' && (e.reason === 'ORDER_CREATE' || e.reason === 'DELIVERY_SALLE')).reduce(
            (acc, p) => acc + (p.quantity * (p.product?.price || 0)),
            0
        ) * -1

        const storeSalles = history.filter(e => e.type === 'OUT' && (e.reason === 'ORDER_CREATE')).reduce(
            (acc, p) => acc + p.quantity,
            0
        ) * -1

        const totalEntrada = history.filter(e => e.type === 'IN' && (e.reason === 'PRODUCT_ENTRY')).reduce((acc, p) => acc + p.quantity, 0)

        const data = {
            totalProducts: products.length,
            totalSalles,
            totalSallesValue,
            totalStock: storeStock + (deliveryKpi.data?.deliveryStock || 0),
            lowStockProducts: lowStock,
            receitas: totalReceitas,
            lucros: totalReceitas - totalCusto,
            storeStock, totalEntrada,
            storeSalles,
            ...deliveryKpi.data,
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar Stock-KPI' }
    }
}

export async function getDeliveryStockKPI(storeId: string) {
    try {
        const dlyRes = await prisma.deliveryStock.groupBy({
            by: ['productId', 'salePrice'],
            orderBy: { salePrice: 'asc' },
            where: {
                product: { storeId },
                quantityRemaining: {
                    gte: 0
                }
            },
            _count: { deliveryManId: true, productId: true },
            _sum: { quantityRemaining: true, quantityAssigned: true, quantitySold: true, quantityReturned: true }
        })

        const totalConsigned = dlyRes.reduce((acc, dly) => acc + (dly.salePrice || 0) * (dly._sum.quantityRemaining || 0), 0)

        const deliveryStock = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantityRemaining || 0), 0)
        const totalEntrege = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantityAssigned || 0), 0)
        const deliverySalles = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantitySold || 0), 0)
        const deliverySallesValue = dlyRes.reduce((acc, dly) => acc + (dly.salePrice || 0) * (dly._sum.quantitySold || 0), 0)
        const totalDevolvido = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantityReturned || 0), 0)

        const activeDeliverys = dlyRes[0]?._count.deliveryManId ?? 0
        const deliveryProducts = dlyRes[0]?._count.productId ?? 0

        const data = {
            deliveryStock, deliveryProducts,
            activeDeliverys, totalConsigned,
            deliverySalles, deliverySallesValue,
            totalDevolvido, totalEntrege,
        }
        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }
    }
}


export async function getStockManKPI(deliveryManId: string) {
    try {
        const [dlyRes, entregas] = await Promise.all([
            prisma.deliveryStock.groupBy({
                by: ['productId', 'unitCost', 'salePrice'],
                orderBy: { salePrice: 'asc' },
                where: {
                    deliveryManId,
                    quantityRemaining: {
                        gt: 0
                    }
                },
                // _count: { deliveryManId: true },
                // _sum: { quantityRemaining: true, quantityAssigned: true, quantitySold: true, quantityReturned: true }
                _sum: { quantityRemaining: true, quantityAssigned: true, quantityReturned: true, quantitySold: true }
            }),

            prisma.order.findMany({
                where: {
                    delivery: { deliveryManId },
                }, include: {
                    transactions: true
                }
            }),
        ])


        const totalConsigned = dlyRes.reduce((acc, dly) => acc + (dly.salePrice || 0) * (dly._sum.quantityRemaining || 1), 0)
        const totalUnidades = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantityRemaining || 1), 0)


        const deliverySalles = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantitySold || 0), 0)
        const deliverySallesValue = dlyRes.reduce((acc, dly) => acc + (dly.salePrice || 0) * (dly._sum.quantitySold || 0), 0)
        const totalDevolvido = dlyRes.reduce((acc, dly) => acc + (dly._sum.quantityReturned || 0), 0)
        const entregasRealizadas = entregas.filter(dly => dly.status === 'ENTREGUE')
        let p = 0
        let pp = 0


        for (const en of entregas) {
            const trsP = en.transactions.filter(e => e.category === 'ENTREGA' && e.status === 'PENDENTE')
            const trs = en.transactions.filter(e => e.category === 'ENTREGA' && e.status === 'REALIZADA')

            p += trs.reduce((acc, tr) => acc + tr.amount, 0)
            pp += trsP.reduce((acc, tr) => acc + tr.amount, 0)
        }

        const totalPendente = pp * -1
        const totalFacturado = p * -1

        return {
            success: true, data: {
                deliverySalles,
                deliverySallesValue,
                totalDevolvido,
                totalConsigned,
                totalUnidades,
                totalFacturado,
                totalPendente,
            }
        }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }
    }
}