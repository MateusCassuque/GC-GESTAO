"use client"

import { Input } from "@/components/ui/input"
import { useMarketplace } from "@/store/stock/useMarktplace"
import { Search } from "lucide-react"
import { useState } from "react"


export default function ProductSearch() {

    const { setFilters } = useMarketplace()
    const [search, setSearch] = useState('')

    return (
        <div className="relative w-full">

            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <Input
                placeholder="Pesquisar produtos..."
                className="pl-9"
                onChange={(e) => {
                    setSearch(e.target.value)
                }}

                onKeyDown={(e) => {
                    if (e.key === 'Enter') setFilters({ query: search })
                }}
            />

        </div>
    )
}