'use client'

import { ImagePlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/layout/SectionCard'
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
    const images = [...(product.productImages || [])].sort(
        (a, b) => a.position - b.position
    )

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
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {images.map((image, index) => (
                        <button
                            key={image.id}
                            type="button"
                            onClick={() =>
                                onOpenImage(
                                    image.url,
                                    `${product.name} · Imagem ${index + 1}`
                                )
                            }
                            className="group relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted/30 text-left shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label={`Ampliar imagem ${index + 1} de ${product.name}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={image.url || '/images/kshop-mark.png'}
                                alt={`${product.name} - imagem ${index + 1}`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                            {index === 0 ? (
                                <span className="absolute left-2 top-2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white">
                                    Capa
                                </span>
                            ) : null}
                        </button>
                    ))}
                </div>
            )}
        </SectionCard>
    )
}
