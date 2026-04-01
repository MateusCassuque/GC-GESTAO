'use client'

import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { useStore } from '@/store'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { usePlanModal } from '@/store/plan'
import { BADFAMILY } from 'dns'
import { CreditCard, User } from 'lucide-react'

export function PlanInfo() {
    const { createPlanData } = usePlanModal()
    const { plans } = useStore()

    const plan = plans.find(e => e.id === createPlanData?.planId)

    return (
        <div className="border rounded-lg p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Plano
            </h4>
            <div className="space-y-1 text-sm flex flex-col flex-wrap">
                <p><span className="text-muted-foreground">Plano: &nbsp; </span><Badge variant={'outline'}>{plan?.name.toUpperCase()}</Badge> </p>
                <p><span className="text-muted-foreground">Produtos:</span> {plan?.maxProducts}</p>
                <p><span className="text-muted-foreground">Usuários:</span> {plan?.maxUsers}</p>
                <p><span className="text-muted-foreground">Preço:</span> <Badge>{formatCurrency(plan?.price || 0)}</Badge> </p>
            </div>

        </div>
    )
}