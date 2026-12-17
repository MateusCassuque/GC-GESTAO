"use client"

import { useEffect, useState } from "react"
import { ArrowDownUp, ChartArea, Landmark, Wallet } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { PageHeader } from "@/components/layout/PageHeader"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import { useFinance, useStock, useStore } from "@/store"
import TransactionsModal from "./components/modalTransactions/modal"
import FinaceRelatorio from "./components/relatorios"
import Pagamentos from "./components/pagamentos"
import Contas from "./components/contas"

type FinanceTab = 'contas' | 'Pagamentos' | 'Relatórios'

function FinancePageSkeleton() {
    return (
        <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="surface rounded-2xl p-5">
                        <div className="flex items-start justify-between gap-3">
                            <div className="space-y-2.5">
                                <Skeleton className="h-3 w-24" />
                                <Skeleton className="h-6 w-28" />
                                <Skeleton className="h-3 w-32" />
                            </div>
                            <Skeleton className="size-10 rounded-xl" />
                        </div>
                    </div>
                ))}
            </div>
            <Skeleton className="h-[420px] rounded-2xl" />
            <div className="grid gap-4 lg:grid-cols-2">
                <Skeleton className="h-80 rounded-2xl" />
                <Skeleton className="h-80 rounded-2xl" />
            </div>
        </div>
    )
}

export default function FinancePage() {
    const { fetchContas, fetchKPI } = useFinance()
    const { fetchKPI: fetchStockKPI } = useStock()
    const { currentStore } = useStore()
    const [page, setPage] = useState<FinanceTab>('Relatórios')
    const [initialLoading, setInitialLoading] = useState(true)

    useEffect(() => {
        if (!currentStore?.id) return

        let active = true
        setInitialLoading(true)

        Promise.all([
            fetchKPI(currentStore.id),
            fetchStockKPI(currentStore.id),
            fetchContas(currentStore.id),
        ])
            .catch(() => {
                // Os erros são apresentados pelo próprio store
            })
            .finally(() => {
                if (active) setInitialLoading(false)
            })

        return () => {
            active = false
        }
    }, [currentStore?.id, fetchContas, fetchKPI, fetchStockKPI])

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Wallet}
                eyebrow="Gestão financeira"
                title="Finanças"
                description="Receitas, despesas, contas e pagamentos do negócio"
            />

            <Tabs
                value={page}
                onValueChange={(value) => setPage(value as FinanceTab)}
                className="gap-4"
            >
                <TabsList className="h-10 w-full justify-start gap-1 rounded-xl bg-muted/60 p-1 sm:w-fit">
                    <TabsTrigger
                        value="Relatórios"
                        className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background"
                    >
                        <ChartArea className="size-4" />
                        Relatórios
                    </TabsTrigger>
                    <TabsTrigger
                        value="Pagamentos"
                        className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background"
                    >
                        <ArrowDownUp className="size-4" />
                        Pagamentos
                    </TabsTrigger>
                    <TabsTrigger
                        value="contas"
                        className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background"
                    >
                        <Landmark className="size-4" />
                        Contas
                    </TabsTrigger>
                </TabsList>

                {initialLoading ? (
                    <FinancePageSkeleton />
                ) : (
                    <AnimatedWrapper key={page}>
                        <div className="space-y-5">
                            {page === 'Relatórios' ? (
                                <FinaceRelatorio storeId={currentStore?.id} />
                            ) : null}

                            {page === 'contas' ? <Contas /> : null}

                            {page === 'Pagamentos' ? <Pagamentos /> : null}
                        </div>
                    </AnimatedWrapper>
                )}
            </Tabs>

            <TransactionsModal />
        </div>
    )
}
