"use client"

import { DollarSign, WalletCards, ArrowUp, ArrowDown, Plus, Clock, Store, Wallet, GitPullRequestArrowIcon, GitPullRequestClosed, ChartArea, GitBranchPlus, FolderPlus, GitBranchIcon, ListMusicIcon, Wallet2, ArrowLeftRight } from "lucide-react"
import { DashboardFilters } from "./components/DashboardFilters"
import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import { useFinance, useStock, useStore } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { useEffect, useState } from "react"
import { TransationsTab } from "./components/transationsTab"
import { Button } from "@/components/ui/button"
import { DespesasTab } from "./components/expensesTab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TransactionsModal from "./components/modalTransactions/modal"
import { useTransactionsModal } from "./components/modalTransactions/useModal"
import { OrdersChart } from "./components/OrdersChart"
import { GraphycLine } from "./components/transactionsLine"
import ExpensesGrafic from "./components/graficExpenses"
import { FinanceContasChart } from "./components/contasChart"




export default function DashboardPage() {
    const { loading, contas, ledger, despesas, KPI, fetchContas, fetchKPI } = useFinance()
    const { fetchKPI: fetchStockKPI, kpi: stockKpi } = useStock()
    const { currentStore } = useStore()
    const { openModal } = useTransactionsModal()
    const [page, setPage] = useState<'contas' | 'Pagamentos' | 'Relatórios' | 'Movimentos'>('Relatórios')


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
                        variant={page === 'Relatórios' ? 'default' : 'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setPage('Relatórios')
                        }} >Relatórios <ChartArea />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={page === 'Pagamentos' ? 'default' : 'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setPage('Pagamentos')
                        }} >Pagamentos <ArrowDown />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={page === 'contas' ? 'default' : 'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setPage('contas')
                        }} >Contas <GitBranchIcon />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={page === 'Movimentos' ? 'default' : 'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setPage('Movimentos')
                        }} >Movimentos <ListMusicIcon />
                    </Button>

                    {/* <Button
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

                     */}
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


                        {/* Relatórios */}
                        {page === 'Relatórios' ?
                            <div className="">
                                {/* Cards Financeiros */}
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    <StatCard
                                        icon={WalletCards}
                                        title="Receitas Actual"
                                        growth={KPI?.margem}
                                        value={formatCurrency(KPI?.balance || 0)}
                                        delay={0.4}
                                    />

                                    <StatCard
                                        icon={DollarSign}
                                        title="Total de Lucros"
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



                                    {KPI?.totalEntradasPendentes ? <StatCard
                                        icon={Clock}
                                        title="Total Pendente"
                                        value={formatCurrency(KPI?.totalEntradasPendentes || 0)}
                                        delay={0.7}
                                        mode="error"
                                    /> : null}


                                </div>


                                <div className="grid sm:grid-cols-2 mx-auto my-10 gap-4">
                                    <OrdersChart key={'lucros'} />
                                    <ExpensesGrafic />

                                    <GraphycLine />
                                    <FinanceContasChart key={12} />
                                </div>
                            </div>
                            : null
                        }

                        {/* Contas*/}
                        {page === 'contas' ?
                            <div className="">
                                <div className="sm:flex items-center justify-between">

                                    <div className=""></div>

                                    <div className="flex flex-wrap items-center gap-4">
                                        <Button
                                            variant={'outline'}
                                            size={'sm'}
                                            onClick={e => {
                                                e.stopPropagation()
                                                e.preventDefault()
                                                // openModal('')
                                            }}>
                                            Transferir
                                            <ArrowLeftRight />
                                        </Button>

                                        <Button
                                            variant={'default'}
                                            size={'sm'}
                                            onClick={e => {
                                                e.stopPropagation()
                                                e.preventDefault()
                                                openModal('NEW_ACCOUNT')
                                            }}>
                                            Nova Conta
                                            <Wallet />
                                        </Button>
                                    </div>
                                </div>
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {contas.map((fc) => (
                                        <StatCard
                                            icon={Wallet2}
                                            title={fc.bankName || ''}
                                            description={<div>
                                                <p className="text-muted-foreground text-xs"> {fc.name} </p>
                                                <p className="text-muted-foreground text-xs"> {fc.accountNo} </p>
                                            </div>}
                                            value={formatCurrency(fc.balance)}
                                            delay={0.1}
                                            key={fc.id}
                                        />
                                    ))}

                                    <StatCard
                                        icon={WalletCards}
                                        title="Caixa / Cash"
                                        description={<p className="text-muted-foreground"> {currentStore?.name} </p>}
                                        value={formatCurrency(KPI?.caixa || 0)}
                                        delay={0.1}
                                        key={'caixa'}
                                    />
                                </div>
                            </div>
                            : null
                        }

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

                        {/* Movimentos*/}
                        {page === 'Movimentos' ?
                            <Tabs defaultValue="transactions">
                                <div className="sm:flex items-center justify-between">

                                    <TabsList className="flex justify-end dark:bg-primary my-5">
                                        <TabsTrigger value="transactions">Movimentos<GitPullRequestArrowIcon /> </TabsTrigger>
                                        <TabsTrigger value="despesas">Despesas <GitPullRequestClosed /> </TabsTrigger>
                                        <TabsTrigger value="CMV">CMV <ChartArea /> </TabsTrigger>
                                    </TabsList>

                                    <div className="flex flex-wrap items-center gap-4">
                                        <Button
                                            variant={'default'}
                                            size={'sm'}
                                            onClick={e => {
                                                e.stopPropagation()
                                                e.preventDefault()
                                                openModal('CREATE')
                                            }}>
                                            Nova Despesa
                                            <Plus />
                                        </Button>

                                        <Button
                                            variant={'outline'}
                                            size={'sm'}
                                            onClick={e => {
                                                e.stopPropagation()
                                                e.preventDefault()
                                                // openModal('')
                                            }}>
                                            Transferir
                                            <ArrowLeftRight />
                                        </Button>

                                        <Button
                                            variant={'outline'}
                                            size={'sm'}
                                            onClick={e => {
                                                e.stopPropagation()
                                                e.preventDefault()
                                                openModal('NEW_ACCOUNT')
                                            }}>
                                            Nova Conta
                                            <Wallet />
                                        </Button>
                                    </div>
                                </div>

                                <TabsContent value="transactions" className="mb-16"> <TransationsTab ledger={ledger} /> </TabsContent>
                                <TabsContent value="despesas" className="mb-16"> <DespesasTab despesas={despesas} /> </TabsContent>
                                <TabsContent value="CMV" className="mb-16"> <TransationsTab ledger={KPI?.CMV || []} /> </TabsContent>
                            </Tabs>
                            : null
                        }

                    </div>
                </AnimatedWrapper>
            )}

            <TransactionsModal />
        </div>
    )
}