"use client"

import { useMemo } from "react"
import { Clock, PiggyBank, TrendingDown, TrendingUp, WalletCards } from "lucide-react"
import { useFinance } from "@/store"
import { formatCurrency } from "@/lib/utils"
import { COLORS, OrdersChart } from "./OrdersChart"
import ExpensesGrafic from "./graficExpenses"
import { DashboardChartPremium } from "@/components/shared/graficRevenue"
import { ExpensesByCategoryDetails } from "./ExpensesByCategoryDetails"
import { FinanceMetricCard } from "./FinanceMetricCard"

const toNumber = (value: unknown) => {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : 0
}

export default function FinaceRelatorio({ storeId }: { storeId?: string }) {
    const { KPI } = useFinance()

    const rawMargin = toNumber(KPI?.revenue?.growth ?? KPI?.margem)
    const margin = Number.isFinite(rawMargin) ? rawMargin : 0

    const categories = useMemo(() => {
        const map = new Map<string, { name: string; total: number; quantity: number; color: string }>()

        for (const item of KPI?.expensesChart || []) {
            const name = item.category || 'Outros'
            const total = Math.abs(toNumber(item.value))
            const quantity = toNumber(item.quantity)
            const existing = map.get(name)

            if (existing) {
                existing.total += total
                existing.quantity += quantity
            } else {
                map.set(name, {
                    name,
                    total,
                    quantity,
                    color: COLORS[map.size % COLORS.length],
                })
            }
        }

        return Array.from(map.values())
    }, [KPI?.expensesChart])

    return (
        <div className="space-y-4">
            {/* Indicadores financeiros */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                <FinanceMetricCard
                    label="Saldo em contas"
                    value={toNumber(KPI?.balance)}
                    icon={WalletCards}
                    tone="primary"
                    hint={`Caixa disponível: ${formatCurrency(toNumber(KPI?.caixa))}`}
                />
                <FinanceMetricCard
                    label="Total pendente"
                    value={toNumber(KPI?.totalEntradasPendentes)}
                    icon={Clock}
                    tone="amber"
                    hint="Entradas ainda por confirmar"
                    delay={0.05}
                />
                <FinanceMetricCard
                    label="Total de receitas"
                    value={toNumber(KPI?.totalEntradas)}
                    icon={TrendingUp}
                    tone="emerald"
                    hint="Entradas realizadas"
                    delay={0.1}
                />
                <FinanceMetricCard
                    label="Despesas"
                    value={toNumber(KPI?.totalDespesas)}
                    icon={TrendingDown}
                    tone="rose"
                    hint="Despesas registadas"
                    delay={0.15}
                />
                <FinanceMetricCard
                    label="Total de lucros"
                    value={toNumber(KPI?.revenue?.value)}
                    icon={PiggyBank}
                    tone="sky"
                    hint={`Margem: ${margin.toFixed(1)}%`}
                    delay={0.2}
                />
            </div>

            <DashboardChartPremium storeId={storeId} />

            <ExpensesByCategoryDetails data={categories} />

            <div className="grid gap-4 sm:grid-cols-2">
                <OrdersChart />
                <ExpensesGrafic />
            </div>
        </div>
    )
}
