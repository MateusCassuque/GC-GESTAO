'use client'

import { useEffect, useMemo, useState } from 'react'
import {
    Boxes,
    Clock,
    PackageCheck,
    Receipt,
    Truck,
    Wallet,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { Button } from '@/components/ui/button'
import { DeliveryStockCard } from '../../../deliveryStock/components/DeliveryCard'
import { useStock, useUserStore } from '@/store'
import { useDeliveryStock } from '@/store/stock/useDeliveryStockModal'
import { formatCurrency } from '@/lib/utils'
import type { IUser } from '@/types'
import { PartnerOrdersSection } from './partner-orders-section'
import { PartnerStat } from './partner-stats'

interface PartnerDeliveryViewProps {
    user: IUser
}

/** Conteúdo da página de detalhe para utilizadores com função DELIVERY. */
export function PartnerDeliveryView({ user }: PartnerDeliveryViewProps) {
    const deliveryManId = user.deliveryMan?.id
    const assignDeliveryManId = deliveryManId || user.deliveryManId
    const {
        getDeliveryManStock,
        getDeliveryManKPI,
        stockDeliveryMan,
        deliveryStockkpi,
    } = useStock()
    const { OpenModal } = useDeliveryStock()
    const { currentUser } = useUserStore()
    const [stockLoading, setStockLoading] = useState(Boolean(deliveryManId))

    // Apenas gestão (ADMIN/STORE_OWNER) pode atribuir stock a entregadores.
    // O próprio entregador nunca vê este botão, evitando auto-atribuições.
    const canAssignStock =
        currentUser?.role === 'ADMIN' || currentUser?.role === 'STORE_OWNER'

    useEffect(() => {
        if (!deliveryManId) {
            setStockLoading(false)
            return
        }

        let active = true
        setStockLoading(true)
        useStock.setState({ stockDeliveryMan: [], deliveryStockkpi: undefined })

        Promise.all([
            getDeliveryManKPI(deliveryManId),
            getDeliveryManStock(deliveryManId),
        ])
            .catch(() => undefined)
            .finally(() => {
                if (active) setStockLoading(false)
            })

        return () => {
            active = false
        }
    }, [deliveryManId, getDeliveryManKPI, getDeliveryManStock])

    const deliveries = useMemo(
        () => user.deliveryMan?.deliveries ?? [],
        [user.deliveryMan?.deliveries]
    )

    const metrics = useMemo(() => {
        const delivered = deliveries.filter(
            (delivery) => delivery.status === 'ENTREGUE'
        )
        const pending = deliveries.filter(
            (delivery) =>
                delivery.status === 'ATRIBUIDA' ||
                delivery.status === 'EM_ENTREGA'
        )
        const cancelled = deliveries.filter(
            (delivery) => delivery.status === 'CANCELADA'
        )

        return {
            total: deliveries.length,
            delivered: delivered.length,
            pending: pending.length,
            cancelled: cancelled.length,
            rate: deliveries.length
                ? (delivered.length / deliveries.length) * 100
                : 0,
        }
    }, [deliveries])

    const orders = useMemo(() => {
        return deliveries
            .flatMap((delivery) => delivery.orders ?? [])
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
            )
    }, [deliveries])

    const stockMetrics = useMemo(
        () => ({
            unitsRemaining: stockDeliveryMan.reduce(
                (acc, item) => acc + (item.quantityRemaining ?? 0),
                0
            ),
            unitsReturned: stockDeliveryMan.reduce(
                (acc, item) => acc + (item.quantityReturned ?? 0),
                0
            ),
            unitsSold: stockDeliveryMan.reduce(
                (acc, item) => acc + (item.quantitySold ?? 0),
                0
            ),
        }),
        [stockDeliveryMan]
    )

    const kpi = deliveryStockkpi

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <PartnerStat
                    label="Entregas"
                    value={metrics.total}
                    icon={Truck}
                    accent="sky"
                    hint="Total de entregas atribuídas"
                />
                <PartnerStat
                    label="Entregues"
                    value={metrics.delivered}
                    icon={PackageCheck}
                    accent="emerald"
                    progress={metrics.rate}
                    progressLabel={`${metrics.rate.toLocaleString('pt-PT', {
                        maximumFractionDigits: 0,
                    })}% concluídas`}
                    delay={0.05}
                />
                <PartnerStat
                    label="Em curso"
                    value={metrics.pending}
                    icon={Clock}
                    accent="amber"
                    hint={`${metrics.cancelled} cancelada${metrics.cancelled === 1 ? '' : 's'}`}
                    delay={0.1}
                />
                <PartnerStat
                    label="Unidades em stock"
                    value={kpi?.totalUnidades ?? 0}
                    icon={Boxes}
                    accent="violet"
                    hint="Stock em consignação"
                    delay={0.15}
                />
                <PartnerStat
                    label="Total vendido"
                    value={kpi?.deliverySalles ?? 0}
                    icon={Receipt}
                    accent="emerald"
                    hint={formatCurrency(kpi?.deliverySallesValue ?? 0)}
                    delay={0.2}
                />
                <PartnerStat
                    label="Facturação total"
                    value={kpi?.totalFacturado ?? 0}
                    icon={Wallet}
                    accent="sky"
                    format={(value) => formatCurrency(value)}
                    hint="Entregas facturadas"
                    delay={0.25}
                />
                <PartnerStat
                    label="Total a receber"
                    value={kpi?.totalPendente ?? 0}
                    icon={Wallet}
                    accent="amber"
                    format={(value) => formatCurrency(value)}
                    hint="Valores pendentes"
                    delay={0.3}
                />
                <PartnerStat
                    label="Valor consignado"
                    value={kpi?.totalConsigned ?? 0}
                    icon={Boxes}
                    accent="rose"
                    format={(value) => formatCurrency(value)}
                    hint={`${kpi?.totalDevolvido ?? 0} unidade${(kpi?.totalDevolvido ?? 0) === 1 ? '' : 's'} devolvida${(kpi?.totalDevolvido ?? 0) === 1 ? '' : 's'}`}
                    delay={0.35}
                />
            </div>

            <SectionCard
                title="Stock em consignação"
                description={`Produtos atribuídos a ${user.name}`}
                icon={Boxes}
                actions={
                    canAssignStock ? (
                        <Button
                            type="button"
                            size="sm"
                            disabled={!assignDeliveryManId}
                            onClick={(event) => {
                                event.stopPropagation()
                                event.preventDefault()
                                if (assignDeliveryManId) {
                                    OpenModal('ASSIGN', undefined, assignDeliveryManId)
                                }
                            }}
                        >
                            Atribuir stock
                        </Button>
                    ) : undefined
                }
                bodyClassName="space-y-4"
            >
                <div className="grid gap-2 sm:grid-cols-3">
                    <div className="rounded-xl bg-muted/40 px-3 py-2.5 ring-1 ring-inset ring-border/60">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Produtos
                        </p>
                        <p className="mt-0.5 text-sm font-semibold tabular-nums">
                            {stockDeliveryMan.length}
                        </p>
                    </div>
                    <div className="rounded-xl bg-muted/40 px-3 py-2.5 ring-1 ring-inset ring-border/60">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Unidades restantes
                        </p>
                        <p className="mt-0.5 text-sm font-semibold tabular-nums">
                            {stockMetrics.unitsRemaining}
                        </p>
                    </div>
                    <div className="rounded-xl bg-muted/40 px-3 py-2.5 ring-1 ring-inset ring-border/60">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Vendidas · Devolvidas
                        </p>
                        <p className="mt-0.5 text-sm font-semibold tabular-nums">
                            {stockMetrics.unitsSold} ·{' '}
                            {stockMetrics.unitsReturned}
                        </p>
                    </div>
                </div>

                {!deliveryManId ? (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-12 text-center">
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                            <Boxes className="size-5" />
                        </span>
                        <p className="text-sm font-medium">
                            Perfil de entregador não configurado
                        </p>
                        <p className="max-w-sm text-xs text-muted-foreground">
                            Este utilizador tem a função de entregador mas ainda
                            não possui um perfil de entregas associado.
                        </p>
                    </div>
                ) : stockLoading ? (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="h-48 animate-pulse rounded-2xl bg-muted/50"
                            />
                        ))}
                    </div>
                ) : stockDeliveryMan.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {stockDeliveryMan.map((stock) => (
                            <DeliveryStockCard
                                key={stock.id}
                                deliveryManId={user.id}
                                qtDevolvido={stock.quantityReturned}
                                qtInicial={stock.quantityAssigned}
                                qtVendido={stock.quantitySold}
                                restante={stock.quantityRemaining}
                                titulo={stock.product?.name}
                                totalPendente={stock.totalPendente}
                                items={stock.totalQtPendente}
                                deliveryStock={stock}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-12 text-center">
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                            <Boxes className="size-5" />
                        </span>
                        <p className="text-sm font-medium">
                            Sem stock atribuído
                        </p>
                        <p className="max-w-sm text-xs text-muted-foreground">
                            Atribua produtos para que este entregador possa
                            registar vendas e entregas.
                        </p>
                        {canAssignStock && assignDeliveryManId ? (
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                className="mt-1"
                                onClick={() =>
                                    OpenModal(
                                        'ASSIGN',
                                        undefined,
                                        assignDeliveryManId
                                    )
                                }
                            >
                                Atribuir stock
                            </Button>
                        ) : null}
                    </div>
                )}
            </SectionCard>

            <PartnerOrdersSection
                orders={orders}
                title="Entregas e encomendas"
                description={`Encomendas associadas às entregas de ${user.name}`}
                emptyTitle="Sem encomendas associadas"
                emptyDescription="Quando este entregador tiver encomendas atribuídas, elas aparecem aqui."
                searchPlaceholder="Pesquisar por cliente, produto ou ID..."
                icon={Truck}
            />
        </div>
    )
}
