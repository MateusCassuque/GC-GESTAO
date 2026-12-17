"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
    ArrowDown,
    ArrowLeftRight,
    ArrowUp,
    ChartArea,
    Check,
    GitPullRequestClosed,
    Plus,
    Wallet,
    Wallet2,
    WalletCards,
} from "lucide-react"
import { useFinance, useStore } from "@/store"
import { cn, formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TransationsTab } from "./transationsTab"
import { IFinanceAccount } from "@/types"
import { DespesasTab } from "./expensesTab"

interface AccountCardProps {
    title: string
    subtitle?: string
    meta?: string
    balance: number
    active: boolean
    delay?: number
    icon: typeof Wallet2
    onClick: () => void
    badgeLabel?: string
}

function AccountCard({
    title,
    subtitle,
    meta,
    balance,
    active,
    delay = 0,
    icon: Icon,
    onClick,
    badgeLabel,
}: AccountCardProps) {
    return (
        <motion.button
            type="button"
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={onClick}
            aria-pressed={active}
            className={cn(
                "surface group relative w-full overflow-hidden rounded-2xl p-5 text-left outline-none transition-[box-shadow,border-color] duration-300 focus-visible:ring-2 focus-visible:ring-ring",
                active ? "ring-2 ring-primary/70 shadow-md" : "hover:shadow-md"
            )}
        >
            <div
                aria-hidden
                className={cn(
                    "pointer-events-none absolute -right-10 -top-10 size-32 rounded-full blur-2xl transition-opacity duration-500",
                    active ? "bg-primary/20 opacity-100" : "bg-primary/20 opacity-0 group-hover:opacity-100"
                )}
            />

            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {title}
                    </p>
                    <div className="mt-1.5 min-h-[1.25rem] space-y-0.5">
                        {subtitle ? (
                            <p className="truncate text-sm font-medium">{subtitle}</p>
                        ) : null}
                        {meta ? (
                            <p className="truncate text-xs tabular-nums text-muted-foreground">{meta}</p>
                        ) : null}
                    </div>
                </div>

                <span
                    className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-105",
                        active
                            ? "bg-primary/15 text-primary ring-primary/20"
                            : "bg-primary/10 text-primary ring-primary/15"
                    )}
                >
                    <Icon className="size-[18px]" />
                </span>
            </div>

            <div className="relative mt-5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        Saldo
                    </p>
                    <p className="mt-1 truncate text-[1.4rem] font-semibold leading-none tracking-tight tabular-nums">
                        {formatCurrency(Number(balance) || 0)}
                    </p>
                </div>

                <AnimatePresence initial={false}>
                    {active ? (
                        <motion.span
                            key="active"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                        >
                            <Badge className="gap-1 bg-primary/10 text-primary ring-1 ring-primary/20 hover:bg-primary/10">
                                <Check className="size-3" />
                                {badgeLabel ?? "Selecionada"}
                            </Badge>
                        </motion.span>
                    ) : null}
                </AnimatePresence>
            </div>
        </motion.button>
    )
}

