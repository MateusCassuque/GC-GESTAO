"use server"

import { prisma } from "@/lib/prisma"

export async function getDeliveryKPIs(storeId: string) {

    const [deliveries, completed, topDelivers, entregas] = await Promise.all([
        prisma.delivery.count({ where: { storeid: storeId } }),

        prisma.delivery.count({
            where: { status: "ENTREGUE", storeid: storeId }
        }),

        prisma.delivery.groupBy({
            by: ["deliveryManId"],
            where: { storeid: storeId, status: 'ENTREGUE' },
            _count: { deliveryManId: true },
            orderBy: {
                _count: { deliveryManId: "desc" }
            },
            take: 3,
        }),

        prisma.order.findMany({
            where: { storeId, status: { not: 'ENTREGUE' } },
            include: { customer: true, delivery: { include: { deliveryMan: true } } },
            orderBy: {
                updatedAt: 'desc'
            },
            take: 5
        })

    ])

    return {
        totalDeliveries: deliveries,
        completed,
        topDelivers,
        entregas,
        rate:
            deliveries > 0
                ? (completed / deliveries) * 100
                : 0
    }
}