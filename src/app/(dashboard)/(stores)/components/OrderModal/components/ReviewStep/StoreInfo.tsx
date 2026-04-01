'use client'

import { usePlanModal } from '@/store/plan'
import { useStore } from '@/store'
import { CreditCard } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface DeliveryInfoProps {
    // form: any
}

export const StoreInfo: React.FC<DeliveryInfoProps> = () => {
    const { currentStore, currentStoreSlug } = useStore()

    return (
        <div className="border rounded-lg p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Plano
            </h4>
            <div className="space-y-1 text-sm flex flex-col flex-wrap">
                <p><span className="text-muted-foreground">Loja: &nbsp; </span><Badge variant={'outline'}>{currentStore?.name.toUpperCase() || currentStoreSlug?.name.toUpperCase()}</Badge> </p>
                {/* <p><span className="text-muted-foreground">Produtos:</span> {plan?.maxProducts}</p>
                <p><span className="text-muted-foreground">Usuários:</span> {plan?.maxUsers}</p>
                <p><span className="text-muted-foreground">Preço:</span> <Badge>{formatCurrency(plan?.price || 0)}</Badge> </p> */}
            </div>

        </div>
    )
}