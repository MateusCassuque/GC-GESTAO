'use client'

import { useMemo } from 'react'
import { PackageCheck, Receipt, Wallet, X } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { IUser } from '@/types'
import { PartnerOrdersSection } from './partner-orders-section'
import { PartnerStat } from './partner-stats'

interface PartnerCustomerViewProps {
    user: IUser
}

/** Conteúdo da página de detalhe para utilizadores com função CUSTOMER. */
export function PartnerCustomerView({ user }: PartnerCustomerViewProps) {
    const orders = useMemo(
        () => user.customer?.orders ?? [],
        [user.customer?.orders]
    )

    const metrics = useMemo(() => {
        const cancelled = orders.filter(
            (order) => order.status === 'CANCELADA'
        ).length
        const delivered = orders.filter(
            (order) => order.status === 'ENTREGUE'
        ).length
        const billable = orders.filter(
            (order) => order.status !== 'CANCELADA'
        )
        const inProgress = billable.filter(
            (order) => order.status !== 'ENTREGUE'
        ).length
        const spent = billable.reduce(
            (acc, order) => acc + (order.total || 0),
            0
        )
        const averageTicket = billable.length ? spent / billable.length : 0

        return {
            total: orders.length,
            cancelled,
            delivered,
            inProgress,
            spent,
            averageTicket,
            deliveryRate: orders.length
                ? (delivered / orders.length) * 100
                : 0,
        }
    }, [orders])

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <PartnerStat
                    label="Encomendas"
                    value={metrics.total}
                    icon={Receipt}
                    accent="sky"
                    hint={`${metrics.inProgress} em curso`}
                />
                <PartnerStat
                    label="Total em compras"
                    value={metrics.spent}
                    icon={Wallet}
                    accent="emerald"
                    format={(value) => formatCurrency(value)}
                    hint={`Ticket médio ${formatCurrency(metrics.averageTicket)}`}
                    delay={0.05}
                />
                <PartnerStat
                    label="Entregues"
                    value={metrics.delivered}
                    icon={PackageCheck}
                    accent="violet"
                    progress={metrics.deliveryRate}
                    progressLabel={`${metrics.deliveryRate.toLocaleString('pt-PT', {
                        maximumFractionDigits: 0,
                    })}% das encomendas`}
                    delay={0.1}
                />
                <PartnerStat
                    label="Canceladas"
                    value={metrics.cancelled}
                    icon={X}
                    accent="rose"
                    hint={`De ${metrics.total} encomenda${metrics.total === 1 ? '' : 's'}`}
                    delay={0.15}
                />
            </div>

            <PartnerOrdersSection
                orders={orders}
                title="Histórico de encomendas"
                description={`Encomendas associadas a ${user.name}`}
                emptyTitle="Sem encomendas registadas"
                emptyDescription="Quando este cliente fizer uma compra, a encomenda aparece aqui."
                searchPlaceholder="Pesquisar por produto, endereço ou ID..."
                icon={Receipt}
            />
        </div>
    )
}
