"use client"

import { DollarSign, WalletCards, ArrowDown, Clock } from "lucide-react"
import { useFinance, } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { OrdersChart } from "./OrdersChart"
import ExpensesGrafic from "./graficExpenses"
import { GraphycLine } from "./transactionsLine"
import { FinanceContasChart } from "./contasChart"




export default function FinaceRelatorio() {
    const { KPI } = useFinance()

    return (
        <div className="">
            {/* Cards Financeiros */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <StatCard
                    icon={WalletCards}
                    title="Receitas Actual"
                    growth={KPI?.margem}
                    value={formatCurrency(KPI?.balance || 0)}
                    delay={0.4}
                    mode="info"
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

                <StatCard
                    icon={ArrowDown}
                    title="Total de Entradas"
                    value={formatCurrency(KPI?.totalEntradas || 0)}
                    delay={0.7}

                />



                {KPI?.totalEntradasPendentes ? <StatCard
                    icon={Clock}
                    title="Total Pendente"
                    value={formatCurrency(KPI?.totalEntradasPendentes || 0)}
                    delay={0.7}
                    mode="panding"
                /> : null}


            </div>


            <div className="grid sm:grid-cols-2 mx-auto my-10 gap-4">
                <OrdersChart key={'lucros'} />
                <ExpensesGrafic />

                <GraphycLine />
                <FinanceContasChart key={12} />
            </div>
        </div>
    )
}