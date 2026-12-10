import { Skeleton } from "@/components/ui/skeleton"

export function DashboardSkeleton() {
    return (
        <div className="space-y-5">
            {/* KPIs */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="surface rounded-2xl p-5">
                        <div className="flex items-start justify-between">
                            <div className="space-y-2">
                                <Skeleton className="h-3 w-24" />
                                <Skeleton className="h-7 w-32" />
                                <Skeleton className="h-3 w-28" />
                            </div>
                            <Skeleton className="size-10 rounded-xl" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Fluxo + funil */}
            <div className="grid gap-4 xl:grid-cols-3">
                <Skeleton className="h-96 rounded-2xl xl:col-span-2" />
                <Skeleton className="h-96 rounded-2xl" />
            </div>

            {/* Produtos, contas e stock */}
            <div className="grid gap-4 xl:grid-cols-3">
                <Skeleton className="h-72 rounded-2xl" />
                <Skeleton className="h-72 rounded-2xl" />
                <Skeleton className="h-72 rounded-2xl" />
            </div>

            {/* Destaques */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <Skeleton className="h-32 rounded-2xl" />
                <Skeleton className="h-32 rounded-2xl" />
                <Skeleton className="h-32 rounded-2xl" />
            </div>

            {/* Actividade recente */}
            <div className="grid gap-4 xl:grid-cols-3">
                <Skeleton className="h-80 rounded-2xl xl:col-span-2" />
                <Skeleton className="h-80 rounded-2xl" />
            </div>
        </div>
    )
}
