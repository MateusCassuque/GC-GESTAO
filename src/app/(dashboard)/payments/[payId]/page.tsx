"use client"

import { useEffect } from "react"
import { usePayments } from "@/store/plan"
import Panding from "../../perfil/components/pandingAlert"
import { useParams } from "next/navigation"
import { LogoLoading } from "@/components/layout"
import { useUserStore } from "@/store"



export default function PaymentIDPage() {
    const { fetchPaymentById, isLoading } = usePayments()
    const { currentUser } = useUserStore()
    const { payId, } = useParams()

    useEffect(() => {
        fetchPaymentById(payId?.toString() || '')
    }, [payId, currentUser])

    if (isLoading) return <LogoLoading />

    return (
        <div className="flex flex-wrap h-screen w-full items-center justify-center">
            <Panding />
        </div>
    )
}