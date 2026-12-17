'use client'

import { MessageSquareQuote, Star, UserRound } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn, formatDateNotTime } from '@/lib/utils'
import type { IProduto } from '@/types'

interface ProductReviewsProps {
    product: IProduto
    averageRating: number
}

function Stars({ rating, className }: { rating: number; className?: string }) {
    const rounded = Math.round(rating)
    return (
        <div
            className={cn('flex items-center gap-0.5', className)}
            aria-label={`${rating.toFixed(1)} de 5 estrelas`}
        >
            {[1, 2, 3, 4, 5].map(star => (
                <Star
                    key={star}
                    className={cn(
                        'size-3.5',
                        star <= rounded
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground/30'
                    )}
                />
            ))}
        </div>
    )
}

export function ProductReviews({
    product,
    averageRating,
}: ProductReviewsProps) {
    const reviews = [...(product.reviews || [])].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    return (
        <SectionCard
            title="Avaliações dos clientes"
            description={
                reviews.length > 0
                    ? `${reviews.length} ${reviews.length === 1 ? 'avaliação recebida' : 'avaliações recebidas'}`
                    : 'Comentários deixados por clientes que compraram o produto'
            }
            icon={MessageSquareQuote}
            actions={
                reviews.length > 0 ? (
                    <div className="flex items-center gap-2 rounded-xl border bg-background px-2.5 py-1.5">
                        <Stars rating={averageRating} />
                        <span className="text-xs font-semibold tabular-nums">
                            {averageRating.toFixed(1)}
                        </span>
                    </div>
                ) : undefined
            }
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
                <ul className="space-y-3">
                    {reviews.map(review => (
                        <li
                            key={review.id}
                            className="rounded-xl border bg-background p-3.5"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2.5">
                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground ring-1 ring-inset ring-border">
                                        <UserRound className="size-4" />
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
                                <Stars rating={review.rating} />
                            </div>
                            {review.comment ? (
                                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                                    {review.comment}
                                </p>
                            ) : null}
                        </li>
                    ))}
                </ul>
            )}
        </SectionCard>
    )
}
