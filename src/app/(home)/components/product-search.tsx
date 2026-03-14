"use client"

import { InputWithIcon } from "@/components/lib"
import { Input } from "@/components/ui/input"
import { useMarketplace } from "@/store/store/useMarktplace"
import { Search, X } from "lucide-react"
import { useState } from "react"


export default function ProductSearch() {

    const { setFilters } = useMarketplace()
    const [search, setSearch] = useState('')

    return (
        <div className="relative w-full">
            <InputWithIcon
                icon={Search}
                not_edit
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