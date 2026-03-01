"use server"

import { prisma } from "@/lib/prisma"
import { buildDateFilter } from "@/lib/utils-date"

export async function getSalesKPIs(storeId: string, dateRange?: any) {
    try {
        const filter = buildDateFilter(dateRange)

        const [orders, byStatus, avgTicket, topProducts] = await Promise.all([
            prisma.order.count({
                where: { storeId, ...filter }
            }),

            prisma.order.groupBy({
                by: ["status"],
                where: { storeId, ...filter },
                _count: true
            }),

            prisma.order.aggregate({
                where: { storeId, ...filter },
                _avg: { total: true }
            }),

            prisma.orderItem.groupBy({
                by: ["productId"],
                _sum: { quantity: true },
                where:{product:{storeId}},
                orderBy: {
                    _sum: { quantity: "desc" }
                },
                take: 3,
            })
        ])

        const data = {
            totalOrders: orders,
            ordersByStatus: byStatus,
            averageTicket: avgTicket._avg.total ?? 0,
            topProducts
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Error ao buscar KPi📈' }
    }
}