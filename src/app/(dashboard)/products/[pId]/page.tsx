'use client'
import { useParams, useRouter } from "next/navigation"
import { ViewProduct } from "../components/viewProdcut"
import StockMovementModal from "../components/StockMovementModal"
import { useStock, useUserStore } from "@/store"
import { useEffect } from "react"
import { LogoLoading } from "@/components/layout"
import { useStockMovement } from "@/store/stock/useStockModal"



export default function ProductIdPage() {
    const { pId } = useParams()
    const { currentProduct, loading, getProduct } = useStock()
    const { currentUser } = useUserStore()
    const { OpenModal, closeModal } = useStockMovement()
    const { back } = useRouter()

    useEffect(() => {
        getProduct(pId?.toString() || '')
    }, [pId, currentUser])


    useEffect(() => {
        OpenModal('VIEW', [], currentProduct)
    }, [pId, currentUser, loading])


    if (loading) return <LogoLoading />
    return (
        <>
            <div className="blur-xs p-6">
                <ViewProduct />
            </div>

            <StockMovementModal onClose={() => { back(); closeModal() }} />
        </>
    )
}