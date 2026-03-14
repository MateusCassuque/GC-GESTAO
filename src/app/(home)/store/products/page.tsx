'use client'


import { useMarketplace } from "@/store/store/useMarktplace"
import ProductGrid from "../../components/product-grid"
import { useEffect } from "react"
import ProductSearch from "../../components/product-search"
import ProductFilters from "../../components/product-filters"
import { LogoLoading } from "@/components/layout"
import ProductCategoryFilter from "../../components/product-filter-category"
import ProductFilterPrice from "../../components/product-filter-price"
import { Button } from "@/components/ui/button"
import { FilterX, X } from "lucide-react"

export default function ProductsPage() {
    const { products, filters, loading, fetchMarktplace, setFilters } = useMarketplace()


    useEffect(() => {
        fetchMarktplace()
    }, [filters])

    if (loading) return <LogoLoading />

    return (

        <div className="container mx-auto py-10 space-y-6">

            <h1 className="text-3xl font-bold">
                Loja
            </h1>

            <div className="sm:flex items-center gap-4">
                <ProductSearch />

                <div className="flex gap-2 items-center justify-around my-2">
                    <ProductFilters onSort={(e) => { setFilters({ sort: e }) }} />
                    <ProductCategoryFilter onFilter={(e) => { setFilters({ category: e }) }} />
                </div>

                <ProductFilterPrice />
                <Button
                    variant={'outline'}
                    className="m-4 text-red-950 cursor-pointer"
                    onClick={e => {
                        e.stopPropagation()
                        e.preventDefault()
                        setFilters({
                            category: undefined,
                            sort: undefined,
                            minPrice: undefined,
                            maxPrice: undefined,
                            query: undefined
                        })
                    }}
                >
                    Limpar <FilterX className="text-currentColor" />
                </Button>
            </div>

            <ProductGrid products={products || []} />


        </div>

    )
} 