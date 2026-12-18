"use client"

import { Button } from "@/components/ui/button"
import { IProduto } from "@/types"
import Rating from "./product-rating"
import { ShoppingBag, Tag } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useOrderModal } from "@/store/orderModalStore"
import StockInfo from "./stockInfo"
import ProductVariants from "./product-variants"
import { useMemo } from "react"
import ReactMarkdown from 'react-markdown'


export default function ProductBuyBox({ product }: { product: IProduto }) {
    const { openBuyModal } = useOrderModal()

    const reviewStats = useMemo(() => {
        const reviews = product.reviews ?? []
        const total = reviews.reduce((acc, review) => acc + (review.rating || 0), 0)
        return {
            count: reviews.length,
            average: reviews.length > 0 ? total / reviews.length : 0,
        }
    }, [product.reviews])

    const isOutOfStock = (product.stock ?? 0) <= 0
    const categoryName = product.category?.name || product.categoryName || null

    return (
        <div className="sticky top-24 space-y-5 rounded-3xl border border-border/70 bg-card/70 p-5 backdrop-blur-sm not-sm:border-none not-sm:bg-transparent not-sm:p-0 not-sm:backdrop-blur-none sm:p-6 dark:border-white/[0.07] dark:bg-white/[0.03]">

            {categoryName ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    <Tag className="size-3" />
                    {categoryName}
                </span>
            ) : null}

            <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-2.5">
                {reviewStats.count > 0 ? (
                    <>
                        <Rating rating={reviewStats.average} showValue />
                        <span className="text-xs text-muted-foreground">
                            ({reviewStats.count} avaliaç{reviewStats.count === 1 ? 'ão' : 'ões'})
                        </span>
                    </>
                ) : (
                    <span className="text-xs text-muted-foreground">Sem avaliações ainda</span>
                )}
            </div>

            <div className="space-y-2">
                <p className="text-3xl font-bold tracking-tight text-primary tabular-nums sm:text-4xl">
                    {formatCurrency(product.price ?? 0)}
                </p>
                <StockInfo stock={product.stock ?? 0} />
            </div>

            <Button
                size="lg"
                disabled={isOutOfStock}
                onClick={(event) => {
                    event.stopPropagation()
                    event.preventDefault()
                    openBuyModal('', product)
                }}
                className="h-12 w-full rounded-xl text-base font-semibold"
            >
                <ShoppingBag className="size-5" />
                {isOutOfStock ? 'Produto esgotado' : 'Comprar agora'}
            </Button>

            {product.description ? (
                <div className="border-t border-border/70 pt-5 text-sm leading-relaxed text-muted-foreground dark:border-white/[0.07] [&_a]:text-primary [&_a]:underline [&_h1]:text-lg [&_h1]:font-semibold [&_h1]:text-foreground [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:mt-1 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_strong]:text-foreground [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5">
                    <ReactMarkdown>{product.description}</ReactMarkdown>
                </div>
            ) : null}

            <ProductVariants variants={product.lots ?? []} basePrice={product.price} />

        </div>
    )
}
