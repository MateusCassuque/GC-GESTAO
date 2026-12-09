'use client'
import { useParams, useRouter } from "next/navigation"
import { ViewProduct } from "../components/viewProdcut"
import StockMovementModal from "../components/StockMovementModal"
import { useStock, useUserStore } from "@/store"
import { useEffect } from "react"
import { LogoLoading, ShowImage } from "@/components/layout"
import { useStockMovement } from "@/store/stock/useStockModal"
import { formatCurrency } from "@/lib/utils"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImagePlus, PackagePlus, Pen, ArrowLeft, Package } from "lucide-react"
import { useImage } from "@/components/shared/useImage"
import { PageHeader } from "@/components/layout/PageHeader"
import Link from "next/link"



export default function ProductIdPage() {
    const { pId } = useParams()
    const { currentProduct, loading, getProduct } = useStock()
    const { currentUser } = useUserStore()
    const { OpenModal } = useStockMovement()
    const { OpenImage } = useImage()


    useEffect(() => {
        getProduct(pId?.toString() || '')
    }, [pId, currentUser])

    if (loading) return <LogoLoading />

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            {/* Cabeçalho */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <PageHeader
                    icon={Package}
                    title={`Produto #${pId?.toString().substring(0, 9)}`}
                    description="Detalhes e gestão do produto"
                    badge={
                        <Badge
                            variant={currentProduct?.isActive ? "default" : "destructive"}
                            className={`text-sm px-3 py-1`}
                        >
                            {currentProduct?.isActive ? 'Activo' : 'Desativado'}
                        </Badge>
                    }
                    actions={
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/products">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Voltar
                            </Link>
                        </Button>
                    }
                />
            </motion.div>

            <Card className="shadow-md rounded-2xl">
                <CardHeader>
                    <CardTitle>Informações do Produto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p className=""> <strong>Nome:</strong> <span> {currentProduct?.name}</span> </p>
                    <p className=""> <strong className="">Categória:</strong> <span>{currentProduct?.category?.name || '-'}</span></p>
                    {currentProduct?.type ? <p className=""> <strong>Tipo:</strong> <span> {currentProduct.type}</span> </p> : undefined}
                    {currentProduct?.size ? <p className=""> <strong>Tamanho:</strong> <span> {currentProduct.size}</span> </p> : undefined}
                    {currentProduct?.color ? <p className=""> <strong>Cor:</strong> <span> {currentProduct.color}</span> </p> : undefined}

                    {/* <div className="flex justify-end mt-10">
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                OpenModal('EDIT', [], currentProduct)
                            }}
                        >
                            <Pen className="w-4 h-4" />
                            Editar
                        </Button>
                    </div> */}
                </CardContent>
            </Card>

            <Card className="shadow-md rounded-2xl">
                <CardHeader>
                    <CardTitle>Informações de Stock</CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 text-sm">
                    <div className="flex flex-col gap-4">
                        <p className=""> <strong>Qt em Stock:</strong> <span> {currentProduct?.stock}</span> </p>
                        <p className=""> <strong className="">Stock Médio:</strong> <span>{currentProduct?.middleStock}</span></p>
                        {currentProduct?.slowStock ? <p className=""> <strong> Stock Baixo:</strong> <span> {currentProduct.slowStock}</span> </p> : undefined}
                        {currentProduct?.price ? <p className=""> <strong>Preço:</strong> <span className=""> {formatCurrency(currentProduct.price)}</span> </p> : undefined}
                        {currentProduct?.price ? <p className=""> <strong className=""> Total Em Stock: </strong> <span className="text-green-700"> {formatCurrency(currentProduct.price * currentProduct.stock)}</span> </p> : undefined}
                    </div>

                    <div className="flex justify-end mt-10">
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                OpenModal('AJUST', [], currentProduct)
                            }}
                        >
                            <PackagePlus className="w-4 h-4" />
                            Ajustar o Stock
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="shadow-md rounded-2xl">
                <CardHeader>
                    <CardTitle>Imagens do Produto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <motion.div
                        className="grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 space-y-10 sm:gap-6 mx-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >

                        {/* [{ id: 'dsads', fileId: 'hjgdsf', url: '/images/tudoAqui.png', position: 1 }, { id: 'dsads', fileId: 'hjgdsf', url: '/images/tudoAqui.png', position: 2 }] */}

                        {currentProduct?.productImages?.map(img => (
                            <div className="relative" key={img.id} onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                OpenImage(img.url, `${currentProduct?.name} - ${img.position}`)
                            }}>
                                <img
                                    key={img.fileId}
                                    className="not-sm:h-44 object-cover rounded-2xl shadow hover:shadow-none"
                                    src={img.url || '/images/tudoAqui.png'}
                                />
                                {/* {true && (
                                    <span className="absolute top-0 left-2 bg-red-500 text-white text-xs px-1 py-1 rounded">
                                        -{15}%
                                    </span>
                                )} */}
                            </div>
                        ))}

                    </motion.div>

                    <div className="flex justify-end">
                        <Button
                            variant="secondary"
                            className="flex items-center gap-2 mt-10"
                            onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                OpenModal('IMAGE', [], currentProduct)
                            }}
                        >
                            <ImagePlus className="w-4 h-4" />
                            Adicionar Imagens
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                    <CardTitle>Informações dos Lotes</CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 text-sm">
                    {currentProduct?.lots?.map((lt) => {
                        const totalA = lt.stockHistories?.filter(e => e.type === 'IN' && e.reason === 'PRODUCT_ENTRY').reduce((acc, h) => acc + h.quantity, 0)
                        const totalV = lt.stockHistories?.filter(e => e.type === 'OUT' && e.reason === 'ORDER_CREATE').reduce((acc, h) => acc + h.quantity, 0)
                        const totalAt = lt.deliveryStocks?.reduce((acc, d) => acc + d.quantityRemaining, 0)
                        // console.log(lt.deliveryStocks)
                        return (
                            <div className="bg-primary/7 gap-2 py-2 px-6 rounded-2xl" key={lt.id}>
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
                </CardContent>
            </Card>

            <StockMovementModal />
            <ShowImage />

        </div>
    )
}