"use client"

import { useFinance, } from "@/store"
import { Button } from "@/components/ui/button"
import { DespesasTab } from "./components/expensesTab"
import { TransationsTab } from "./components/transationsTab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTransactionsModal } from "./components/modalTransactions/useModal"
import { Plus, Wallet, GitPullRequestArrowIcon, GitPullRequestClosed, ChartArea, ArrowLeftRight } from "lucide-react"



export default function Movimentos() {
    const { ledger, despesas, KPI } = useFinance()
    const { openModal } = useTransactionsModal()


    return (
        <Tabs defaultValue="transactions">
            <div className="sm:flex items-center justify-between">

                <TabsList className="flex justify-end dark:bg-primary my-5">
                    <TabsTrigger value="transactions">Movimentos<GitPullRequestArrowIcon /> </TabsTrigger>
                    <TabsTrigger value="despesas">Despesas <GitPullRequestClosed /> </TabsTrigger>
                    <TabsTrigger value="CMV">CMV <ChartArea /> </TabsTrigger>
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
                        Nova Despesa
                        <Plus />
                    </Button>
                </div>
            </div>

            <TabsContent value="transactions" className="mb-16"> <TransationsTab ledger={ledger} /> </TabsContent>
            <TabsContent value="despesas" className="mb-16"> <DespesasTab despesas={despesas} /> </TabsContent>
            <TabsContent value="CMV" className="mb-16"> <TransationsTab ledger={KPI?.CMV || []} /> </TabsContent>
        </Tabs>
    )
}