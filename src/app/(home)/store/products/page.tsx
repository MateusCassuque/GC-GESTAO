'use client'


import { useMarketplace } from "@/store/store/useMarktplace"
import ProductGrid from "../../components/store/product-grid"
import { useEffect, useState } from "react"
import ProductSearch from "../../components/store/product-search"
import ProductFilters from "../../components/store/product-filters"
import { LogoLoading } from "@/components/layout"
import ProductCategoryFilter from "../../components/store/product-filter-category"
import ProductFilterPrice from "../../components/store/product-filter-price"
import { Button } from "@/components/ui/button"
import { Filter, FilterX, X } from "lucide-react"

export default function ProductsPage() {
    const { products, filters, loading, fetchMarktplace, setFilters } = useMarketplace()
    const [isFilter, setIsFilter] = useState(false)
    const [isClean, setIsClean] = useState<string | number | undefined>()

    useEffect(() => {
        setIsClean(filters.category || filters.maxPrice || filters.minPrice || filters.query || filters.sort)
        fetchMarktplace()
    }, [filters])

    if (loading) return <LogoLoading />

    return (

        <div className="container mx-auto pb-10 sm:pt-10 pt-2 space-y-6">

            <div className="flex items-center justify-between gap-2">
                <div className="w-full">
                    <ProductSearch />
                </div>

                <Button
                    variant={'secondary'}
                    className="m-1 cursor-pointer border-none"
                    size={'icon'}
                    onClick={e => {
                        e.stopPropagation()
                        e.preventDefault()
                        setIsFilter(!isFilter)
                        if (isFilter && isClean)
                            setFilters({
                                category: undefined,
                                sort: undefined,
                                minPrice: undefined,
                                maxPrice: undefined,
                                query: undefined
                            })
                    }}
                >
                    {isFilter ? <FilterX /> : <Filter />}
                </Button>
            </div>

            {isFilter ?
                <div className="sm:flex items-center gap-4 mt-5">

                    <div className="flex gap-2 items-center justify-around my-2">
                        <ProductFilters onSort={(e) => { setFilters({ sort: e }) }} />
                        <ProductCategoryFilter onFilter={(e) => { setFilters({ category: e }) }} />
                    </div>

                    <ProductFilterPrice />
                </div> : null
            }

            <ProductGrid products={products || []} />
        </div>

    )
} 