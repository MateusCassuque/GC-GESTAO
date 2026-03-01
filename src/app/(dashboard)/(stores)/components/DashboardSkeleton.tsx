import { Skeleton } from "@/components/ui/skeleton"

export function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-28 rounded-2xl" />
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Skeleton className="h-[350px] rounded-2xl" />
                <Skeleton className="h-[350px] rounded-2xl" />
            </div>

            <Skeleton className="h-64 rounded-2xl" />
        </div>
    )
}