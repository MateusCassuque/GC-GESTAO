"use server"

import { prisma } from "@/lib/prisma"
import { buildDateFilter } from "@/lib/utils-date"
import { subDays, subMonths } from "date-fns"

export async function getSalesKPIs(storeId: string, dateRange?: any) {
    try {
        const filter = buildDateFilter(dateRange)
        const now = new Date()
        const ontem = subDays(now, 1)
        const pastManth = subMonths(now, 1)
        const pastOfPastManth = subMonths(pastManth, 1)

        const [orders, byStatus, bestSaler, salesProducts, actual, anterior, geral, vendasHoje, byStatusHoje] = await Promise.all([
            prisma.order.count({
                where: { storeId, ...filter }
            }),

            prisma.order.groupBy({
                by: ["status"],
                where: { storeId, ...filter },
                _count: true
            }),

            prisma.order.groupBy({
                by: ["salerId"],
                where: { status: 'ENTREGUE', storeId },
                _count: { salerId: true },
                _sum: { total: true },
                orderBy: {
                    _count: { salerId: 'desc' },
                },
                take: 1
            }),

            prisma.orderItem.groupBy({
                by: ["productId"],
                _sum: { quantity: true },
                where: { product: { storeId } },
                orderBy: {
                    _sum: { quantity: "desc" }
                },
            }),


            prisma.order.groupBy({
                by: ["status"],
                where: {
                    status: 'ENTREGUE',
                    createdAt: {
                        gte: pastManth,
                        lte: now
                    },
                    storeId
                },
                _sum: { total: true },
                orderBy: {
                    _count: { salerId: 'desc' },
                },
            }),

            prisma.order.groupBy({
                by: ["status"],
                where: {
                    status: 'ENTREGUE', createdAt: {
                        gte: pastOfPastManth,
                        lte: pastManth
                    },
                    storeId
                },
                _sum: { total: true },
                orderBy: {
                    _count: { salerId: 'desc' },
                },
            }),

            prisma.order.groupBy({
                by: ["status"],
                where: {
                    status: 'ENTREGUE',
                    storeId
                },
                _sum: { total: true },
                orderBy: {
                    _count: { salerId: 'desc' },
                },
            }),

            prisma.order.groupBy({
                by: ["status"],
                where: {
                    // status: 'ENTREGUE',
                    createdAt: {
                        gte: ontem,
                        lte: now
                    },
                    storeId
                },
                _sum: { total: true },
                orderBy: {
                    _count: { salerId: 'desc' },
                },
            }),

            prisma.order.groupBy({
                by: ["status"],
                where: {
                    storeId, createdAt: {
                        gte: ontem,
                        lte: now
                    },
                },
                _count: true
            }),
        ])

        const saler = await prisma.user.findUnique({ where: { id: bestSaler[0].salerId || '' } })

        const data = {
            totalOrders: orders,
            ordersByStatus: byStatus,
            bestSaler: {
                name: saler?.name,
                image: saler?.image,
                valor: bestSaler[0]._sum.total,
                quantity: bestSaler[0]._count.salerId
            },
            esteMes: {
                valor: actual.length ? actual[0]._sum.total || 0 : 0,
                grown: actual.length ? (((actual[0]._sum.total || 0) / (geral[0]._sum.total || 0)) * 100) : 0
            },
            mesAnterior: {
                valor: anterior.length ? anterior[0]._sum.total || 0 : 0,
                grown: anterior.length ? (((anterior[0]._sum.total || 0) / (actual[0]._sum.total || 0)) * 100) : 0
            },
            hoje: {
                vendas: vendasHoje.filter(v => v.status === 'ENTREGUE').reduce((acc, vh) => acc + (vh._sum.total || 0), 0),
                vendasPendentes: vendasHoje.filter(v => (v.status != 'ENTREGUE' && v.status != 'CANCELADA')).reduce((acc, vh) => acc + (vh._sum.total || 0), 0),
                byStatusHoje
            },
            topProducts: salesProducts.filter((sp, i) => i <= 2), salesProducts
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Error ao buscar KPi📈' }
    }
}

export async function SalesFix() {
    try {
        const owners = await prisma.user.findMany({
            where: {
                role: 'STORE_OWNER'
            }
        })

        for (const own of owners) {
            if (own.storeId) await prisma.order.updateMany({
                where: {
                    storeId: own.storeId,
                    salerId: null
                }, data: {
                    salerId: own.id
                }
            })
        }

        const data = {
            owners: owners.length
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Error ao resolver salars' }
    }
}