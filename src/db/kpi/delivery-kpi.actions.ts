"use server"

import { prisma } from "@/lib/prisma"

export async function getDeliveryKPIs(storeId: string) {
    const deliveries = await prisma.delivery.count({ where: { storeid: storeId }})

    const completed = await prisma.delivery.count({
        where: { status: "ENTREGUE", storeid: storeId }
    })

    return {
        totalDeliveries: deliveries,
        completed,
        rate:
            deliveries > 0
                ? (completed / deliveries) * 100
                : 0
    }
}