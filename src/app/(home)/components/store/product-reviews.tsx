import Rating from "./product-rating";

export default function ProductReviews({ reviews }: { reviews: { rating: number, comment: string, id: string, userName: string }[] }) {

    return (

        <div className="space-y-6">

            <h2 className="text-2xl font-bold">
                Avaliações
            </h2>

            {reviews.map((r) => (

                <div key={r.id} className="border-b pb-4">

                    <div className="flex gap-1">
                        <p className="font-medium">{r.userName}</p> - 
                        <Rating rating={r.rating} />
                    </div>

                    <p className="text-sm mt-2">
                        {r.comment}
                    </p>

                </div>

            ))}

        </div>

    )
}
