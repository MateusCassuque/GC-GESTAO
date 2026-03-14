export default function StockInfo({ stock }: { stock: number }) {

    if (stock <= 0) {
        return <p className="text-red-500">Produto esgotado</p>
    }

    if (stock <= 5) {
        return (
            <p className="text-orange-500">
                Restam apenas {stock} unidades
            </p>
        )
    }

    return (
        <p className="text-green-600">
            Em estoque
        </p>
    )
}