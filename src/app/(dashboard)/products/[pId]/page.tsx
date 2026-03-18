'use client'
import { useParams, useRouter } from "next/navigation"
import { ViewProduct } from "../components/viewProdcut"
import StockMovementModal from "../components/StockMovementModal"
import { useStock, useUserStore } from "@/store"
import { useEffect } from "react"
import { LogoLoading } from "@/components/layout"
import { useStockMovement } from "@/store/stock/useStockModal"
import { formatCurrency } from "@/lib/utils"



export default function ProductIdPage() {
    const { pId } = useParams()
    const { currentProduct, loading, getProduct } = useStock()
    const { currentUser } = useUserStore()

    useEffect(() => {
        getProduct(pId?.toString() || '')
    }, [pId, currentUser])

    if (loading) return <LogoLoading />

    return (
        <div className="p-5">
            <div className="grid sm:grid-cols-2 gap-4 mb-15 overflow-auto">
                <div className="bg-card shadow-xl border flex flex-col gap-4 p-6 rounded-2xl">
                    <h3 className="text-lg font-bold">{`Produto`.toUpperCase()}</h3>

                    <p className=""> <strong>Nome:</strong> <span> {currentProduct?.name}</span> </p>
                    <p className=""> <strong className="">Categória:</strong> <span>{currentProduct?.category?.name || '-'}</span></p>
                    {currentProduct?.type ? <p className=""> <strong>Tipo:</strong> <span> {currentProduct.type}</span> </p> : undefined}
                    {currentProduct?.size ? <p className=""> <strong>Tamanho:</strong> <span> {currentProduct.size}</span> </p> : undefined}
                    {currentProduct?.color ? <p className=""> <strong>Cor:</strong> <span> {currentProduct.color}</span> </p> : undefined}
                </div>

                <div className="bg-border flex flex-col gap-4 p-6 rounded-2xl ">
                    <h3 className="text-lg font-bold">{`Stock`.toUpperCase()}</h3>

                    <p className="border-b border-white/45"> <strong>Qt em Stock:</strong> <span> {currentProduct?.stock}</span> </p>
                    <p className="border-b border-white/45"> <strong className="border-b border-white/45">Stock Médio:</strong> <span>{currentProduct?.middleStock}</span></p>
                    {currentProduct?.slowStock ? <p className="border-b border-white/45"> <strong> Stock Baixo:</strong> <span> {currentProduct.slowStock}</span> </p> : undefined}
                    {currentProduct?.price ? <p className="border-b border-white/45"> <strong>Preço:</strong> <span className="text-primary"> {formatCurrency(currentProduct.price)}</span> </p> : undefined}
                    {currentProduct?.price ? <p className="border-b border-white/45"> <strong className="border-b border-white/45"> Total Em Stock: </strong> <span className="text-green-700"> {formatCurrency(currentProduct.price * currentProduct.stock)}</span> </p> : undefined}
                </div>
            </div>

            <h3 className="text-lg font-bold">{`Lotes`.toUpperCase()}</h3>
            <div className="py-4 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentProduct?.lots?.map((lt) => {
                    const totalA = lt.stockHistories?.filter(e => e.type === 'IN' && e.reason === 'PRODUCT_ENTRY').reduce((acc, h) => acc + h.quantity, 0)
                    const totalV = lt.stockHistories?.filter(e => e.type === 'OUT' && e.reason === 'ORDER_CREATE').reduce((acc, h) => acc + h.quantity, 0)
                    const totalAt = lt.deliveryStocks?.reduce((acc, d) => acc + d.quantityRemaining, 0)
                    // console.log(lt.deliveryStocks)
                    return (
                        <div className="bg-primary/35 gap-2 py-2 px-6 rounded-2xl" key={lt.id}>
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
                                <span>Total Vendido: </span> <strong className="text-green-950">{totalV * -1} - {formatCurrency(currentProduct.price * (totalV * -1))}</strong>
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