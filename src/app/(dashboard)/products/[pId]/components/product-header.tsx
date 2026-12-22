'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import {
    ArrowLeft,
    Boxes,
    Calculator,
    CalendarDays,
    Check,
    ChevronDown,
    ChevronUp,
    Copy,
    ExternalLink,
    ImagePlus,
    Package,
    PackagePlus,
    PenLine,
    Power,
    PowerOff,
    RefreshCw,
    SlidersHorizontal,
    Tag,
    Tags,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn, formatCurrency, formatDateNotTime } from '@/lib/utils'
import type { IProduto } from '@/types'
import { stockTone } from '../../components/product-utils'

interface ProductHeaderProps {
    product: IProduto
    lotsCount: number
    storefrontHref?: string | null
    refreshing?: boolean
    togglingActive?: boolean
    onRefresh?: () => void
    onToggleActive?: () => void
    onEdit: () => void
    onAdjust: () => void
    onImages: () => void
    onViability: () => void
    onOpenImage: (url: string, legend?: string) => void
}

function MetaTile({
    icon: Icon,
    label,
    value,
    hint,
}: {
    icon: typeof Tags
    label: string
    value: React.ReactNode
    hint?: string
}) {
    return (
        <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-muted/40 p-3 ring-1 ring-inset ring-border/60">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground ring-1 ring-border/70">
                <Icon className="size-4" />
            </span>
            <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {label}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium">{value}</p>
                {hint ? (
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {hint}
                    </p>
                ) : null}
            </div>
        </div>
    )
}

