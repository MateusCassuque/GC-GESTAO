import Rating from "./product-rating";

export default function ProductReviews({ reviews }: { reviews: { rating: number, comment: string, id: string, userName: string }[] }) {

    return (

        <div className="space-y-4">

            <h2 className="text-2xl font-semibold tracking-tight">
                Avaliações
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
                {reviews.map((r) => (

                    <div key={r.id} className="rounded-2xl border border-border/70 bg-card/70 p-4 backdrop-blur-sm dark:border-white/[0.07] dark:bg-white/[0.03]">

                        <div className="flex flex-wrap items-center gap-2">
                            <p className="font-medium">{r.userName}</p>
                            <span className="text-muted-foreground">·</span>
                            <Rating rating={r.rating} />
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {r.comment}
                        </p>

                    </div>

                ))}
            </div>

        </div>

    )
}
