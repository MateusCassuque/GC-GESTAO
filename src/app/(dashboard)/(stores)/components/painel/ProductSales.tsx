import { Progress } from "@/components/ui/progress";

export function ProductSales({ products }: { products: { name: string, grown: number, total: number }[] }) {
    return (
        <div className="p-4 rounded-2xl border">
            <h3 className="font-semibold mb-4">Produtos Mais Vendidos</h3>

            <div className="space-y-3">
                {products.map(pr => (
                    <div>
                        <p>{pr.name} - <span>{pr.total}</span></p>
                        <div className="h-2 bg-muted rounded-full mt-1">
                            <Progress value={pr.grown} />
                        </div>
                    </div>

                ))}
            </div>
        </div>
    )
}