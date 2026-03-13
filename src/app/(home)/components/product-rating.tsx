import { Star } from "lucide-react"

export default function Rating({ rating }: { rating: number }) {

    return (

        <div className="flex items-center gap-1">

            {Array.from({ length: 5 }).map((_, i) => (

                <Star
                    key={i}
                    className={`w-4 h-4 ${i < rating ? "text-yellow-500" : "text-gray-300"
                        }`}
                />

            ))}

        </div>

    )
}