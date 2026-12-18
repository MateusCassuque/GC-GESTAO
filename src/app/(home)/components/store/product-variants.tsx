"use client"

import { formatCurrency, cn } from "@/lib/utils"
import { Lot } from "@/types"
import { Check, Package } from "lucide-react"
import { useState } from "react"

function getVariantLabels(variante: unknown): string[] {
    if (!variante) return []

    if (Array.isArray(variante)) {
        return variante.flatMap((item) => {
            if (typeof item === "string") {
                const trimmed = item.trim().replace(/:\s*$/, "")
                return trimmed ? [trimmed] : []
            }
            if (item && typeof item === "object") {
                return Object.entries(item as Record<string, unknown>)
                    .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== "")
                    .map(([key, value]) => `${key}: ${value}`)
            }
            return []
        })
    }

    if (typeof variante === "object") {
        return Object.entries(variante as Record<string, unknown>)
            .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== "")
            .map(([key, value]) => `${key}: ${value}`)
    }

    return [String(variante)]
}

interface ProductVariantsProps {
    variants: Lot[]
    basePrice?: number | null
}

export default function ProductVariants({ variants, basePrice }: ProductVariantsProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null)

    const list = (variants ?? []).filter((variant) => (variant.quantity ?? 0) > 0)

    if (list.length === 0) return null

    return (
        <div className="space-y-3 border-t border-border/70 pt-5 dark:border-white/[0.07]">
            <div>
                <p className="text-sm font-semibold">Variações disponíveis</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                    Escolha a opção pretendida.
                </p>
            </div>

            <div className="space-y-2">
                {list.map((variant) => {
                    const labels = getVariantLabels(variant.variante)
                    const active = selectedId === variant.id

                    return (
                        <button
                            key={variant.id}
                            type="button"
                            onClick={() => setSelectedId(active ? null : variant.id)}
                            aria-pressed={active}
                            className={cn(
                                "flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all",
                                active
                                    ? "border-primary bg-primary/[0.06] ring-2 ring-primary/15"
                                    : "border-border/70 bg-background/50 hover:border-primary/35"
                            )}
                        >
                            <div className="min-w-0 space-y-1">
                                {labels.length > 0 ? (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {labels.map((label, index) => (
                                            <span
                                                key={`${variant.id}-${index}`}
                                                className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground/85"
                                            >
                                                {label}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm font-medium">Lote disponível</p>
                                )}

                                <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                                    <Package className="size-3" />
                                    {variant.quantity} em stock
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                                <span className="text-sm font-bold tabular-nums text-primary">
                                    {formatCurrency(variant.sallerPrice ?? basePrice ?? 0)}
                                </span>
                                <span
                                    className={cn(
                                        "flex size-5 items-center justify-center rounded-full border transition-colors",
                                        active
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-border text-transparent"
                                    )}
                                >
                                    <Check className="size-3" />
                                </span>
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
