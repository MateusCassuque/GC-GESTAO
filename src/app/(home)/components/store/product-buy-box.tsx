"use client"

import { Button } from "@/components/ui/button"
import { IProduto } from "@/types"
import Rating from "./product-rating"
import { ShoppingBag } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useOrderModal } from "@/store/orderModalStore"
import StockInfo from "./stockInfo"
import ProductVariants from "./product-variants"
import { useMemo } from "react"
import ReactMarkdown from 'react-markdown'


export default function ProductBuyBox({ product }: { product: IProduto }) {
    const { openBuyModal } = useOrderModal()

    const media = useMemo(() => {
        const ratings = product.reviews.reduce((acc, r) => acc + r.rating, 0)
        return ratings / 10
    }, [product])


    return (
        <div className="sticky top-24 space-y-6 rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-sm not-sm:max-w-md not-sm:border-none not-sm:bg-transparent not-sm:backdrop-blur-none sm:mx-1 sm:p-6 dark:border-white/[0.07] dark:bg-white/[0.03]">

            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                {product.name}
            </h1>

            <Rating rating={media} />

            <p className="sm:text-3xl text-2xl font-bold text-primary">
                {formatCurrency(product.price)}
            </p>

            <StockInfo stock={product.stock} />

            <div className="flex items-center gap-4">
                {/* <Button size="sm" variant="outline">
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add no Carrinho
                </Button> */}

                <Button size="lg" onClick={(c) => {
                    c.stopPropagation()
                    c.preventDefault()
                    openBuyModal('', product)
                }}>
                    Comprar Agora
                    <ShoppingBag />
                </Button>
            </div>

            {product.description && (
                <ReactMarkdown children={product.description ? product.description : ''} />
            )}

            <ProductVariants variants={product.lots} />

        </div>

    )
}