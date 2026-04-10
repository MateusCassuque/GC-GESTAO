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
        <div className="flex gap-6 flex-wrap h-screen w-full items-center justify-center">
            <Panding />

            {plan?.id ?
                <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <Card className={` relative h-full rounded-2xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 
                    border-primary shadow-lg scale-105 bg-background`} >

                        {/* BADGE */}

                        <div className={`absolute -top-3 left-1/2 -translate-x-1/2 ${active?'bg-primary':'bg-red-500'} text-white text-xs px-3 py-1 rounded-full`}>
                            {active ? 'Plano Activo' : currentStore?.subscriptions?.status}
                        </div>

                        <CardContent className="p-6 space-y-6">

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