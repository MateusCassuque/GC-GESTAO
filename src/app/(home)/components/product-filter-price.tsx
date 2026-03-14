"use client"

import { InputWithIcon } from "@/components/lib"
import { useMarketplace } from "@/store"
import { ArrowDown, ArrowUp } from "lucide-react"
import { useState } from "react"


export default function ProductFilterPrice() {
    const { setFilters } = useMarketplace()
    const [priceMin, setpriceMin] = useState('')
    const [priceMax, setpriceMax] = useState('')

    return (
        <div className="flex gap-2 justify-around m-2 sm:min-w-96">
            <InputWithIcon
                icon={ArrowDown}
                not_edit
                placeholder="Preço Minímo"
                type="number"
                onChange={(e) => {
                    setpriceMin(e.target.value)
                }}

                onKeyDown={(e) => {
                    if (e.key === 'Enter') setFilters({ minPrice: parseFloat(priceMin) })
                }}
            />

            <InputWithIcon
                icon={ArrowUp}
                not_edit
                placeholder="Preço Maxímo"
                type="number"
                onChange={(e) => {
                    setpriceMax(e.target.value)
                }}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') setFilters({ maxPrice: parseFloat(priceMax) })
                }}
            />
        </div>
    )
}