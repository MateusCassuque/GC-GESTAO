
import { Skeleton } from "@/components/ui/skeleton"


export function Loading() {

    return (

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
            ))}

        </div>

    )
}


export function ProductSkeleton() {

    return (

        <div className="space-y-3">

            <Skeleton className="h-44 w-full rounded-xl" />

            <Skeleton className="h-4 w-3/4" />

            <Skeleton className="h-4 w-1/2" />

            <Skeleton className="h-6 w-1/3" />

        </div>

    )
}