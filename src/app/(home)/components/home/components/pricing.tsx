"use client"

import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"
import { useStore } from "@/store"
import { JsonValue } from "@prisma/client/runtime/library"
import { useEffect, useMemo, useState } from "react"

export interface IPlan {
    name: string
    id: string
    price: number
    maxProducts: number
    maxUsers: number
    features: JsonValue
    createdAt: Date
}

export default function Pricing({ isRegister, onSelect }: { isRegister?: boolean, onSelect?: (plan: IPlan) => void }) {
    const { plans, currentStore, currentStoreSlug, getPlans } = useStore()
    const [selected, setSelected] = useState(plans[2])

    useEffect(() => {
        getPlans()
    }, [getPlans])

    const filteredPlans = useMemo(() => {
        if (isRegister && currentStore?.id || currentStoreSlug?.id) {
            return plans.filter(e => e.name != 'Starter')

        } else return plans
    }, [plans, currentStore, currentStoreSlug,])

    if (!plans) return


    return (
        <section className={`${isRegister ? '' : 'py-24'} px-6`}>
            {isRegister ? null : <h2 className="text-4xl font-bold text-center mb-12">Planos</h2>}
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
                {filteredPlans?.map((plan, i) => (
                    <div
                        key={i}
                        className={`p-8 rounded-2xl border shadow ${selected?.id === plan?.id ? "border-primary shadow-xl scale-105" : "border-card"
                            } bg-card/50 backdrop-blur-xl`}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setSelected(plan)
                            onSelect?.(plan)
                        }}
                    >
                        {plan.name === 'Business' && <p className="text-sm text-primary mb-2">Mais popular</p>}
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                        <p className="mt-2 text-xl text-green-700 font-semibold">{formatCurrency(plan.price)}</p>
                        <div className="grid sm:grid-cols-2">
                            {Object.entries(plan?.features || {}).map(([chave, value]) => (
                                <p className="mt-2 text-muted-foreground">{chave}: <span className="font-bold">{value}</span></p>
                            ))}

                        </div>
                        {isRegister ? <Button className="mt-4 w-full" onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setSelected(plan)
                            onSelect?.(plan)
                        }}>Selecionar</Button> : null}
                    </div>
                ))}
            </div>
        </section>
    )
} 