'use client'

import { useMemo } from 'react'
import { CheckCircle2, ShoppingBag, Wallet, X } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { IUser } from '@/types'
import { PartnerOrdersSection } from './partner-orders-section'
import { PartnerStat } from './partner-stats'

interface PartnerSalesViewProps {
    user: IUser
    /** Quando true, oculta os cartões de KPI (ex.: secção secundária). */
    compact?: boolean
}

/** Conteúdo de vendas para funções comerciais (STORE_SALES, gerente, etc.). */
export function PartnerSalesView({ user, compact = false }: PartnerSalesViewProps) {
    const orders = useMemo(() => user.orders ?? [], [user.orders])

    const metrics = useMemo(() => {
        const cancelled = orders.filter(
            (order) => order.status === 'CANCELADA'
        ).length
        const delivered = orders.filter(
            (order) => order.status === 'ENTREGUE'
        )
        const billable = orders.filter(
            (order) => order.status !== 'CANCELADA'
        )
        const inProgress = billable.filter(
            (order) => order.status !== 'ENTREGUE'
        ).length
        const revenue = billable.reduce(
            (acc, order) => acc + (order.total || 0),
            0
        )
        const deliveredRevenue = delivered.reduce(
            (acc, order) => acc + (order.total || 0),
            0
        )
        const averageTicket = billable.length ? revenue / billable.length : 0

        return {
            total: orders.length,
            cancelled,
            delivered: delivered.length,
            inProgress,
            revenue,
            deliveredRevenue,
            averageTicket,
            successRate: orders.length
                ? (delivered.length / orders.length) * 100
                : 0,
        }
    }, [orders])

    return (
        <div className="space-y-6">
            {!compact ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <PartnerStat
                        label="Vendas registadas"
                        value={metrics.total}
                        icon={ShoppingBag}
                        accent="sky"
                        hint={`${metrics.delivered} entregue${metrics.delivered === 1 ? '' : 's'} · ${metrics.inProgress} em curso`}
                    />
                    <PartnerStat
                        label="Valor vendido"
                        value={metrics.revenue}
                        icon={Wallet}
                        accent="emerald"
                        format={(value) => formatCurrency(value)}
                        hint={`Ticket médio ${formatCurrency(metrics.averageTicket)}`}
                        delay={0.05}
                    />
                    <PartnerStat
                        label="Facturação entregue"
                        value={metrics.deliveredRevenue}
                        icon={CheckCircle2}
                        accent="violet"
                        format={(value) => formatCurrency(value)}
                        progress={metrics.successRate}
                        progressLabel={`${metrics.successRate.toLocaleString('pt-PT', {
                            maximumFractionDigits: 0,
                        })}% das vendas concluídas`}
                        delay={0.1}
                    />
                    <PartnerStat
                        label="Canceladas"
                        value={metrics.cancelled}
                        icon={X}
                        accent="rose"
                        hint={`De ${metrics.total} venda${metrics.total === 1 ? '' : 's'}`}
                        delay={0.15}
                    />
                </div>
            ) : null}

            <PartnerOrdersSection
                orders={orders}
                title={compact ? 'Vendas registadas' : 'Vendas e encomendas'}
                description={`Encomendas registadas por ${user.name}`}
                emptyTitle="Sem vendas registadas"
                emptyDescription="As encomendas registadas por este membro aparecem aqui."
                searchPlaceholder="Pesquisar por cliente, produto ou ID..."
                icon={ShoppingBag}
            />
        </div>
    )
}
