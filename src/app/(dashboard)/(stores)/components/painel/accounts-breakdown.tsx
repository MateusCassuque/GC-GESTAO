'use client'

import { motion } from 'framer-motion'
import { Banknote, Landmark, Wallet } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

export interface AccountItem {
    id: string
    name?: string | null
    bankName?: string | null
    balance: number
}

interface AccountsBreakdownProps {
    contas?: AccountItem[]
    total?: number
    caixa?: number
    className?: string
}

const BAR_COLORS = [
    'bg-sky-500',
    'bg-emerald-500',
    'bg-violet-500',
    'bg-amber-500',
    'bg-rose-500',
]

export function AccountsBreakdown({
    contas = [],
    total = 0,
    caixa = 0,
    className,
}: AccountsBreakdownProps) {
    const accounts = (contas ?? []).filter(Boolean)
    const maxBalance = Math.max(...accounts.map((account) => Math.abs(account.balance || 0)), 1)
    const hasAny = accounts.length > 0 || total > 0 || caixa > 0

    return (
        <SectionCard
            title="Contas & caixa"
            description="Saldo consolidado da loja"
            icon={Landmark}
            className={className}
            bodyClassName="space-y-4"
        >
            {hasAny ? (
                <>
                    <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                                Saldo total
                            </p>
                            <p className="mt-1 truncate text-2xl font-semibold tracking-tight tabular-nums">
                                {formatCurrency(total)}
                            </p>
                        </div>

                        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-400">
                            <Banknote className="size-3.5" />
                            Caixa {formatCurrency(caixa)}
                        </span>
                    </div>

                    {accounts.length ? (
                        <div className="space-y-3">
                            {accounts.map((account, index) => {
                                const percent = Math.min(
                                    100,
                                    (Math.abs(account.balance || 0) / maxBalance) * 100
                                )

                                return (
                                    <div key={account.id}>
                                        <div className="flex items-center justify-between gap-3 text-sm">
                                            <span className="flex min-w-0 items-center gap-2">
                                                <span
                                                    className={cn(
                                                        'size-1.5 shrink-0 rounded-full',
                                                        BAR_COLORS[index % BAR_COLORS.length]
                                                    )}
                                                />
                                                <span className="truncate">
                                                    {account.bankName || account.name || 'Conta'}
                                                </span>
                                            </span>
                                            <span className="shrink-0 font-semibold tabular-nums">
                                                {formatCurrency(account.balance || 0)}
                                            </span>
                                        </div>

                                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                                            <motion.div
                                                className={cn(
                                                    'h-full rounded-full',
                                                    BAR_COLORS[index % BAR_COLORS.length]
                                                )}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${percent}%` }}
                                                transition={{
                                                    duration: 0.8,
                                                    delay: index * 0.06,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed px-4 py-6 text-center">
                            <Wallet className="mx-auto size-6 text-muted-foreground/50" />
                            <p className="mt-2 text-xs text-muted-foreground">
                                Sem contas bancárias registadas. O valor em caixa continua disponível.
                            </p>
                        </div>
                    )}
                </>
            ) : (
                <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <Landmark className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Sem contas registadas
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Registe uma conta em Finanças para acompanhar o saldo aqui.
                    </p>
                </div>
            )}
        </SectionCard>
    )
}
