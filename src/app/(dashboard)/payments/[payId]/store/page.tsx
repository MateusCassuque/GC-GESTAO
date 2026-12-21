"use client"

import Panding from "@/app/(dashboard)/perfil/components/pandingAlert"
import { LogoLoading } from "@/components/layout"
import { useParams } from "next/navigation"
import { usePayments } from "@/store/plan"
import { useEffect, useMemo } from "react"
import { useStore, useUserStore } from "@/store"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { Check } from "lucide-react"


export default function PaymentStorePage() {
    const { payId } = useParams()
    const { fetchPaymentByStore, isLoading, currentPayment } = usePayments()
    const { currentUser } = useUserStore()
    const { currentStore } = useStore()
    const features: string[] = currentStore?.subscriptions?.plan?.features as string[] || []
    const plan = currentStore?.subscriptions?.plan
    const active = currentStore?.subscriptions?.status === 'ACTIVE'

    const storeId = useMemo(() => {
        return payId?.toString() || ''
    }, [payId])

    useEffect(() => {
        fetchPaymentByStore(storeId)
    }, [storeId, currentUser])

    if (isLoading) return <LogoLoading />

    return (
        <div className="flex min-h-dvh w-full flex-wrap items-center justify-center gap-4 p-4 sm:gap-6 sm:p-6">
            <Panding />

            {plan?.id ?
                <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full min-w-0 max-w-md"
                >
                    <Card className={`relative h-full w-full min-w-0 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl
                    border-primary bg-background shadow-lg sm:scale-[1.02]`} >

                        {/* BADGE */}

                        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 ${active?'bg-primary':'bg-red-500'} text-white text-xs px-3 py-1 rounded-full`}>
                            {active ? 'Plano Activo' : currentStore?.subscriptions?.status}
                        </div>

                        <CardContent className="space-y-6 p-4 sm:p-6">

                            {/* TITLE */}
                            <div className="space-y-2 text-center">
                                <h3 className="text-xl font-bold">{plan.name}</h3>
                                <p className="text-sm text-muted-foreground">{plan.desc}</p>
                            </div>

                            {/* PRICE */}
                            <div className="text-center">
                                <div className="text-3xl font-bold">
                                    {plan.price === 0 ? 'Grátis' : formatCurrency(plan.price)}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    / mês
                                </p>
                            </div>

                            {/* FEATURES */}
                            <div className="space-y-3">
                                {features?.map((f, idx) => (
                                    <div key={idx} className="flex items-start gap-2 text-sm">
                                        <Check className="w-4 h-4 text-primary mt-0.5" />
                                        <span>{f}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
                : null}
        </div>
    )
}