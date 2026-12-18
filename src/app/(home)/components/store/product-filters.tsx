"use client"

import { useMarketplace } from "@/store/store/useMarktplace"
import { ArrowUpDown, ChevronDown } from "lucide-react"

const options = [
    { label: 'Mais recentes', value: 'recent' },
    { label: 'Menor preço', value: 'price_asc' },
    { label: 'Maior preço', value: 'price_desc' },
]

export default function ProductFilters() {
    const { filters, setFilters } = useMarketplace()
    const value = filters.sort ?? 'recent'

    return (
        <div className="relative w-full sm:w-48">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
                value={value}
                onChange={(event) =>
                    setFilters({ sort: event.target.value === 'recent' ? undefined : event.target.value })
                }
                aria-label="Ordenar produtos"
                className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-border/70 bg-background/60 pl-10 pr-9 text-sm outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/15 [&>option]:bg-background [&>option]:text-foreground"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
    )
}
