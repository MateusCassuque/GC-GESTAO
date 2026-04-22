"use client"

import { SelectWithIcon } from "@/components/lib"
import { useCategoreisClient } from "@/store"
import { useMarketplace } from "@/store/store/useMarktplace"
import { Filter, LucideListFilter } from "lucide-react"
import { useEffect, useState } from "react"


interface props {
    onFilter: (value: string) => void
}

export default function ProductCategoryFilter({ onFilter }: props) {
    const { categories, fetchCategories } = useCategoreisClient()
    const { filters } = useMarketplace()
    const [categoriesList, setCategories] = useState<{ label: string, value: string }[]>([])

    useEffect(() => {
        fetchCategories()
    }, [])

    useEffect(() => {
        const newList = categories.map(e => {
            return {
                label: e,
                value: e,
            }
        })

        setCategories(newList)
    }, [categories])

    return (
        <div className="flex gap-4">
            <SelectWithIcon
                icon={Filter}
                onChange={onFilter}
                options={categoriesList}
                placeholder="Agrupar"
                not_edit
                notPrimary
                value={filters.category}
                startOption="Limpar"
            />
        </div>
    )
}