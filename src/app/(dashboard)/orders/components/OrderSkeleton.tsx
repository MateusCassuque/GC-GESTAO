// Arquivo: components/orders/OrderSkeleton.tsx
'use client'

import { Skeleton } from '@/components/ui/skeleton'

interface OrderSkeletonProps {
    variant?: 'grid' | 'list'
    count?: number
}

function GridCardSkeleton() {
    return (
        <div className="surface overflow-hidden rounded-2xl">
            <div className="h-[3px] w-full bg-muted" />
            <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-3 w-36" />
                    </div>
                    <div className="flex gap-1.5">
                        <Skeleton className="size-8 rounded-xl" />
                        <Skeleton className="size-8 rounded-xl" />
                    </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-6 w-24 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                </div>

                <Skeleton className="h-1 w-full rounded-full" />

                <div className="space-y-2.5">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-48" />
                </div>

                <Skeleton className="h-12 w-full rounded-xl" />

                <div className="flex items-center justify-between border-t pt-3">
                    <div className="space-y-1.5">
                        <Skeleton className="h-2.5 w-12" />
                        <Skeleton className="h-5 w-24" />
                    </div>
                    <Skeleton className="size-8 rounded-full" />
                </div>
            </div>
        </div>
    )
}

function ListRowSkeleton() {
    return (
        <div className="surface flex items-center gap-4 rounded-2xl p-4">
            <Skeleton className="hidden h-12 w-1 rounded-full sm:block" />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-40" />
            </div>
            <div className="hidden flex-1 space-y-2 md:block">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="hidden h-5 w-24 rounded-full md:block" />
            <Skeleton className="h-5 w-24" />
            <Skeleton className="size-8 rounded-full" />
        </div>
    )
}

export function OrderSkeleton({ variant = 'grid', count }: OrderSkeletonProps) {
    if (variant === 'list') {
        return (
            <div className="space-y-3">
                {Array.from({ length: count ?? 5 }).map((_, i) => (
                    <ListRowSkeleton key={i} />
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count ?? 6 }).map((_, i) => (
                <GridCardSkeleton key={i} />
            ))}
        </div>
    )
}
