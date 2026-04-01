"use client"

import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/AnimatedWrapper"
import PagamentosAdmin from "./components/pagamentos"
import { ArrowDown, ChartArea, } from "lucide-react"
import { Button } from "@/components/ui/button"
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