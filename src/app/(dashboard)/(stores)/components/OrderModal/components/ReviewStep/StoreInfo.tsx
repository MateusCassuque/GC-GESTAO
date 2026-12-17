'use client'

import { useStore } from '@/store'
import { Store } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export const StoreInfo = () => {
    const { currentStore, currentStoreSlug } = useStore()
    const storeName = currentStore?.name || currentStoreSlug?.name || 'Loja não identificada'

    return (
        <div className="rounded-2xl border bg-card p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
                <Store className="h-4 w-4" />
                Loja
            </h4>
            <div className="space-y-1 text-sm flex flex-col flex-wrap">
                <p>
                    <span className="text-muted-foreground">Loja:&nbsp;</span>
                    <Badge variant="outline">{storeName.toUpperCase()}</Badge>
                </p>
            </div>
        </div>
    )
}
