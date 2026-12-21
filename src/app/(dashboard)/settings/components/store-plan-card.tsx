'use client'

import { CalendarClock, Check, CreditCard, Package, RefreshCw, Users } from 'lucide-react'
import type { SubscriptionStatus } from '@prisma/client'
import { SectionCard } from '@/components/layout/SectionCard'
import { Button } from '@/components/ui/button'
import { cn, formatCurrency, formatDateNotTime } from '@/lib/utils'
import { useStore } from '@/store'
import { usePlanModal } from '@/store/plan'

const STATUS_META: Record<SubscriptionStatus, { label: string; className: string }> = {
    ACTIVE: {
        label: 'Activo',
        className: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
    },
    PAST_DUE: {
        label: 'Pagamento pendente',
        className: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400',
    },
    CANCELED: {
        label: 'Cancelado',
        className: 'bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400',
    },
}

export function StorePlanCard() {
    const { currentStore, currentStoreSlug } = useStore()
    const { openCreateModal, openUpdateModal } = usePlanModal()

    const store = currentStore || currentStoreSlug
    const subscription = store?.subscriptions
    const plan = subscription?.plan
    const statusMeta = subscription ? STATUS_META[subscription.status] : null
    const features = Array.isArray(plan?.features) ? (plan?.features as string[]) : []

    const openPlanModal = () => {
        if (subscription) openUpdateModal()
        else openCreateModal()
    }

    return (
        <SectionCard
            title="Plano de assinatura"
            description="Veja o plano actual da loja e actualize quando precisar"
            icon={CreditCard}
            actions={
                store ? (
                    <Button size="sm" variant={plan ? 'outline' : 'default'} onClick={openPlanModal}>
                        <RefreshCw className="mr-1.5 size-3.5" />
                        {plan ? 'Actualizar plano' : 'Escolher plano'}
                    </Button>
                ) : undefined
            }
        >
            {!store ? (
                <p className="text-sm text-muted-foreground">
                    Nenhuma loja associada à tua conta.
                </p>
            ) : !plan || !subscription ? (
                <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                        <p className="text-sm font-medium">Sem plano de assinatura activo</p>
                        <p className="text-xs text-muted-foreground">
                            Escolhe um plano para activar todos os recursos da loja.
                        </p>
                    </div>
                    <Button size="sm" onClick={openPlanModal}>
                        <CreditCard className="mr-1.5 size-3.5" />
                        Escolher plano
                    </Button>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
                    <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/[0.07] via-card to-card p-4">
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-primary/10 blur-2xl"
                        />
                        <div className="relative space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                    Plano actual
                                </span>
                                {statusMeta ? (
                                    <span
                                        className={cn(
                                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset',
                                            statusMeta.className
                                        )}
                                    >
                                        <span className="size-1.5 rounded-full bg-current" />
                                        {statusMeta.label}
                                    </span>
                                ) : null}
                            </div>

                            <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                                <h4 className="min-w-0 break-words text-xl font-semibold tracking-tight">{plan.name}</h4>
                                <p className="text-right text-lg font-semibold leading-none">
                                    {plan.price === 0 ? 'Grátis' : formatCurrency(plan.price)}
                                    {plan.price !== 0 ? (
                                        <span className="ml-1 text-xs font-normal text-muted-foreground">/mês</span>
                                    ) : null}
                                </p>
                            </div>

                            {plan.desc ? (
                                <p className="text-xs text-muted-foreground">{plan.desc}</p>
                            ) : null}

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-xs text-muted-foreground">
                                <span className="inline-flex items-center gap-1.5">
                                    <CalendarClock className="size-3.5" />
                                    {subscription.status === 'CANCELED' ? 'Terminou em' : 'Válido até'}{' '}
                                    <span className="font-medium text-foreground">
                                        {formatDateNotTime(subscription.currentPeriodEnd)}
                                    </span>
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Package className="size-3.5" />
                                    {plan.maxProducts} produtos
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Users className="size-3.5" />
                                    {plan.maxUsers} utilizadores
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Incluído no plano
                        </p>
                        {features.length ? (
                            <ul className="grid gap-2 sm:grid-cols-2">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-2 text-xs">
                                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Check className="size-2.5" />
                                        </span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-xs text-muted-foreground">
                                Este plano não tem benefícios detalhados.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </SectionCard>
    )
}
