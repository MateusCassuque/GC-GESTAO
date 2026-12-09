import { Progress } from "@/components/ui/progress"
import { SectionCard } from "@/components/layout/SectionCard"

export function ProductSales({ products }: { products: { name: string, grown: number, total: number }[] }) {
    return (
        <SectionCard title="Produtos Mais Vendidos" description="Participação no volume de vendas">
            <div className="space-y-4">
                {products.map((pr, i) => (
                    <div key={`${pr.name}-${i}`}>
                        <div className="flex items-baseline justify-between gap-3">
                            <p className="truncate text-sm">{pr.name || '—'}</p>
                            <span className="shrink-0 text-sm font-semibold tabular-nums">{pr.total}</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                            <Progress
                                value={Math.min(100, Math.max(0, pr.grown || 0))}
                                className="h-1.5 rounded-full"
                            />
                        </div>
                    </div>
                ))}

                {!products.length ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">Sem dados ainda.</p>
                ) : null}
            </div>
        </SectionCard>
    )
}