/** Cabeçalho principal da página de um produto. */
export function ProductHeader({
    product,
    lotsCount,
    storefrontHref,
    refreshing = false,
    togglingActive = false,
    onRefresh,
    onToggleActive,
    onEdit,
    onAdjust,
    onImages,
    onViability,
    onOpenImage,
}: ProductHeaderProps) {
    const images = [...(product.productImages || [])].sort(
        (a, b) => a.position - b.position
    )
    const cover = images[0]
    const tone = stockTone(product.stock, product.slowStock, product.middleStock)
    const updatedAt = product.updatedAt || product.createdAt

    const description = product.description?.trim() || ''
    const isLongDescription = description.length > 140
    const [showFullDescription, setShowFullDescription] = useState(false)
    const [copied, setCopied] = useState(false)
    const copyTimer = useRef<number | null>(null)

    useEffect(() => {
        setShowFullDescription(false)
        setCopied(false)
    }, [product.id])

    useEffect(
        () => () => {
            if (copyTimer.current) window.clearTimeout(copyTimer.current)
        },
        []
    )

    const handleCopyId = async () => {
        try {
            await navigator.clipboard.writeText(product.id)
            setCopied(true)
            toast.success('Referência do produto copiada')
            if (copyTimer.current) window.clearTimeout(copyTimer.current)
            copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
        } catch {
            toast.error('Não foi possível copiar a referência')
        }
    }

    return (
        <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="surface relative overflow-hidden rounded-2xl"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'radial-gradient(120% 120% at 0% 0%, rgb(14 165 233 / 0.12) 0%, transparent 55%), radial-gradient(80% 80% at 100% 0%, rgb(16 185 129 / 0.08) 0%, transparent 60%)',
                }}
            />

            <div className="relative p-5 sm:p-6 lg:p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        asChild
                        className="-ml-2 text-muted-foreground hover:text-foreground"
                    >
                        <Link href="/products">
                            <ArrowLeft className="size-4" />
                            Voltar aos produtos
                        </Link>
                    </Button>

                    <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                            <CalendarDays className="size-3.5" />
                            Criado em {formatDateNotTime(product.createdAt)}
                        </span>
                        {onRefresh ? (
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="size-8 text-muted-foreground hover:text-foreground"
                                onClick={onRefresh}
                                disabled={refreshing}
                                aria-label="Actualizar dados do produto"
                                title="Actualizar dados do produto"
                            >
                                <RefreshCw
                                    className={cn(
                                        'size-4',
                                        refreshing && 'animate-spin'
                                    )}
                                />
                            </Button>
                        ) : null}
                    </div>
                </div>

                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                        {cover ? (
                            <button
                                type="button"
                                onClick={() => onOpenImage(cover.url, product.name)}
                                className="group relative size-24 shrink-0 overflow-hidden rounded-2xl border bg-muted shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-32"
                                aria-label={`Ver imagem de ${product.name}`}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={cover.url || '/images/kshop-mark.png'}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                {images.length > 1 ? (
                                    <span className="absolute bottom-1.5 right-1.5 rounded-full bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur">
                                        +{images.length - 1}
                                    </span>
                                ) : null}
                            </button>
                        ) : (
                            <span className="flex size-24 shrink-0 items-center justify-center rounded-2xl border bg-muted/40 text-muted-foreground sm:size-32">
                                <Package className="size-9" />
                            </span>
                        )}

                        <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                    Produto · #{product.id.slice(0, 8)}
                                </p>
                                <button
                                    type="button"
                                    onClick={handleCopyId}
                                    className="inline-flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    aria-label="Copiar referência do produto"
                                    title="Copiar referência do produto"
                                >
                                    {copied ? (
                                        <Check className="size-3 text-emerald-500" />
                                    ) : (
                                        <Copy className="size-3" />
                                    )}
                                </button>
                            </div>
                            <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-[1.85rem]">
                                {product.name}
                            </h1>

                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                <span
                                    className={cn(
                                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
                                        product.isActive
                                            ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400'
                                            : 'bg-muted text-muted-foreground ring-border'
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'size-1.5 rounded-full',
                                            product.isActive
                                                ? 'bg-emerald-500'
                                                : 'bg-muted-foreground/60'
                                        )}
                                    />
                                    {product.isActive ? 'Activo' : 'Desactivado'}
                                </span>

                                <span
                                    className={cn(
                                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
                                        tone.badge
                                    )}
                                >
                                    <span
                                        className={cn('size-1.5 rounded-full', tone.dot)}
                                    />
                                    {tone.label}
                                </span>

                                {product.category?.name ? (
                                    <span className="inline-flex items-center gap-1 rounded-full border bg-background/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                                        <Tags className="size-3" />
                                        {product.category.name}
                                    </span>
                                ) : null}
                            </div>

                            <p
                                className={cn(
                                    'mt-2.5 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-muted-foreground',
                                    isLongDescription &&
                                        !showFullDescription &&
                                        'line-clamp-2'
                                )}
                            >
                                {description ||
                                    'Sem descrição registada para este produto.'}
                            </p>
                            {isLongDescription ? (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowFullDescription(value => !value)
                                    }
                                    aria-expanded={showFullDescription}
                                    className="mt-1.5 inline-flex items-center gap-1 rounded-md text-xs font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    {showFullDescription ? (
                                        <>
                                            Ocultar descrição
                                            <ChevronUp className="size-3.5" />
                                        </>
                                    ) : (
                                        <>
                                            Mostrar mais
                                            <ChevronDown className="size-3.5" />
                                        </>
                                    )}
                                </button>
                            ) : null}
                            <p className="mt-1.5 text-[11px] text-muted-foreground">
                                Actualizado em {formatDateNotTime(updatedAt)}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 lg:items-end">
                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={onViability}
                            >
                                <Calculator className="size-4" />
                                Calcular viabilidade
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={onEdit}
                            >
                                <PenLine className="size-4" />
                                Editar
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={onImages}
                            >
                                <ImagePlus className="size-4" />
                                {images.length > 0
                                    ? 'Gerir imagens'
                                    : 'Adicionar imagens'}
                            </Button>

                            <Button type="button" size="sm" onClick={onAdjust}>
                                <PackagePlus className="size-4" />
                                Ajustar stock
                            </Button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            {storefrontHref ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    asChild
                                >
                                    <a
                                        href={storefrontHref}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <ExternalLink className="size-4" />
                                        Ver na loja
                                    </a>
                                </Button>
                            ) : (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled
                                    title={
                                        !product.isActive
                                            ? 'Active o produto para o mostrar na loja'
                                            : 'A loja ainda não tem um endereço público definido'
                                    }
                                >
                                    <ExternalLink className="size-4" />
                                    Ver na loja
                                </Button>
                            )}

                            {onToggleActive ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={onToggleActive}
                                    disabled={togglingActive}
                                    className={cn(
                                        product.isActive
                                            ? 'text-rose-600 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-400'
                                            : 'text-emerald-600 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-400'
                                    )}
                                >
                                    {togglingActive ? (
                                        <RefreshCw className="size-4 animate-spin" />
                                    ) : product.isActive ? (
                                        <PowerOff className="size-4" />
                                    ) : (
                                        <Power className="size-4" />
                                    )}
                                    {togglingActive
                                        ? 'A actualizar...'
                                        : product.isActive
                                          ? 'Desactivar'
                                          : 'Activar'}
                                </Button>
                            ) : null}
                        </div>
                    </div>
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                    <MetaTile
                        icon={Tags}
                        label="Categoria"
                        value={product.category?.name || 'Sem categoria'}
                    />
                    <MetaTile
                        icon={Tag}
                        label="Preço de venda"
                        value={formatCurrency(product.price || 0)}
                        hint="Valor por unidade"
                    />
                    <MetaTile
                        icon={SlidersHorizontal}
                        label="Limites de stock"
                        value={`Baixo ≤ ${product.slowStock} · Médio ≤ ${product.middleStock}`}
                        hint="Unidades"
                    />
                    <MetaTile
                        icon={Boxes}
                        label="Lotes registados"
                        value={`${lotsCount} ${lotsCount === 1 ? 'lote' : 'lotes'}`}
                        hint={`${product.stock} un. em stock`}
                    />
                </div>
            </div>
        </motion.section>
    )
}
