"use client"

import { WalletCards, Wallet, Wallet2, ArrowLeftRight, ArrowDown, ArrowUp, GitPullRequestClosed, ChartArea, Plus } from "lucide-react"
import { useFinance, useStore } from "@/store"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TransationsTab } from "./transationsTab"
import { useMemo, useState } from "react"
import { IFinanceAccount } from "@/types"
import { DespesasTab } from "./expensesTab"


export default function Contas() {
    const { contas, KPI, ledger, despesas: despesasCaixa } = useFinance()
    const { currentStore } = useStore()
    const { openModal } = useTransactionsModal()
    const [selectedMode, setMode] = useState('caixa')

    const [selectedConta, setConta] = useState<IFinanceAccount>()

    const entradas = useMemo(() => {
        if (selectedMode === 'caixa') {
            return ledger.filter(e => e.status === 'REALIZADA' && e.type === 'ENTRADA' && e.fromAccountId === null && e.toAccountId === null)
        } else {
            return selectedConta?.transactionsTo
        }
    }, [selectedMode, selectedConta])

    const saidas = useMemo(() => {
        if (selectedMode === 'caixa') {
            return ledger.filter(e => e.status === 'REALIZADA' && e.type === 'SAIDA' && e.category != 'COMISSAO' && e.fromAccountId === null && e.toAccountId === null)
        } else {
            return selectedConta?.transactionsFrom
        }
    }, [selectedMode, selectedConta])

    const despesas = useMemo(() => {
        if (selectedMode === 'caixa') {
            return despesasCaixa
        } else {
            return selectedConta?.expenses
        }
    }, [selectedMode, selectedConta, despesasCaixa])


    return (
        <div className="">
            <div className="sm:flex items-center justify-between">
                <div className=""></div>

                <div className="flex flex-wrap items-center gap-4 mb-10 not-sm:border-t not-sm:p-2">
                    <Button
                        variant={'secondary'}
                        size={'sm'}
                        onClick={e => {
                            e.stopPropagation()
                            e.preventDefault()
                            openModal('CREATE')
                        }}>
                        Nova Operação
                        <Plus />
                    </Button>

                    <Button
                        variant={'outline'}
                        size={'sm'}
                        onClick={e => {
                            e.stopPropagation()
                            e.preventDefault()
                            openModal('TRANSFER')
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
                        mode={selectedMode === fc.bankName ? 'info' : undefined}
                        up
                        onclick={() => { setConta(fc); setMode(fc.bankName || '') }}
                    />
                ))}

                <StatCard
                    icon={WalletCards}
                    title="Caixa / Cash"
                    description={<p className="text-muted-foreground"> {currentStore?.name} </p>}
                    value={formatCurrency(KPI?.caixa || 0)}
                    delay={0.2}
                    key={'caixa'}
                    mode={selectedMode === 'caixa' ? 'info' : undefined}
                    up
                    onclick={() => { setMode('caixa') }}

                />
            </div>

            <Tabs defaultValue="Entradas" className="my-10">
                <div className="sm:flex items-center justify-between">
                    <TabsList className="flex justify-end dark:bg-primary my-5 w-full">
                        <TabsTrigger value="Entradas">Entradas<ArrowDown /> </TabsTrigger>
                        <TabsTrigger value="Saidas">Saidas <ArrowUp /> </TabsTrigger>
                        <TabsTrigger value="despesas">Despesas <GitPullRequestClosed /> </TabsTrigger>
                        <TabsTrigger value="CMV" className="not-sm:hidden">CMV <ChartArea /> </TabsTrigger>

                    </TabsList>

                </div>

                <TabsContent value="Entradas" className="mb-16"> <TransationsTab ledger={entradas || []} /> </TabsContent>
                <TabsContent value="Saidas" className="mb-16"> <TransationsTab ledger={saidas || []} /> </TabsContent>
                <TabsContent value="despesas" className="mb-16"> <DespesasTab despesas={despesas || []} /> </TabsContent>
                <TabsContent value="CMV" className="mb-16"> <TransationsTab ledger={KPI?.CMV || []} /> </TabsContent>
            </Tabs>
        </div>
    )
}