"use server"

import { prisma } from "@/lib/prisma"
import { buildDateFilter, getPreviousPeriod } from "@/lib/utils-date"
import { calculateTrend } from "@/lib/utils-kpi"
import { IBalance, ITransaction } from "@/types"
import { subDays, subMonths } from "date-fns"
import { unstable_cache, revalidateTag } from "next/cache"



export async function getFinancialKPI(storeId: string, dateRange?: any) {
    const filter = buildDateFilter(dateRange)

    const previousRange = getPreviousPeriod(dateRange)
    const previousFilter = buildDateFilter(previousRange)

    const [current, previous, expenses, balance, contas] = await Promise.all([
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
        }),

        prisma.financialAccount.findMany({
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
        balance: (balance?.amount || 0) + contas.reduce((acc, c) => acc + parseInt(c.balance.toFixed(1)), 0),
        caixa: balance?.amount || 0,
        contas
    }
}

export type PeriodRevenue = {
    value: number
    growth: number
}

export type KPIResponse = {
    balance: number,
    Ledge: ITransaction[],
    revenue: {
        value: number
        growth: number
    }
    revenueList: {
        last7Days: PeriodRevenue
        last30Days: PeriodRevenue
        last3Months: PeriodRevenue
        last12Months: PeriodRevenue
    }
}

function calculateGrowth(current: number, previous: number) {
    if (previous === 0) return current === 0 ? 0 : 100
    return Number((((current - previous) / previous) * 100).toFixed(2))
}

async function calculateNet(
    storeId: string,
    start: Date,
    end?: Date
) {
    const whereBase = {
        storeId,
        createdAt: end
            ? { gte: start, lt: end }
            : { gte: start },
    }

    const [income, expense] = await Promise.all([
        prisma.transaction.aggregate({
            where: { ...whereBase, type: "ENTRADA", status: 'REALIZADA' },
            _sum: { amount: true },
        }),
        prisma.transaction.aggregate({
            where: { ...whereBase, type: "SAIDA", status: 'REALIZADA' },
            _sum: { amount: true },
        }),
    ])

    const incomeValue = Number(income._sum.amount ?? 0)
    const expenseValue = Number(expense._sum.amount ?? 0)
    return incomeValue + expenseValue
}

async function _getFinancialKPI(storeId: string): Promise<KPIResponse> {
    const now = new Date()

    const date7 = subDays(now, 7)
    const prevDate7 = subDays(date7, 7)

    const date30 = subDays(now, 30)
    const prevDate30 = subDays(date30, 30)

    const date3m = subMonths(now, 3)
    const prevDate3m = subMonths(date3m, 3)

    const date12m = subMonths(now, 12)
    const prevDate12m = subMonths(date12m, 12)

    const [
        current7,
        previous7,
        current30,
        previous30,
        current3m,
        previous3m,
        current12m,
        previous12m,
        balance,
        Ledge,
    ] = await Promise.all([
        calculateNet(storeId, date7),
        calculateNet(storeId, prevDate7, date7),
        calculateNet(storeId, date30),
        calculateNet(storeId, prevDate30, date30),
        calculateNet(storeId, date3m),
        calculateNet(storeId, prevDate3m, date3m),
        calculateNet(storeId, date12m),
        calculateNet(storeId, prevDate12m, date12m),

        prisma.balance.findUnique({
            where: { storeId }, select: { amount: true }
        }),

        prisma.transaction.findMany({
            where: { storeId, status: 'REALIZADA' },
        }),
    ])



    return {
        balance: balance?.amount || 0,
        Ledge,
        revenue: {
            value: current12m,
            growth: calculateGrowth(current12m, previous12m),
        },
        revenueList: {
            last7Days: {
                value: current7,
                growth: calculateGrowth(current7, previous7),
            },
            last30Days: {
                value: current30,
                growth: calculateGrowth(current30, previous30),
            },
            last3Months: {
                value: current3m,
                growth: calculateGrowth(current3m, previous3m),
            },
            last12Months: {
                value: current12m,
                growth: calculateGrowth(current12m, previous12m),
            },
        },
    }
}

export const getFinancialKPIs = unstable_cache(
    async (storeId: string) => {
        if (!storeId) throw new Error("Store ID is required")
        return _getFinancialKPI(storeId)
    },
    ["financial-kpi"],
    {
        revalidate: 300, // 🔥 5 minutos
        tags: ["financial-kpi"],
    }
)