export default function Contas() {
    const { contas, KPI, ledger, despesas: despesasCaixa } = useFinance()
    const { currentStore } = useStore()
    const { openModal } = useTransactionsModal()
    const [selectedMode, setMode] = useState('caixa')
    const [selectedConta, setConta] = useState<IFinanceAccount>()

    const entradas = useMemo(() => {
        if (selectedMode === 'caixa') {
            return ledger.filter(
                (e) =>
                    e.status === 'REALIZADA' &&
                    e.type === 'ENTRADA' &&
                    e.fromAccountId === null &&
                    e.toAccountId === null
            )
        }

        return selectedConta?.transactionsTo
    }, [selectedMode, selectedConta, ledger])

    const saidas = useMemo(() => {
        if (selectedMode === 'caixa') {
            return ledger.filter(
                (e) =>
                    e.status === 'REALIZADA' &&
                    e.type === 'SAIDA' &&
                    e.category !== 'COMISSAO' &&
                    e.fromAccountId === null &&
                    e.toAccountId === null
            )
        }

        return selectedConta?.transactionsFrom
    }, [selectedMode, selectedConta, ledger])

    const despesas = useMemo(() => {
        if (selectedMode === 'caixa') {
            return despesasCaixa
        }

        return selectedConta?.expenses
    }, [selectedMode, selectedConta, despesasCaixa])

    const isAccountActive = (fc: IFinanceAccount) => {
        if (selectedMode === 'caixa') return false

        return selectedConta ? selectedConta.id === fc.id : selectedMode === fc.bankName
    }

    const handleOpen = (type: 'CREATE' | 'TRANSFER' | 'NEW_ACCOUNT') => (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
        e.stopPropagation()
        e.preventDefault()
        openModal(type)
    }

    const selectedAccountLabel = selectedConta?.bankName || selectedConta?.name

    return (
        <div className="space-y-6">
            {/* Acções */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-base font-semibold tracking-tight">Contas e caixa</h2>
                    <p className="text-xs text-muted-foreground">
                        Seleccione uma conta para ver os respectivos movimentos
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button variant="secondary" size="sm" className="h-9 rounded-xl" onClick={handleOpen('CREATE')}>
                        Nova Operação
                        <Plus className="size-4" />
                    </Button>

                    <Button variant="outline" size="sm" className="h-9 rounded-xl" onClick={handleOpen('TRANSFER')}>
                        Transferir
                        <ArrowLeftRight className="size-4" />
                    </Button>

                    <Button variant="default" size="sm" className="h-9 rounded-xl" onClick={handleOpen('NEW_ACCOUNT')}>
                        Nova Conta
                        <Wallet className="size-4" />
                    </Button>
                </div>
            </div>

            {/* Contas */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <AnimatePresence initial={false} mode="popLayout">
                    {contas.map((fc, index) => (
                        <AccountCard
                            key={fc.id}
                            title={fc.bankName || 'Conta'}
                            subtitle={fc.name}
                            meta={fc.accountNo || undefined}
                            balance={fc.balance}
                            active={isAccountActive(fc)}
                            delay={0.05 + index * 0.04}
                            icon={Wallet2}
                            onClick={() => {
                                setConta(fc)
                                setMode(fc.bankName || '')
                            }}
                        />
                    ))}
                </AnimatePresence>

                <AccountCard
                    title="Caixa / Cash"
                    subtitle={currentStore?.name || "Caixa da loja"}
                    balance={KPI?.caixa || 0}
                    active={selectedMode === 'caixa'}
                    delay={0.1}
                    icon={WalletCards}
                    onClick={() => setMode('caixa')}
                />
            </div>

            {/* Movimentos da conta seleccionada */}
            <Tabs defaultValue="Entradas" className="gap-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <TabsList className="h-auto min-h-10 w-full flex-wrap justify-start gap-1 rounded-xl bg-muted/60 p-1 sm:w-fit sm:flex-nowrap">
                        <TabsTrigger
                            value="Entradas"
                            className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        >
                            <ArrowDown className="size-4" />
                            Entradas
                            <span className="ml-0.5 rounded-md bg-background/70 px-1.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                                {(entradas || []).length}
                            </span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="Saidas"
                            className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        >
                            <ArrowUp className="size-4" />
                            Saídas
                            <span className="ml-0.5 rounded-md bg-background/70 px-1.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                                {(saidas || []).length}
                            </span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="despesas"
                            className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        >
                            <GitPullRequestClosed className="size-4" />
                            Despesas
                            <span className="ml-0.5 rounded-md bg-background/70 px-1.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                                {(despesas || []).length}
                            </span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="CMV"
                            className="h-8 flex-none rounded-lg px-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        >
                            <ChartArea className="size-4" />
                            CMV
                            <span className="ml-0.5 rounded-md bg-background/70 px-1.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                                {(KPI?.CMV || []).length}
                            </span>
                        </TabsTrigger>
                    </TabsList>

                    <p className="text-xs text-muted-foreground">
                        {selectedMode === 'caixa'
                            ? 'A mostrar movimentos do caixa'
                            : `A mostrar movimentos de ${selectedAccountLabel || 'conta seleccionada'}`}
                    </p>
                </div>

                <TabsContent value="Entradas" className="focus-visible:outline-none">
                    <TransationsTab ledger={entradas || []} title="Entradas" />
                </TabsContent>
                <TabsContent value="Saidas" className="focus-visible:outline-none">
                    <TransationsTab
                        ledger={saidas || []}
                        title="Saídas"
                        emptyDescription="As saídas registadas nesta conta aparecem aqui."
                    />
                </TabsContent>
                <TabsContent value="despesas" className="focus-visible:outline-none">
                    <DespesasTab despesas={despesas || []} />
                </TabsContent>
                <TabsContent value="CMV" className="focus-visible:outline-none">
                    <TransationsTab
                        ledger={KPI?.CMV || []}
                        title="CMV"
                        emptyDescription="Os custos de mercadoria vendida aparecem aqui."
                    />
                </TabsContent>
            </Tabs>
        </div>
    )
}
