"use client"

import { ArrowDown, ChartArea, GitBranchIcon, } from "lucide-react"
import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import { useFinance, useStock, useStore, useUserStore } from "@/store"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import TransactionsModal from "./components/modalTransactions/modal"
import FinaceRelatorio from "./components/relatorios"
import PagamentosAdmin from "./components/pagamentos"
import { usePayments } from "@/store/plan"



export default function PaymentsPage() {
    const { loading, fetchContas, fetchKPI, getGrafic } = useFinance()
    const { fetchKPI: fetchStockKPI, } = useStock()
    const { currentStore } = useStore()
    const {currentUser}=useUserStore()
    const [page, setPage] = useState<'Pagamentos' | 'Relatórios' | 'Movimentos'>('Pagamentos')
    const { fetchPayments, } = usePayments()


    useEffect(() => {
        if (currentStore?.id) {
            fetchKPI(currentStore.id)
            fetchStockKPI(currentStore.id)
            fetchContas(currentStore.id)
        } else {
            fetchPayments()
        }

    }, [currentStore?.id, currentUser?.id])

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
                </div>
            </div>

            {loading ? (
                <DashboardSkeleton />
            ) : (
                <AnimatedWrapper>
                    <div className="space-y-6">


                        {/* Relatórios */}
                        {/* {page === 'Relatórios' ?
                            <FinaceRelatorio />
                            : null
                        } */}

                        {/* Pagamentos */}
                        {page === 'Pagamentos' ?
                            <PagamentosAdmin />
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