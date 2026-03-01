"use server"

import { prisma } from "@/lib/prisma"

export async function getCustomerKPIs(storeId: string) {
    const [totalCustomers, topCustomer] = await Promise.all([
        prisma.customer.count({ where: { storeId } }),

        prisma.order.groupBy({
            by: ["customerId"],
            where: { storeId },
            _sum: { total: true },
            orderBy: { _sum: { total: "desc" } },
            take: 3
        })
    ])

    return {
        totalCustomers,
        topCustomer
    }
}