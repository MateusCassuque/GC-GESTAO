
import { IProduto } from "@/types"
import ProductCard from "./product-card"

export default function RelatedProducts({ products }: { products: IProduto[] }) {

    return (

        <div className="space-y-6">

            <h2 className="text-2xl font-bold mx-2">
                Produtos relacionados
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mx-2">

                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}

            </div>

        </div>

    )
}