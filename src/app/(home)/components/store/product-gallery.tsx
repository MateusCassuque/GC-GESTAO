"use client"

import { useEffect, useMemo, useState } from "react"
import { ImageOff } from "lucide-react"
import { IProductImage } from "@/types/image"
import { cn } from "@/lib/utils"

export default function ProductGallery({ images }: { images: IProductImage[] }) {
    const list = useMemo(
        () => (images ?? []).filter((image) => Boolean(image?.url)),
        [images]
    )

    const [selectedId, setSelectedId] = useState<string | null>(null)

    useEffect(() => {
        setSelectedId(list[0]?.id ?? null)
    }, [list])

    const selected = list.find((image) => image.id === selectedId) ?? list[0]
    const selectedIndex = selected ? list.findIndex((image) => image.id === selected.id) : -1

    if (list.length === 0) {
        return (
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl border border-border/70 bg-muted/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                <div
                    aria-hidden
                    className="brand-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]"
                />
                <div className="relative flex flex-col items-center gap-2 text-muted-foreground">
                    <ImageOff className="size-9 opacity-50" />
                    <span className="text-xs font-medium">Sem imagens disponíveis</span>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-3 sm:space-y-4">
            <div className="group relative aspect-square w-full overflow-hidden rounded-3xl border border-border/70 bg-muted/30 dark:border-white/[0.07] dark:bg-white/[0.03]">
                <div
                    aria-hidden
                    className="brand-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_45%,black,transparent)]"
                />

                {selected ? (
                    <img
                        key={selected.id}
                        src={selected.url}
                        alt={selected.id}
                        className="relative size-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02] sm:p-4"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center text-muted-foreground">
                        <ImageOff className="size-9 opacity-50" />
                    </div>
                )}

                {list.length > 1 ? (
                    <span className="absolute bottom-3 right-3 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-foreground/80 backdrop-blur">
                        {selectedIndex + 1} / {list.length}
                    </span>
                ) : null}
            </div>

            {list.length > 1 ? (
                <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
                    {list.map((image, index) => {
                        const active = selected?.id === image.id
                        return (
                            <button
                                key={image.id}
                                type="button"
                                onClick={() => setSelectedId(image.id)}
                                aria-label={`Ver imagem ${index + 1} de ${list.length}`}
                                aria-pressed={active}
                                className={cn(
                                    "relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-muted/30 transition-all duration-200",
                                    active
                                        ? "border-primary shadow-[0_10px_24px_-14px_var(--primary)]"
                                        : "border-transparent opacity-70 hover:opacity-100"
                                )}
                            >
                                <img
                                    src={image.url}
                                    alt=""
                                    className="size-full object-cover"
                                />
                            </button>
                        )
                    })}
                </div>
            ) : null}
        </div>
    )
}
