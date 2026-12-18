"use client"

import { IProduto } from "@/types"
import ProductCard from "./product-card"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"


interface props {
    products: IProduto[]
    className?: string
}

export default function ProductGrid({ products, className }: props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4",
                className
            )}
        >
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </motion.div>
    )
}
