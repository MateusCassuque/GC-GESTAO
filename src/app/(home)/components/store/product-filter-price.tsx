"use client"

import { Input } from "@/components/ui/input"
import { useMarketplace } from "@/store/store/useMarktplace"
import { ArrowDown, ArrowUp } from "lucide-react"
import { useEffect, useState } from "react"

export default function ProductFilterPrice() {
    const { filters, setFilters } = useMarketplace()
    const [priceMin, setPriceMin] = useState('')
    const [priceMax, setPriceMax] = useState('')

    useEffect(() => {
        setPriceMin(filters.minPrice != null ? String(filters.minPrice) : '')
    }, [filters.minPrice])

    useEffect(() => {
        setPriceMax(filters.maxPrice != null ? String(filters.maxPrice) : '')
    }, [filters.maxPrice])

    const apply = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const parse = (value: string) => {
            const normalized = value.trim().replace(',', '.')
            if (!normalized) return undefined
            const parsed = Number(normalized)
            return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined
        }

        setFilters({
            minPrice: parse(priceMin),
            maxPrice: parse(priceMax),
        })
    }

    return (
        <form onSubmit={apply} className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
                <ArrowDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={priceMin}
                    onChange={(event) => setPriceMin(event.target.value)}
                    placeholder="Preço mínimo"
                    type="number"
                    min={0}
                    inputMode="decimal"
                    aria-label="Preço mínimo"
                    className="h-11 rounded-xl border-border/70 bg-background/60 pl-10 text-sm"
                />
            </div>

            <span className="hidden text-muted-foreground sm:inline">—</span>

            <div className="relative min-w-0 flex-1">
                <ArrowUp className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={priceMax}
                    onChange={(event) => setPriceMax(event.target.value)}
                    placeholder="Preço máximo"
                    type="number"
                    min={0}
                    inputMode="decimal"
                    aria-label="Preço máximo"
                    className="h-11 rounded-xl border-border/70 bg-background/60 pl-10 text-sm"
                />
            </div>

            <button
                type="submit"
                className="brand-gradient brand-gradient-text h-11 shrink-0 rounded-xl px-4 text-sm font-semibold transition-opacity hover:opacity-90"
            >
                Aplicar
            </button>
        </form>
    )
}
