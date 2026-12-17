'use client'

import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { useStore } from '@/store'
import { usePlanModal } from '@/store/plan'
import { ArrowRight, CreditCard } from 'lucide-react'

export function PlanInfo() {
    const { createPlanData, mode } = usePlanModal()
    const { plans, currentStore, currentStoreSlug } = useStore()

    const plan = plans.find(e => e.id === createPlanData?.planId)
    const currentSubscription = currentStore?.subscriptions || currentStoreSlug?.subscriptions
    const currentPlan = currentSubscription?.plan
    const isUpdate = mode === 'edit'
    const isSamePlan = Boolean(isUpdate && currentPlan?.id && currentPlan.id === plan?.id)
    const isChangePlan = Boolean(isUpdate && currentPlan?.id && plan?.id && currentPlan.id !== plan.id)

    return (
        <div className="rounded-2xl border bg-card p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                {isUpdate ? 'Actualização do plano' : 'Plano selecionado'}
            </h4>

            <div className="space-y-2 text-sm">
                {isChangePlan && currentPlan ? (
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-muted-foreground">Plano actual:</span>
                        <Badge variant="outline">{currentPlan.name}</Badge>
                        <ArrowRight className="size-3.5 text-muted-foreground" />
                        <Badge>{plan?.name}</Badge>
                    </div>
                ) : (
                    <p>
                        <span className="text-muted-foreground">Plano:&nbsp;</span>
                        <Badge variant="outline">{plan?.name || '—'}</Badge>
                    </p>
                )}

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                    <p>
                        Produtos: <span className="font-medium text-foreground">{plan?.maxProducts ?? '—'}</span>
                    </p>
                    <p>
                        Utilizadores: <span className="font-medium text-foreground">{plan?.maxUsers ?? '—'}</span>
                    </p>
                </div>

                <p>
                    <span className="text-muted-foreground">Preço:</span>{' '}
                    <Badge>{formatCurrency(plan?.price || 0)}</Badge>
                    <span className="ml-1 text-xs text-muted-foreground">/mês</span>
                </p>

                {isSamePlan ? (
                    <p className="rounded-xl bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                        Selecionaste o plano actual. Ao confirmar, será gerado um novo pagamento de renovação.
                    </p>
                ) : null}
            </div>
        </div>
    )
}
