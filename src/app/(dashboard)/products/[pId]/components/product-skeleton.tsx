import { Skeleton } from '@/components/ui/skeleton'

/** Estado de carregamento da página de detalhe de um produto. */
export function ProductDetailSkeleton() {
    return (
        <div
            className="mx-auto max-w-6xl space-y-5 pb-10"
            aria-busy="true"
            aria-label="A carregar dados do produto"
        >
            <section className="surface overflow-hidden rounded-2xl p-5 sm:p-6 lg:p-7">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <Skeleton className="h-8 w-36 rounded-lg" />
                    <Skeleton className="h-4 w-40" />
                </div>

                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                        <Skeleton className="size-24 shrink-0 rounded-2xl sm:size-32" />
                        <div className="min-w-0 flex-1 space-y-2.5">
                            <Skeleton className="h-3 w-28" />
                            <Skeleton className="h-7 w-64 max-w-full" />
                            <div className="flex flex-wrap gap-2">
                                <Skeleton className="h-6 w-20 rounded-full" />
                                <Skeleton className="h-6 w-24 rounded-full" />
                                <Skeleton className="h-6 w-28 rounded-full" />
                            </div>
                            <Skeleton className="h-4 w-full max-w-xl" />
                            <Skeleton className="h-4 w-2/3 max-w-md" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 lg:items-end">
                        <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-9 w-24 rounded-lg" />
                            <Skeleton className="h-9 w-32 rounded-lg" />
                            <Skeleton className="h-9 w-32 rounded-lg" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-9 w-28 rounded-lg" />
                            <Skeleton className="h-9 w-28 rounded-lg" />
                        </div>
                    </div>
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton key={index} className="h-[74px] rounded-xl" />
                    ))}
                </div>
            </section>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-[136px] rounded-2xl" />
                ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="space-y-5">
                    <Skeleton className="h-[460px] rounded-2xl" />
                    <Skeleton className="h-[300px] rounded-2xl" />
                </div>
                <div className="space-y-5">
                    <Skeleton className="h-[380px] rounded-2xl" />
                    <Skeleton className="h-[300px] rounded-2xl" />
                </div>
            </div>
        </div>
    )
}
