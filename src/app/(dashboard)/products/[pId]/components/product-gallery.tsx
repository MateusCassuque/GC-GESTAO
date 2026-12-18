'use client'

import { useEffect, useMemo, useState } from 'react'
import { ImagePlus, ZoomIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn } from '@/lib/utils'
import type { IProduto } from '@/types'

interface ProductGalleryProps {
    product: IProduto
    onImages: () => void
    onOpenImage: (url: string, legend?: string) => void
}

export function ProductGallery({
    product,
    onImages,
    onOpenImage,
}: ProductGalleryProps) {
    const images = useMemo(
        () =>
            [...(product.productImages || [])].sort(
                (a, b) => a.position - b.position
            ),
        [product.productImages]
    )

    const [selectedIndex, setSelectedIndex] = useState(0)
    const safeIndex =
        images.length > 0 ? Math.min(selectedIndex, images.length - 1) : 0
    const activeImage = images[safeIndex]

    useEffect(() => {
        setSelectedIndex(0)
    }, [product.id])

    useEffect(() => {
        if (selectedIndex > images.length - 1) setSelectedIndex(0)
    }, [images.length, selectedIndex])

    return (
        <SectionCard
            title="Imagens do produto"
            description={
                images.length > 0
                    ? `${images.length} ${images.length === 1 ? 'imagem disponível' : 'imagens disponíveis'} · clique para ampliar`
                    : 'Adicione imagens para apresentar o produto na loja'
            }
            icon={ImagePlus}
            actions={
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onImages}
                >
                    <ImagePlus className="size-4" />
                    {images.length > 0 ? 'Gerir imagens' : 'Adicionar imagens'}
                </Button>
            }
        >
            {images.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-muted/20 px-6 py-10 text-center">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-background text-muted-foreground ring-1 ring-border">
                        <ImagePlus className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm font-medium">Sem imagens adicionadas</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            As imagens ajudam os clientes a reconhecer o produto na loja.
                        </p>
                    </div>
                    <Button type="button" size="sm" onClick={onImages}>
                        <ImagePlus className="size-4" />
                        Adicionar imagens
                    </Button>
                </div>
            ) : (
                <div className="space-y-3">
                    <button
                        type="button"
                        onClick={() =>
                            activeImage &&
                            onOpenImage(
                                activeImage.url,
                                `${product.name} · Imagem ${safeIndex + 1}`
                            )
                        }
                        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-muted/30 text-left shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Ampliar imagem ${safeIndex + 1} de ${product.name}`}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={activeImage?.url || '/images/kshop-mark.png'}
                            alt={`${product.name} - imagem ${safeIndex + 1}`}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                        {safeIndex === 0 ? (
                            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                                Capa
                            </span>
                        ) : null}

                        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                            {safeIndex + 1} / {images.length}
                        </span>

                        <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                            <ZoomIn className="size-3.5" />
                            Ampliar
                        </span>
                    </button>

                    <div className="flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible lg:grid-cols-6">
                        {images.map((image, index) => (
                            <button
                                key={image.id}
                                type="button"
                                onClick={() => setSelectedIndex(index)}
                                aria-label={`Ver imagem ${index + 1} de ${product.name}`}
                                aria-current={index === safeIndex ? 'true' : undefined}
                                className={cn(
                                    'group relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl border bg-muted/30 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto',
                                    index === safeIndex
                                        ? 'ring-2 ring-primary ring-offset-2 ring-offset-background'
                                        : 'opacity-70 hover:opacity-100'
                                )}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={image.url || '/images/kshop-mark.png'}
                                    alt={`${product.name} - miniatura ${index + 1}`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={onImages}
                            className="flex aspect-square w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-dashed bg-muted/20 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
                            aria-label="Gerir imagens do produto"
                            title="Gerir imagens"
                        >
                            <ImagePlus className="size-4" />
                            <span className="text-[10px] font-medium">Gerir</span>
                        </button>
                    </div>
                </div>
            )}
        </SectionCard>
    )
}
