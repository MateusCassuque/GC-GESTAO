"use server"

import { prisma } from "@/lib/prisma"
import { buildDateFilter, getPreviousPeriod } from "@/lib/utils-date"
import { calculateTrend } from "@/lib/utils-kpi"

export async function getFinancialKPIs(storeId: string, dateRange?: any) {
    const filter = buildDateFilter(dateRange)

    const previousRange = getPreviousPeriod(dateRange)
    const previousFilter = buildDateFilter(previousRange)

    const [current, previous, expenses, balance] = await Promise.all([
        prisma.transaction.aggregate({
            where: { storeId, type: "ENTRADA", ...filter },
            _sum: { amount: true }
        }),

        prisma.transaction.aggregate({
            where: { storeId, type: "ENTRADA", ...previousFilter },
            _sum: { amount: true }
        }),

        prisma.expense.aggregate({
            where: { storeId, ...filter },
            _sum: { amount: true }
        }),

        prisma.balance.findUnique({
            where: { storeId }
        })
    ])

    const revenue = current._sum.amount ?? 0
    const previousRevenue = previous._sum.amount ?? 0
    const totalExpenses = expenses._sum.amount ?? 0

    return {
        revenue: calculateTrend(revenue, previousRevenue),
        expenses: totalExpenses,
        netProfit: revenue - totalExpenses,
        balance: balance?.amount ?? 0
    }
}