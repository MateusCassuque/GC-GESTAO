"use client"

import { DollarSign, WalletCards, ArrowUp, ArrowDown, Plus, Clock, Store, Wallet, GitPullRequestArrowIcon, GitPullRequestClosed, ChartArea, GitBranchPlus, FolderPlus, GitBranchIcon } from "lucide-react"
import { DashboardFilters } from "./components/DashboardFilters"
import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import { useFinance, useStock, useStore } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { useEffect } from "react"
import { TransationsTab } from "./components/transationsTab"
import { Button } from "@/components/ui/button"
import { DespesasTab } from "./components/expensesTab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TransactionsModal from "./components/modalTransactions/modal"
import { useTransactionsModal } from "./components/modalTransactions/useModal"




export default function DashboardPage() {
    const { loading, fetchKPI, ledger, despesas, KPI,fetchContas } = useFinance()
    const { fetchKPI: fetchStockKPI, kpi: stockKpi } = useStock()
    const { currentStore } = useStore()
    const { openModal } = useTransactionsModal()


    useEffect(() => {
        if (currentStore?.id) {
            fetchKPI(currentStore.id)
            fetchStockKPI(currentStore.id)
            fetchContas(currentStore.id)
        }

    }, [currentStore])

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col items-end sm:flex-row sm:justify-between gap-4">
                {/* <DashboardFilters value={'today'} onChange={() => { }} /> */}

                <div className="flex flex-wrap gap-2">
                    <Button
                        size={'sm'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            openModal('CREATE')
                        }} >Nova Despesa <Plus /></Button>

                    <Button
                        size={'sm'}
                        variant={'secondary'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            openModal('NEW_ACCOUNT')
                        }} >Nova Conta <FolderPlus /></Button>

                    <Button
                        size={'sm'}
                        variant={'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // openModal('CREATE')
                        }} >Gerir Contas <GitBranchIcon /></Button>
                </div>

                {/* <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                 
                </div> */}
            </div>

            {loading ? (
                <DashboardSkeleton />
            ) : (
                <AnimatedWrapper>
                    <div className="space-y-6">

                        {/* Cards Financeiros */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            <StatCard
                                icon={WalletCards}
                                title="Receitas"
                                growth={KPI?.margem}
                                value={formatCurrency(KPI?.balance || 0)}
                                delay={0.4}
                            />

                            <StatCard
                                icon={DollarSign}
                                title="Lucros"
                                value={formatCurrency(KPI?.revenue.value || 0)}
                                growth={KPI?.revenue.growth}
                                delay={0.5}
                                mode="success"
                            />

                            <StatCard
                                icon={ArrowDown}
                                title="Total de Entradas"
                                value={formatCurrency(KPI?.totalEntradas || 0)}
                                delay={0.7}
                            />
                            <StatCard
                                icon={ArrowUp}
                                title="Total de Saidas"
                                value={formatCurrency((KPI?.totalSaidas || 0) * -1)}
                                // growth={Number.parseInt(KPI?.deliveries.rate.toFixed() || '0')}
                                delay={1.0}
                                mode="error"
                            // notBorder
                            />

                            {/* Stock KPI */}
                            <StatCard
                                icon={Wallet}
                                title="Activos em Stock"
                                value={formatCurrency(stockKpi?.receitas || 0)}
                                delay={0.7}
                            />

                            <StatCard
                                icon={DollarSign}
                                title="Possiveis Lucros em Stock"
                                value={formatCurrency(stockKpi?.lucros || 0)}
                                delay={0.7}
                            />

                            <StatCard
                                icon={Clock}
                                title="Total Pendente"
                                value={formatCurrency(KPI?.totalEntradasPendentes || 0)}
                                delay={0.7}
                                mode="panding"
                            />

                            <StatCard
                                icon={Store}
                                title="Total Despesas"
                                value={formatCurrency(KPI?.totalDespesas || 0)}
                                delay={0.7}
                            />
                        </div>

                        {/* <div className="grid gap-6 lg:grid-cols-2">
                            <div className="bg-card p-6 rounded-2xl  shadow-sm">
                                <h2 className="font-semibold mb-4">Receita por período</h2>
                                <RevenueChart data={Object.entries(KPI?.revenueList || {}).map((k, v) => {
                                    return {
                                        month: k[0],
                                        total: k[1].value
                                    }
                                })} />
                            </div>

                            <div className="bg-card p-6 rounded-2xl shadow-sm">
                                <h2 className="font-semibold mb-4">Status dos pedidos</h2>
                                <OrdersChart data={data.ordersByStatus} />
                            </div>
                        </div> */}

                        <Tabs defaultValue="transactions">
                            <TabsList className="flex justify-end dark:bg-primary">
                                <TabsTrigger value="transactions">Movimentos<GitPullRequestArrowIcon /> </TabsTrigger>
                                <TabsTrigger value="despesas">Despesas <GitPullRequestClosed /> </TabsTrigger>
                                <TabsTrigger value="CMV">CMV <ChartArea /> </TabsTrigger>
                            </TabsList>

                            <TabsContent value="transactions" className="mb-16"> <TransationsTab ledger={ledger} /> </TabsContent>
                            <TabsContent value="despesas" className="mb-16"> <DespesasTab despesas={despesas} /> </TabsContent>
                            <TabsContent value="CMV" className="mb-16"> <TransationsTab ledger={KPI?.CMV || []} /> </TabsContent>
                        </Tabs>
                    </div>
                </AnimatedWrapper>
            )}

            <TransactionsModal />
        </div>
    )
}