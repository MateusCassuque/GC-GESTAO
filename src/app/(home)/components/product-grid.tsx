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
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </motion.div>
    )
}