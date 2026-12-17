'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, CreditCard, Loader2, RefreshCw } from 'lucide-react'
import { usePlanModal } from '@/store/plan'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { ModalFooterPlan } from '../ModalFooter'
import { cn, formatCurrency, formatDateNotTime } from '@/lib/utils'
import type { Plan } from '@prisma/client'

function getPlanFeatures(plan: Plan): string[] {
    return Array.isArray(plan.features) ? (plan.features as string[]) : []
}

export function PlanStep() {
    const { createPlanData, setPlanData, setStep, closeModal } = usePlanModal()
    const { plans, getPlans, plansLoading, currentStore, currentStoreSlug } = useStore()

    const store = currentStore || currentStoreSlug
    const storeId = store?.id || ''
    const subscription = store?.subscriptions
    const currentPlanId = subscription?.planId || subscription?.plan?.id
    const currentPlanName = subscription?.plan?.name

    useEffect(() => {
        getPlans()
    }, [getPlans])

    const handleSelect = (plan: Plan) => {
        if (!storeId) return toast.error('Loja não identificada')
        setPlanData({ storeId, planId: plan.id })
    }

    const selectedPlanId = createPlanData?.planId

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-5"
        >
            <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-lg font-medium">
                    <CreditCard className="h-5 w-5" />
                    <h3>{currentPlanName ? 'Escolha o novo plano' : 'Escolha o plano'}</h3>
                </div>
                {currentPlanName ? (
                    <p className="text-sm text-muted-foreground">
                        Plano actual: <span className="font-medium text-foreground">{currentPlanName}</span>
                        {subscription?.currentPeriodEnd ? (
                            <> · válido até {formatDateNotTime(subscription.currentPeriodEnd)}</>
                        ) : null}
                    </p>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        Selecciona o plano que melhor se adapta ao momento da tua loja.
                    </p>
                )}
            </div>

            {plansLoading && plans.length === 0 ? (
                <div className="flex items-center justify-center gap-2 rounded-2xl border bg-muted/30 py-12 text-sm text-muted-foreground">
                    <Loader2 className="size-4 animate-spin" />
                    A carregar planos...
                </div>
            ) : plans.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border bg-muted/30 py-12 text-center">
                    <p className="text-sm text-muted-foreground">Não foi possível carregar os planos.</p>
                    <button
                        type="button"
                        onClick={() => getPlans()}
                        disabled={plansLoading}
                        className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted disabled:opacity-60"
                    >
                        <RefreshCw className={plansLoading ? 'size-3.5 animate-spin' : 'size-3.5'} />
                        Tentar novamente
                    </button>
                </div>
            ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                    {plans.map((plan) => {
                        const selected = selectedPlanId === plan.id
                        const isCurrent = Boolean(currentPlanId && currentPlanId === plan.id)
                        const features = getPlanFeatures(plan)
                        const visibleFeatures = features.slice(0, 5)

                        return (
                            <button
                                key={plan.id}
                                type="button"
                                onClick={() => handleSelect(plan)}
                                aria-pressed={selected}
                                className={cn(
                                    'relative flex h-full flex-col gap-3 rounded-2xl border bg-card p-4 text-left transition-all duration-200',
                                    selected
                                        ? 'border-primary bg-primary/[0.04] shadow-[var(--shadow-card)] ring-2 ring-primary/15'
                                        : 'hover:border-border hover:shadow-sm'
                                )}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            <h4 className="text-sm font-semibold">{plan.name}</h4>
                                            {isCurrent ? (
                                                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                                    Plano actual
                                                </span>
                                            ) : null}
                                            {plan.highlight && !isCurrent ? (
                                                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                                                    Mais popular
                                                </span>
                                            ) : null}
                                        </div>
                                        {plan.desc ? (
                                            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                                {plan.desc}
                                            </p>
                                        ) : null}
                                    </div>

                                    <span
                                        className={cn(
                                            'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                                            selected
                                                ? 'border-primary bg-primary text-primary-foreground'
                                                : 'border-muted-foreground/30'
                                        )}
                                    >
                                        {selected ? <Check className="size-3" /> : null}
                                    </span>
                                </div>

                                <div className="flex items-baseline gap-1">
                                    <span className="text-xl font-semibold tracking-tight">
                                        {plan.price === 0 ? 'Grátis' : formatCurrency(plan.price)}
                                    </span>
                                    {plan.price !== 0 ? (
                                        <span className="text-xs text-muted-foreground">/mês</span>
                                    ) : null}
                                </div>

                                {visibleFeatures.length ? (
                                    <ul className="space-y-1.5">
                                        {visibleFeatures.map((feature, index) => (
                                            <li key={index} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                                                <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                        {features.length > visibleFeatures.length ? (
                                            <li className="pl-5 text-[11px] text-muted-foreground">
                                                +{features.length - visibleFeatures.length} benefícios
                                            </li>
                                        ) : null}
                                    </ul>
                                ) : null}
                            </button>
                        )
                    })}
                </div>
            )}

            <ModalFooterPlan
                loading={false}
                onCancel={closeModal}
                onPrev={() => { }}
                notSave
                onNext={() => {
                    if (!storeId) return toast.error('Loja não identificada')
                    if (!createPlanData?.planId) return toast.warning('Selecione um plano antes de seguir')
                    setStep(2)
                }}
                textButton="Próximo"
            />
        </motion.div>
    )
}
