"use client"

import { IProduto } from "@/types"
import ProductCard from "./product-card"
import { motion } from "framer-motion"


interface props {
    products: IProduto[]
}

export default function ProductGrid({ products }: props) {
    return (
        <motion.div
            className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 space-y-10 sm:gap-6 mx-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </motion.div>
    )
} 