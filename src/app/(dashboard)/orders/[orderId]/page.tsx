'use client'
import { useOrderModal } from "@/store/orderModalStore";
import { OrderModal } from "../components/OrderModal/OrderModal";
import { useOrderStore } from "@/store";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { LogoLoading } from "@/components/layout";


export default function OrderIdPage() {
    const { orderId } = useParams()
    const { fetchOrderById, isLoading, currentOrder } = useOrderStore()
    const { openViewModal,closeModal } = useOrderModal()
const {back}=useRouter()

    useEffect(() => {
        if (orderId) {
            fetchOrderById(orderId.toString())
        }
    }, [orderId])

    useEffect(() => {
        if (currentOrder) openViewModal(currentOrder)
    }, [currentOrder, isLoading])


    if (isLoading) return <LogoLoading />

    return (
        <div className="">
            <OrderModal onClose={() => { back(); closeModal ()}} />
        </div>
    )
}