"use client"

import { ArrowDown, Plus, ArrowUp, DollarSign } from "lucide-react"
import { useFinance, useStock, useStore } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { PaymentsTab } from "./paymentsTab"
import { usePayments } from "@/store/plan"
import { LogoLoading } from "@/components/layout"




export default function PagamentosAdmin() {
    const { payments, isLoading } = usePayments()


    if (isLoading) return <LogoLoading />

    if (!payments) return

    return (
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 my-10">
                {/* <StatCard
                    icon={DollarSign}
                    title="Total a Receber"
                    delay={0.1}
                    value={formatCurrency(aReceber.reduce((acc, c) =>
                        acc + c.amount, 0))}
                    mode="success"
                    up
                />

                <StatCard
                    icon={DollarSign}
                    title="Total a Pagar"
                    delay={0.1}
                    value={formatCurrency(aPagar.reduce((acc, c) =>
                        acc + c.amount, 0) * -1)}

                    mode="error"
                    down
                /> */}
            </div>


            <PaymentsTab ledger={payments || []} />
        </>
    )
}