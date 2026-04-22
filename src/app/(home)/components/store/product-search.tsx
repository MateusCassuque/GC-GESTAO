"use client"

import { InputWithIcon } from "@/components/lib"
import { Input } from "@/components/ui/input"
import { useMarketplace } from "@/store/store/useMarktplace"
import { Search, Send, X } from "lucide-react"
import { useState } from "react"


export default function ProductSearch() {

    const { setFilters } = useMarketplace()
    const [search, setSearch] = useState('')

    return (
        <div className="relative m-2">
            <InputWithIcon
                isrounded
                iconButton={Send}
                icon={Search}
                placeholder="Pesquisar produtos..."
                // className="pl-9 rounded-2xl"

                onChange={(e) => {
                    setSearch(e.target.value)
                }}

                onKeyDown={(e) => {
                    if (e.key === 'Enter') setFilters({ query: search })
                }}

                onclickButton={() => setFilters({ query: search })}
            />
        </div>
    )
}