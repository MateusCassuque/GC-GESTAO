'use client'


import { useMarketplace } from "@/store/stock/useMarktplace"
import ProductGrid from "./components/product-grid"
import { useEffect } from "react"
import ProductSearch from "./components/product-search"
import ProductFilters from "./components/product-filters"
import { LogoLoading } from "@/components/layout"

export default function ProductsPage() {
    const { products, filters, loading, fetchMarktplace, setFilters } = useMarketplace()


    useEffect(() => {
        fetchMarktplace()
    }, [filters])

    if (loading) return <LogoLoading />

    return (

        <div className="container mx-auto py-10 space-y-6">

            <h1 className="text-3xl font-bold">
                Produtos
            </h1>

            <div className="flex items-center gap-4">
                <ProductSearch />
                <ProductFilters onSort={(e) => { setFilters({ sort: e }) }} />
            </div>

            <ProductGrid products={products || []} />

        </div>

    )
} 