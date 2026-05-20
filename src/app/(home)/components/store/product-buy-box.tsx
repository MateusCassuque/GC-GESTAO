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
        <div className="sticky not-sm:border-none sm:mx-1 top-24 space-y-6 border sm:p-6 rounded-xl">

            <h1 className="sm:text-2xl text-xl font-bold">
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
                <div className="text-sm ">
                    <ReactMarkdown children={product.description ? product.description : ''} />

                </div>
            )}

            <ProductVariants variants={product.lots} />

        </div>

    )
}