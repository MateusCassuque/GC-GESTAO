"use client"

import { DollarSign, WalletCards, ArrowDown, Clock } from "lucide-react"
import { useFinance, } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { COLORS, OrdersChart } from "./OrdersChart"
import ExpensesGrafic from "./graficExpenses"
import { GraphycLine } from "./transactionsLine"
import { FinanceContasChart } from "./contasChart"
import { DashboardChartPremium } from "@/components/shared/graficRevenue"
import { ExpensesByCategoryDetails } from "./ExpensesByCategoryDetails"




export default function FinaceRelatorio({ storeId }: { storeId?: string }) {
    const { KPI } = useFinance()

    return (
        <div className="">
            {/* Cards Financeiros */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <StatCard
                    icon={WalletCards}
                    title="Saldo em Contas"
                    growth={KPI?.margem}
                    value={formatCurrency(KPI?.balance || 0)}
                    delay={0.4}
                    mode="info"
                />

                {KPI?.totalEntradasPendentes ? <StatCard
                    icon={Clock}
                    title="Total Pendente"
                    value={formatCurrency(KPI?.totalEntradasPendentes || 0)}
                    delay={0.7}
                    mode="panding"
                /> : null}

                <StatCard
                    icon={ArrowDown}
                    title="Total de Receitas"
                    value={formatCurrency(KPI?.totalEntradas || 0)}
                    delay={0.7}

                />

                <StatCard
                    icon={DollarSign}
                    title="Total de Lucros"
                    value={formatCurrency(KPI?.revenue.value || 0)}
                    growth={KPI?.revenue.growth}
                    delay={0.5}
                    mode="success"
                    up
                />
            </div>


            <DashboardChartPremium storeId={storeId} />

            <ExpensesByCategoryDetails data={KPI?.expensesChart.map((ds, i) => {
                return {
                    name: ds.category,
                    total: ds.value,
                    quantity: ds.quantity,
                    color: COLORS[i]
                }
            }) || []} />


            <div className="grid sm:grid-cols-2 mx-auto my-10 gap-4">
                <OrdersChart key={'lucros'} />
                <ExpensesGrafic />

                {/* <GraphycLine /> */}
                {/* <FinanceContasChart key={12} /> */}
            </div>
        </div>
    )
}