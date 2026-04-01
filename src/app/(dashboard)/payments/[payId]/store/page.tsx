"use client"

import Panding from "@/app/(dashboard)/perfil/components/pandingAlert"
import { LogoLoading } from "@/components/layout"
import { useParams } from "next/navigation"
import { usePayments } from "@/store/plan"
import { useEffect, useMemo } from "react"
import { useUserStore } from "@/store"


export default function PaymentStorePage() {
    const { payId } = useParams()
    const { fetchPaymentByStore, isLoading } = usePayments()
    const { currentUser } = useUserStore()

    const storeId = useMemo(() => {
        return payId?.toString() || ''
    }, [payId])

    useEffect(() => {
        fetchPaymentByStore(storeId)
    }, [storeId, currentUser])

    if (isLoading) return <LogoLoading />

    return (
        <div className="flex flex-wrap h-screen w-full items-center justify-center">
            <Panding />
        </div>
    )
}