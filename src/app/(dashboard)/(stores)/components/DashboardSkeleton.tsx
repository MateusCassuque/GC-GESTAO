import { Skeleton } from "@/components/ui/skeleton"

export function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            {/* header */}
            <div className="space-y-3 rounded-2xl border bg-card p-6">
                <Skeleton className="h-7 w-56" />
                <Skeleton className="h-4 w-80" />
                <Skeleton className="h-4 w-64" />
            </div>

            {/* stats */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-32 rounded-2xl" />
                ))}
            </div>

            {/* performers */}
            <div className="grid gap-6 md:grid-cols-2">
                <Skeleton className="h-44 rounded-2xl" />
                <Skeleton className="h-44 rounded-2xl" />
            </div>

            {/* charts / tables */}
            <div className="grid gap-6 lg:grid-cols-2">
                <Skeleton className="h-80 rounded-2xl" />
                <Skeleton className="h-80 rounded-2xl" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Skeleton className="h-64 rounded-2xl" />
                <Skeleton className="h-64 rounded-2xl" />
            </div>
        </div>
    )
}
