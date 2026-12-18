"use client"

import { Input } from "@/components/ui/input"
import { useMarketplace } from "@/store/store/useMarktplace"
import { Search, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"


export default function ProductSearch() {
    const { filters, setFilters } = useMarketplace()
    const [value, setValue] = useState(filters.query ?? '')
    const appliedQuery = useRef(filters.query ?? '')

    useEffect(() => {
        const next = filters.query ?? ''
        setValue(next)
        appliedQuery.current = next
    }, [filters.query])

    useEffect(() => {
        const trimmed = value.trim()
        if (trimmed === appliedQuery.current) return

        const timer = setTimeout(() => {
            appliedQuery.current = trimmed
            setFilters({ query: trimmed || undefined })
        }, 350)

        return () => clearTimeout(timer)
    }, [value, setFilters])

    const clear = () => {
        appliedQuery.current = ''
        setValue('')
        setFilters({ query: undefined })
    }

    return (
        <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Pesquisar produtos..."
                aria-label="Pesquisar produtos"
                className="h-11 w-full rounded-xl border-border/70 bg-background/60 pl-10 pr-10 text-sm"
            />
            {value ? (
                <button
                    type="button"
                    onClick={clear}
                    aria-label="Limpar pesquisa"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <X className="size-4" />
                </button>
            ) : null}
        </div>
    )
}
