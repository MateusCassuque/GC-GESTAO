"use client"

import { SelectWithIcon } from "@/components/lib"
import { useMarketplace } from "@/store/store/useMarktplace"
import { Filter, ListFilter } from "lucide-react"


interface props {
    onSort: (value: string) => void
}

const options = [
    { label: 'Mais recentes', value: 'recent' },
    { label: 'Menor preço', value: 'price_asc' },
    { label: 'Maior preço', value: 'price_desc' },
]

export default function ProductFilters({ onSort }: props) {
    const { filters } = useMarketplace()
    return (
        <div className="flex gap-4">
            <SelectWithIcon
                icon={ListFilter}
                onChange={onSort}
                options={options}
                placeholder="Ordenar"
                not_edit
                notPrimary
                value={filters.sort}
            />
        </div>
    )
}