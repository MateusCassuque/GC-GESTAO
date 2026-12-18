"use client"

import { useCategoreisClient } from "@/store"
import { useMarketplace } from "@/store/store/useMarktplace"
import { ChevronDown, Tag } from "lucide-react"
import { useEffect } from "react"

function formatCategoryLabel(value: string) {
    if (!value) return value
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
}

export default function ProductCategoryFilter() {
    const { categories, fetchCategories } = useCategoreisClient()
    const { filters, setFilters } = useMarketplace()

    useEffect(() => {
        fetchCategories()
    }, [fetchCategories])

    return (
        <div className="relative">
            <Tag className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
                value={filters.category ?? ''}
                onChange={(event) =>
                    setFilters({ category: event.target.value || undefined })
                }
                aria-label="Filtrar por categoria"
                className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-border/70 bg-background/60 pl-10 pr-9 text-sm outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/15 [&>option]:bg-background [&>option]:text-foreground"
            >
                <option value="">Todas as categorias</option>
                {categories.map((category) => (
                    <option key={category} value={category}>
                        {formatCategoryLabel(category)}
                    </option>
                ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
    )
}
