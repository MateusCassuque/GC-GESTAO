"use server"

import { prisma } from "@/lib/prisma"
import { buildDateFilter, getPreviousPeriod } from "@/lib/utils-date"
import { calculateTrend } from "@/lib/utils-kpi"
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
    revenueList: {
        hoje: PeriodRevenue
        ontem: PeriodRevenue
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
        updatedAt: end
            ? { gte: start, lt: end }
            : { gte: start },
    }

    const [income, expense] = await Promise.all([
        prisma.transaction.aggregate({
            where: { ...whereBase, type: "ENTRADA", status: 'REALIZADA', category: 'VENDA' },
            _sum: { amount: true },
        }),

        prisma.transaction.aggregate({
            where: { ...whereBase, type: "SAIDA", status: 'REALIZADA', category: 'COMISSAO' },
            _sum: { amount: true },
        }),
    ])

    const incomeValue = Number(income._sum.amount ?? 0)
    const expenseValue = Number(expense._sum.amount ?? 0)
    return incomeValue + expenseValue
}

export async function getFinancialKPIs(storeId: string): Promise<KPIResponse> {
    const now = new Date()

    const date1 = subDays(now, 1)
    const prevDate1 = subDays(date1, 1)
    const prevDate2 = subDays(date1, 1)

    const date7 = subDays(now, 7)
    const prevDate7 = subDays(date7, 7)

    const date30 = subDays(now, 30)
    const prevDate30 = subDays(date30, 30)

    const date3m = subMonths(now, 3)
    const prevDate3m = subMonths(date3m, 3)

    const date12m = subMonths(now, 12)
    const prevDate12m = subMonths(date12m, 12)

    const [
        hoje,
        ontem,
        anteontem,
        current7,
        previous7,
        current30,
        previous30,
        current3m,
        previous3m,
        current12m,
        previous12m,
    ] = await Promise.all([
        calculateNet(storeId, date1, now),
        calculateNet(storeId, prevDate1, date1),
        calculateNet(storeId, prevDate2, prevDate1),
        calculateNet(storeId, date7, now),
        calculateNet(storeId, prevDate7, date7),
        calculateNet(storeId, date30),
        calculateNet(storeId, prevDate30, date30),
        calculateNet(storeId, date3m),
        calculateNet(storeId, prevDate3m, date3m),
        calculateNet(storeId, date12m),
        calculateNet(storeId, prevDate12m, date12m),
    ])

    return {
        revenueList: {
            hoje: {
                value: hoje,
                growth: calculateGrowth(hoje, ontem)
            },
            ontem: {
                value: ontem,
                growth: calculateGrowth(ontem, anteontem)
            },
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


export async function getDailyTransactionsChartPremium(storeId:string) {
    const today = new Date()
    const startDate = new Date()
    startDate.setDate(today.getDate() - 29) // últimos 30 dias incluindo hoje

    // Agrupar direto no Prisma por dia e tipo
    const grouped = await prisma.transaction.groupBy({
        by: ["category", "createdAt"],
        where: {
            storeId,
            createdAt: { gte: startDate },
            AND: [
                { category: { not: 'TRANSFERENCIA' } },
                { category: { not: 'AJUSTE' } },
                // { category: { not: 'COMISSAO' } },
                { status: 'REALIZADA' }
            ]
        },
        _sum: { amount: true },
        orderBy: { createdAt: "asc" }
    })


    // Montar map por dia
    const resultMap: Record<string, { totalEntradas: number; totalSaidas: number, totalDespesas: number }> = {}

    grouped.forEach(g => {
        const dia = g.createdAt.toISOString().split("T")[0]
        if (!resultMap[dia]) resultMap[dia] = { totalEntradas: 0, totalSaidas: 0, totalDespesas: 0 }

        if (g.category === "VENDA") {
            resultMap[dia].totalEntradas = g._sum.amount ?? 0
        } else if (g.category === 'ENTREGA') {
            resultMap[dia].totalSaidas = g._sum.amount ?? 0
        } else {
            resultMap[dia].totalDespesas = g._sum.amount ?? 0
        }
    })

    // Gerar todos os 30 dias, preenchendo zeros
    const labels: string[] = []
    const totalEntradas: number[] = []
    const totalSaidas: number[] = []
    const totalLucro: number[] = []

    for (let i = 0; i < 30; i++) {
        const d = new Date(startDate)
        d.setDate(startDate.getDate() + i)
        const dia = d.toISOString().split("T")[0]

        const data = resultMap[dia] ?? { totalEntradas: 0, totalSaidas: 0 }

        labels.push(dia)
        totalEntradas.push(data.totalEntradas)
        totalSaidas.push(data.totalSaidas * -1)
        totalLucro.push((data.totalEntradas - (data.totalDespesas * -1)) || 0)
    }

    // Estrutura já pronta para Recharts
    const chartData = [
        {
            name: "Entradas",
            data: totalEntradas,
            stroke: "#1a498f", // verde
            fill: "rgba(74, 222, 128, 0.2)"
        },
        {
            name: "Saidas",
            data: totalSaidas,
            stroke: "#e7000b", // vermelho
            fill: "rgba(248, 113, 113, 0.2)"
        },
        {
            name: "Lucro",
            data: totalLucro,
            stroke: "#4ade80", // azul
            fill: "rgba(96, 165, 250, 0.2)"
        }
    ]

    return { labels, datasets: chartData }
}