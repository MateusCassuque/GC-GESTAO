import { MessageSquare } from "lucide-react"
import Rating from "./product-rating"

interface ProductReview {
    rating: number
    comment: string
    id: string
    userName: string
    createdAt?: Date | string
}

function formatReviewDate(value: Date | string | undefined) {
    if (!value) return null
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return null
    return new Intl.DateTimeFormat('pt-PT', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(date)
}

function getInitials(name: string | undefined) {
    const parts = (name ?? '').trim().split(/\s+/).filter(Boolean)
    if (parts.length === 0) return 'C'
    return parts
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('')
}

export default function ProductReviews({ reviews }: { reviews: ProductReview[] }) {
    const list = reviews ?? []
    const average =
        list.length > 0
            ? list.reduce((acc, review) => acc + (review.rating || 0), 0) / list.length
            : 0

    return (
        <section id="avaliacoes" className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Opiniões
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                        Avaliações dos clientes
                    </h2>
                </div>

                {list.length > 0 ? (
                    <div className="surface flex items-center gap-3 rounded-2xl px-4 py-2.5">
                        <span className="text-2xl font-bold tabular-nums text-foreground">
                            {average.toFixed(1)}
                        </span>
                        <div className="space-y-0.5">
                            <Rating rating={average} />
                            <p className="text-[11px] text-muted-foreground">
                                {list.length} avaliaç{list.length === 1 ? 'ão' : 'ões'}
                            </p>
                        </div>
                    </div>
                ) : null}
            </div>

            {list.length === 0 ? (
                <div className="surface flex flex-col items-center justify-center gap-2 rounded-2xl px-6 py-10 text-center">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                        <MessageSquare className="size-5" />
                    </span>
                    <p className="text-sm font-medium">Ainda não há avaliações</p>
                    <p className="max-w-sm text-xs text-muted-foreground">
                        Este produto ainda não recebeu avaliações de clientes.
                    </p>
                </div>
            ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                    {list.map((review) => {
                        const dateLabel = formatReviewDate(review.createdAt)
                        return (
                            <article
                                key={review.id}
                                className="surface rounded-2xl p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-1 ring-primary/15">
                                            {getInitials(review.userName)}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold">
                                                {review.userName || 'Cliente'}
                                            </p>
                                            {dateLabel ? (
                                                <p className="text-[11px] text-muted-foreground">
                                                    {dateLabel}
                                                </p>
                                            ) : null}
                                        </div>
                                    </div>
                                    <Rating rating={review.rating} />
                                </div>

                                {review.comment ? (
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                        {review.comment}
                                    </p>
                                ) : null}
                            </article>
                        )
                    })}
                </div>
            )}
        </section>
    )
}
