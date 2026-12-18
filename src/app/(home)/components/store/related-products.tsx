import { IProduto } from "@/types"
import { Sparkles } from "lucide-react"
import ProductGrid from "./product-grid"

export default function RelatedProducts({ products }: { products: IProduto[] }) {
    if (!products?.length) return null

    return (
        <section className="space-y-6">
            <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                    <Sparkles className="size-4.5" />
                </span>
                <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Sugestões
                    </p>
                    <h2 className="text-2xl font-semibold tracking-tight">
                        Produtos relacionados
                    </h2>
                </div>
            </div>

            <ProductGrid products={products} />
        </section>
    )
}
