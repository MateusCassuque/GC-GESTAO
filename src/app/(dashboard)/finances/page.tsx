"use client"

import { ArrowDown, ChartArea, GitBranchIcon, Wallet } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/layout/PageHeader"
import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import { useFinance, useStock, useStore } from "@/store"
import { useEffect, useState } from "react"
import TransactionsModal from "./components/modalTransactions/modal"
import FinaceRelatorio from "./components/relatorios"
import Pagamentos from "./components/pagamentos"
import Contas from "./components/contas"



export default function FinancePage() {
    const { loading, fetchContas, fetchKPI, getGrafic } = useFinance()
    const { fetchKPI: fetchStockKPI, } = useStock()
    const { currentStore } = useStore()
    const [page, setPage] = useState<'contas' | 'Pagamentos' | 'Relatórios' | 'Movimentos'>('Relatórios')


    useEffect(() => {
        if (currentStore?.id) {
            fetchKPI(currentStore.id)
            fetchStockKPI(currentStore.id)
            fetchContas(currentStore.id)
        }

    }, [currentStore?.id])

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Wallet}
                title="Finanças"
                description="Receitas, despesas e rentabilidade do negócio"
                actions={
                    <Tabs value={page} onValueChange={(v: any) => setPage(v)}>
                        <TabsList>
                            <TabsTrigger value="Relatórios">
                                Relatórios <ChartArea />
                            </TabsTrigger>
                            <TabsTrigger value="Pagamentos">
                                Pagamentos <ArrowDown />
                            </TabsTrigger>
                            <TabsTrigger value="contas">
                                Contas <GitBranchIcon />
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                }
            />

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