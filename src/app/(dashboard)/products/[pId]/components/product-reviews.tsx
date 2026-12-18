'use client'

import { useMemo } from 'react'
import { MessageSquareQuote, Star } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn, formatDateNotTime } from '@/lib/utils'
import type { IProduto } from '@/types'

interface ProductReviewsProps {
    product: IProduto
    averageRating: number
}

function Stars({
    rating,
    size = 'sm',
}: {
    rating: number
    size?: 'sm' | 'md'
}) {
    const safe = Math.min(5, Math.max(0, Number.isFinite(rating) ? rating : 0))
    const sizePx = size === 'md' ? 16 : 14

    return (
        <div
            className="flex items-center gap-0.5"
            aria-label={`${safe.toFixed(1)} de 5 estrelas`}
        >
            {[1, 2, 3, 4, 5].map(star => {
                const fill = Math.min(1, Math.max(0, safe - (star - 1))) * 100
                return (
                    <span
                        key={star}
                        className="relative inline-block shrink-0"
                        style={{ width: sizePx, height: sizePx }}
                    >
                        <Star className="absolute inset-0 size-full text-muted-foreground/25" />
                        <span
                            className="absolute inset-y-0 left-0 overflow-hidden"
                            style={{ width: `${fill}%` }}
                        >
                            <Star
                                className="absolute left-0 top-0 fill-amber-400 text-amber-400"
                                style={{ width: sizePx, height: sizePx }}
                            />
                        </span>
                    </span>
                )
            })}
        </div>
    )
}

function getInitials(name?: string | null) {
    const parts = (name || 'Cliente').trim().split(/\s+/).filter(Boolean)
    if (parts.length === 0) return 'C'
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function ProductReviews({
    product,
    averageRating,
}: ProductReviewsProps) {
    const reviews = useMemo(
        () =>
            [...(product.reviews || [])].sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
            ),
        [product.reviews]
    )

    const safeAverage = Math.min(
        5,
        Math.max(0, Number.isFinite(averageRating) ? averageRating : 0)
    )

    const distribution = [5, 4, 3, 2, 1].map(star => {
        const count = reviews.filter(
            review => Math.round(review.rating) === star
        ).length
        const percent = reviews.length > 0 ? (count / reviews.length) * 100 : 0
        return { star, count, percent }
    })

    return (
        <SectionCard
            title="Avaliações dos clientes"
            description={
                reviews.length > 0
                    ? `${reviews.length} ${reviews.length === 1 ? 'avaliação recebida' : 'avaliações recebidas'}`
                    : 'Comentários deixados por clientes que compraram o produto'
            }
            icon={MessageSquareQuote}
        >
            {reviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed bg-muted/20 px-6 py-8 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-background text-muted-foreground ring-1 ring-border">
                        <MessageSquareQuote className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm font-medium">Sem avaliações</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Ainda não existem comentários registados para este produto.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="grid gap-4 rounded-2xl border bg-muted/20 p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
                        <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1.5">
                            <p className="text-4xl font-semibold leading-none tracking-tight tabular-nums">
                                {safeAverage.toFixed(1)}
                            </p>
                            <div>
                                <Stars rating={safeAverage} size="md" />
                                <p className="mt-1 text-[11px] text-muted-foreground">
                                    {reviews.length}{' '}
                                    {reviews.length === 1
                                        ? 'avaliação'
                                        : 'avaliações'}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            {distribution.map(item => (
                                <div
                                    key={item.star}
                                    className="flex items-center gap-2 text-[11px]"
                                >
                                    <span className="flex w-8 shrink-0 items-center justify-end gap-0.5 text-muted-foreground tabular-nums">
                                        {item.star}
                                        <Star className="size-3 fill-amber-400 text-amber-400" />
                                    </span>
                                    <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-amber-400 transition-all duration-500"
                                            style={{ width: `${item.percent}%` }}
                                        />
                                    </div>
                                    <span className="w-6 shrink-0 text-right text-muted-foreground tabular-nums">
                                        {item.count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <ul className="space-y-3">
                        {reviews.map(review => (
                            <li
                                key={review.id}
                                className="rounded-xl border bg-background p-3.5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/15 to-primary/5 text-[11px] font-semibold text-primary ring-1 ring-inset ring-primary/15">
                                            {getInitials(review.userName)}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium">
                                                {review.userName || 'Cliente'}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {formatDateNotTime(review.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className={cn(
                                            'inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600 ring-1 ring-inset ring-amber-500/20 tabular-nums dark:text-amber-400'
                                        )}
                                    >
                                        <Star className="size-3 fill-amber-400 text-amber-400" />
                                        {Number(review.rating).toFixed(1)}
                                    </span>
                                </div>
                                <div className="mt-2">
                                    <Stars rating={review.rating} />
                                </div>
                                {review.comment ? (
                                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                        {review.comment}
                                    </p>
                                ) : null}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </SectionCard>
    )
}
