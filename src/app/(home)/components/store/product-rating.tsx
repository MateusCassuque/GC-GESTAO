import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingProps {
    rating: number
    showValue?: boolean
    className?: string
}

export default function Rating({ rating, showValue = false, className }: RatingProps) {
    const safeRating = Number.isFinite(rating) ? Math.max(0, Math.min(5, rating)) : 0
    const rounded = Math.round(safeRating)

    return (
        <div
            className={cn("flex items-center gap-1.5", className)}
            aria-label={`Avaliação ${safeRating.toFixed(1)} de 5`}
        >
            <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={cn(
                            "size-4",
                            i < rounded
                                ? "fill-amber-400 text-amber-400"
                                : "fill-transparent text-muted-foreground/35"
                        )}
                    />
                ))}
            </span>

            {showValue ? (
                <span className="text-xs font-semibold tabular-nums text-foreground/80">
                    {safeRating.toFixed(1)}
                </span>
            ) : null}
        </div>
    )
}
