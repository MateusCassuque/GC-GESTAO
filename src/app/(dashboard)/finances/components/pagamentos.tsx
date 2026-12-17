"use client"

import { useMemo } from "react"
import { ArrowDown, ArrowUp, Plus } from "lucide-react"
import { useFinance } from "@/store"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { TransationsTab } from "./transationsTab"
import { FinanceMetricCard } from "./FinanceMetricCard"

const pendingCountLabel = (count: number) =>
    `${count} ${count === 1 ? 'conta pendente' : 'contas pendentes'}`

export default function Pagamentos() {
    const { ledger } = useFinance()
    const { openModal } = useTransactionsModal()

    const { aReceber, aPagar, totalReceber, totalPagar } = useMemo(() => {
        const pendingIncome = ledger.filter((lg) => lg.status === 'PENDENTE' && lg.type === 'ENTRADA')
        const pendingExpense = ledger.filter((lg) => lg.status === 'PENDENTE' && lg.type === 'SAIDA')

        return {
            aReceber: pendingIncome,
            aPagar: pendingExpense,
            totalReceber: pendingIncome.reduce((acc, c) => acc + Math.abs(Number(c.amount) || 0), 0),
            totalPagar: pendingExpense.reduce((acc, c) => acc + Math.abs(Number(c.amount) || 0), 0),
        }
    }, [ledger])

    const handleOpenCreate = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        e.preventDefault()
        openModal('CREATE')
    }

    return (
        <div className="space-y-6">
            {/* Indicadores */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <FinanceMetricCard
                    label="Total a receber"
                    value={totalReceber}
                    icon={ArrowDown}
                    tone="emerald"
                    hint={pendingCountLabel(aReceber.length)}
                />
                <FinanceMetricCard
                    label="Total a pagar"
                    value={totalPagar}
                    icon={ArrowUp}
                    tone="rose"
                    hint={pendingCountLabel(aPagar.length)}
                    delay={0.05}
                />
            </div>

            {/* Contas pendentes */}
            <Tabs defaultValue="Receber" className="gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-2">
                        <div>
                            <h2 className="text-base font-semibold tracking-tight">Contas pendentes</h2>
                            <p className="text-xs text-muted-foreground">
                                Recebimentos e pagamentos ainda por confirmar
                            </p>
                        </div>

                        <TabsList className="h-auto min-h-10 w-full flex-wrap justify-start gap-1 rounded-xl bg-muted/60 p-1 sm:w-fit">
                            <TabsTrigger
                                value="Receber"
                                className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                            >
                                <ArrowDown className="size-4" />
                                Contas a Receber
                                <span className="ml-0.5 rounded-md bg-background/70 px-1.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                                    {aReceber.length}
                                </span>
                            </TabsTrigger>
                            <TabsTrigger
                                value="Pagar"
                                className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                            >
                                <ArrowUp className="size-4" />
                                Contas a Pagar
                                <span className="ml-0.5 rounded-md bg-background/70 px-1.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                                    {aPagar.length}
                                </span>
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <Button
                        variant="default"
                        size="sm"
                        className="h-9 w-fit rounded-xl"
                        onClick={handleOpenCreate}
                    >
                        Nova Operação
                        <Plus className="size-4" />
                    </Button>
                </div>

                <TabsContent value="Receber" className="focus-visible:outline-none">
                    <TransationsTab
                        ledger={aReceber}
                        title="Contas a receber"
                        emptyDescription="Não existem recebimentos pendentes neste momento."
                    />
                </TabsContent>

                <TabsContent value="Pagar" className="focus-visible:outline-none">
                    <TransationsTab
                        ledger={aPagar}
                        title="Contas a pagar"
                        emptyDescription="Não existem pagamentos pendentes neste momento."
                    />
                </TabsContent>
            </Tabs>
        </div>
    )
}
