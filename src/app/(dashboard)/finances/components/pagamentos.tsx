"use client"

import { ArrowDown, Plus, ArrowUp, DollarSign } from "lucide-react"
import { useFinance, useStock, useStore } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { TransationsTab } from "./transationsTab"




export default function Pagamentos() {
    const { ledger, } = useFinance()

    const aPagar = ledger.filter(lg => lg.status === 'PENDENTE' && lg.type === 'SAIDA')
    const aReceber = ledger.filter(lg => lg.status === 'PENDENTE' && lg.type === 'ENTRADA')
    const { openModal } = useTransactionsModal()


    return (
        <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 my-10">
                <StatCard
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
                />
            </div>

            <Tabs defaultValue="Receber">
                <div className="sm:flex flex-col items-end justify-center">

                    <TabsList className="flex justify-end  my-5 w-full">
                        <TabsTrigger value="Receber">{`Contas a Receber`.toUpperCase()} <ArrowUp /> </TabsTrigger>
                        <TabsTrigger value="Pagar">{`Contas a Pagar`.toUpperCase()}<ArrowDown /> </TabsTrigger>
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
                            Nova Operação
                            <Plus />
                        </Button>
                    </div>
                </div>

                <TabsContent value="Receber" className="mb-16">
                    <TransationsTab ledger={aReceber} />
                </TabsContent>

                <TabsContent value="Pagar" className="mb-16">
                    <TransationsTab ledger={aPagar} />
                </TabsContent>
            </Tabs>
        </>
    )
}