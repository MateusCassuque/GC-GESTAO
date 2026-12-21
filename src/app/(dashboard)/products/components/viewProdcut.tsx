'use client'

import { formatCurrency } from "@/lib/utils"
import { useCategories } from "@/store"
import { useStockMovement } from "@/store/stock/useStockModal"


export const ViewProduct: React.FC = () => {
    const { product } = useStockMovement()
    const { categories } = useCategories()

    return (
        <div className="">
            <div className="grid sm:grid-cols-2 gap-4 mb-15 overflow-auto">
                <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-xl sm:p-6">
                    <h3 className="text-lg font-bold">{`Produto`.toUpperCase()}</h3>

                    <p className=""> <strong>Nome:</strong> <span> {product?.name}</span> </p>
                    <p className=""> <strong className="">Categória:</strong> <span>{categories.find(c => c.id === product?.categoryId)?.name || '-'}</span></p>
                    {product?.type ? <p className=""> <strong>Tipo:</strong> <span> {product.type}</span> </p> : undefined}
                    {product?.size ? <p className=""> <strong>Tamanho:</strong> <span> {product.size}</span> </p> : undefined}
                    {product?.color ? <p className=""> <strong>Cor:</strong> <span> {product.color}</span> </p> : undefined}
                </div>

                <div className="bg-border flex flex-col gap-4 rounded-2xl p-4 sm:p-6">
                    <h3 className="text-lg font-bold">{`Stock`.toUpperCase()}</h3>

                    <p className="border-b border-white/45"> <strong>Qt em Stock:</strong> <span> {product?.stock}</span> </p>
                    <p className="border-b border-white/45"> <strong className="border-b border-white/45">Stock Médio:</strong> <span>{product?.middleStock}</span></p>
                    {product?.slowStock ? <p className="border-b border-white/45"> <strong> Stock Baixo:</strong> <span> {product.slowStock}</span> </p> : undefined}
                    {product?.price ? <p className="border-b border-white/45"> <strong>Preço:</strong> <span className="text-primary"> {formatCurrency(product.price)}</span> </p> : undefined}
                    {product?.price ? <p className="border-b border-white/45"> <strong className="border-b border-white/45"> Total Em Stock: </strong> <span className="text-green-700"> {formatCurrency(product.price * product.stock)}</span> </p> : undefined}
                </div>
            </div>

            <h3 className="text-lg font-bold">{`Lotes`.toUpperCase()}</h3>
            <div className="py-4 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {product?.lots?.map((lt) => {
                    const totalA = lt.stockHistories?.filter(e => e.type === 'IN' && e.reason === 'PRODUCT_ENTRY').reduce((acc, h) => acc + h.quantity, 0)
                    const totalV = lt.stockHistories?.filter(e => e.type === 'OUT' && e.reason === 'ORDER_CREATE').reduce((acc, h) => acc + h.quantity, 0)
                    const totalAt = lt.deliveryStocks?.reduce((acc, d) => acc + d.quantityRemaining, 0)
                    // console.log(lt.deliveryStocks)
                    return (
                        <div className="gap-2 rounded-2xl bg-primary/35 px-4 py-2 sm:px-6" key={lt.id}>
                            <p className="border-b border-white/25 p-1">
                                <span className="">Lot:</span> <strong className="">#{lt.id.substring(0, 7)}</strong>
                            </p>

                            <p className="border-b border-white/25 p-1">
                                <span className="">Total até agora: </span> <strong className="">{totalA}</strong>
                            </p>

                            <p className="border-b border-white/25 p-1">
                                <span className="">Qt Actual: </span> <strong className="">{lt.quantity}</strong>
                            </p>

                            <p className="border-b border-white/25 p-1">
                                <span className="">Custo Unitário: </span> <strong className="">{formatCurrency(lt.unitCost)}</strong>
                            </p>

                            <p className="border-b border-white/25 p-1">
                                <span>Custo Total: </span> <strong className="text-red-950">{formatCurrency(lt.unitCost * totalA)}</strong>
                            </p>

                            <p className="border-b border-white/25 p-1">
                                <span>Total Vendido: </span> <strong className="text-green-950">{totalV * -1} - {formatCurrency(product.price * (totalV * -1))}</strong>
                            </p>

                            <p className="border-b border-white/25 p-1">
                                <span>Total Com Entregadores: </span> <strong className="text-red-950">{totalAt}</strong>
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}