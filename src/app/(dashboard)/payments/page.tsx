"use client"

import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import PagamentosAdmin from "./components/pagamentos"
import { ArrowDown, ChartArea, CreditCard } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/layout/PageHeader"
import { useEffect, useState } from "react"
import { usePayments } from "@/store/plan"
import { useUserStore } from "@/store"
import PaymentRelatorio from "./components/relatorios"



export default function PaymentsPage() {
    const { currentUser } = useUserStore()
    const [page, setPage] = useState<'Pagamentos' | 'Relatórios' | 'Movimentos'>('Relatórios')
    const { fetchPayments, getKpi, isLoading } = usePayments()


    useEffect(() => {
        fetchPayments()
        getKpi()
    }, [currentUser])

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={CreditCard}
                title="Pagamentos"
                description="Acompanhe recebimentos, confirmações e pendências"
                actions={
                    <Tabs value={page} onValueChange={(v: any) => setPage(v)}>
                        <TabsList>
                            <TabsTrigger value="Relatórios">
                                Relatórios <ChartArea />
                            </TabsTrigger>
                            <TabsTrigger value="Pagamentos">
                                Pagamentos <ArrowDown />
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                }
            />

            {isLoading ? (
                <DashboardSkeleton />
            ) : (
                <AnimatedWrapper>
                    <div className="space-y-6">


                        {/* Relatórios */}
                        {page === 'Relatórios' ?
                            <PaymentRelatorio />
                            : null
                        }

                        {/* Pagamentos */}
                        {page === 'Pagamentos' ?
                            <PagamentosAdmin />
                            : null}

                    </div>
                </AnimatedWrapper>
            )}
        </div>
    )
}