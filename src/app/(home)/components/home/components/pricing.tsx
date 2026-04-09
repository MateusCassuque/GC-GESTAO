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
                        key={plan.id}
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
                        <div className="flex not-sm:flex-wrap items-center justify-between w-full">
                            <div className={`flex items-center justify-center  ${selected?.id === plan?.id ? 'bg-primary' : 'bg-card-foreground'} rounded-full  h-40 w-72 m-2`}>
                                <h3 className={`text-2xl ${selected?.id === plan?.id ? 'text-white' : 'text-card'} font-bold`}>{plan.name}</h3>
                            </div>

                            <div className="flex items-center justify-center flex-col">
                                <p className={`mt-2 text-2xl font-bold p-5 ${selected?.id === plan?.id ? 'text-shadow-primary text-shadow-xs' : ''} backdrop-blur-xl `}>{formatCurrency(plan.price)}</p>
                                <p className="flex items-center justify-center gap-1 text-sm flex-wrap w-full">
                                    {Object.entries(plan?.features || {}).map(([chave, value]) => (
                                        <>
                                            <span className="text-muted-foreground">{chave}: </span> &nbsp;
                                            <span className="font-bold">{value}</span>, &nbsp;
                                        </>
                                    ))}

                                </p>
                            </div>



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