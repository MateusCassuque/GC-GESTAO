"use client"

import { WalletCards, ArrowDown, Plus, Wallet, GitPullRequestArrowIcon, GitPullRequestClosed, ChartArea, GitBranchIcon, ListMusicIcon, Wallet2, ArrowLeftRight, ArrowUp, DollarSign } from "lucide-react"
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
import FinaceRelatorio from "./components/relatorios"
import Pagamentos from "./components/pagamentos"
import Contas from "./components/contas"
import Movimentos from "./components/movimentos"




export default function DashboardPage() {
    const { loading, contas, ledger, despesas, KPI, fetchContas, fetchKPI } = useFinance()
    const { fetchKPI: fetchStockKPI, kpi: stockKpi } = useStock()
    const { currentStore } = useStore()
    const { openModal } = useTransactionsModal()
    const [page, setPage] = useState<'contas' | 'Pagamentos' | 'Relatórios' | 'Movimentos'>('Relatórios')

    const aPagar = ledger.filter(lg => lg.status === 'PENDENTE' && lg.type === 'SAIDA')
    const aReceber = ledger.filter(lg => lg.status === 'PENDENTE' && lg.type === 'ENTRADA')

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

                    {/* <Button
                        size={'sm'}
                        variant={page === 'Movimentos' ? 'default' : 'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setPage('Movimentos')
                        }} >Movimentos <ListMusicIcon />
                    </Button> */}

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
            </div>

            {loading ? (
                <DashboardSkeleton />
            ) : (
                <AnimatedWrapper>
                    <div className="space-y-6">


                        {/* Relatórios */}
                        {page === 'Relatórios' ?
                            <FinaceRelatorio />
                            : null
                        }

                        {/* Contas*/}
                        {page === 'contas' ?
                            <Contas />
                            : null
                        }

                        {/* Pagamentos */}
                        {page === 'Pagamentos' ?
                            <Pagamentos />
                            : null}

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
                        </div> */}

                        {/* Movimentos*/}
                        {/* {page === 'Movimentos' ?
                            <Movimentos />
                            : null
                        } */}

                    </div>
                </AnimatedWrapper>
            )}

            <TransactionsModal />
        </div>
    )
}