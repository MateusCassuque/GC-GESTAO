'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useStore } from '@/store'
import { useEffect, useMemo, useState } from 'react'
import { formatCurrency } from '@/lib/utils'
import { JsonValue } from '@prisma/client/runtime/library'
import { useRouter, usePathname } from 'next/navigation'

export interface IPlan {
    name: string
    id: string
    price: number
    maxProducts: number
    maxUsers: number
    features: JsonValue
    highlight: boolean | null
    desc: string | null
    cta: string | null
    comissao: number | null
    createdAt: Date
}

export default function Pricing({ isRegister, isLand, onSelect }: { isRegister?: boolean, isLand?: boolean, onSelect?: (plan: IPlan) => void }) {
    const { plans, currentStore, currentStoreSlug, getPlans } = useStore()
    const [selected, setSelected] = useState(plans[2])
    const path = usePathname()
    const register = path.startsWith('/perfil')

    const { push } = useRouter()
    useEffect(() => {
        getPlans()
    }, [getPlans])

    const filteredPlans = useMemo(() => {
        if (isRegister && currentStore?.id || currentStoreSlug?.id) {
            return plans.filter(e => e.name != 'Starter')

        } else return plans
    }, [plans, currentStore, currentStoreSlug,])

    if (!plans) return

    useEffect(() => {
        if (plans.length) {
            const plan = plans.find(e => e.highlight)
            if (plan) setSelected(plan)
        }
    }, [plans])

    return (
        <section className="py-28 px-6 bg-muted/30">
            <div className="max-w-[1500] mx-auto space-y-14">

                {/* HEADER */}
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Escolha o plano ideal para o seu negócio
                    </h2>

                    <p className="text-muted-foreground">
                        Comece simples e evolua conforme o seu negócio cresce — sem complicação.
                    </p>
                </div>

                {/* PRICING GRID */}
                <div className={`grid ${register ? 'md:grid-cols-2' : 'md:grid-cols-4'} gap-6 items-stretch`}>

                    {filteredPlans?.map((plan, i) => {
                        const features: string[] = plan?.features as string[] || []
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className={` relative h-full rounded-2xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 
                                    ${selected?.id === plan?.id ? 'border-primary shadow-lg scale-105 bg-background' : 'bg-background'}`} >

                                    {/* BADGE */}
                                    {plan.highlight && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-3 py-1 rounded-full">
                                            Mais popular
                                        </div>
                                    )}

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
                                        {features.length ? <div className="space-y-3">
                                            {features.map((f, idx) => (
                                                <div key={idx} className="flex items-start gap-2 text-sm">
                                                    <Check className="w-4 h-4 text-primary mt-0.5" />
                                                    <span>{f}</span>
                                                </div>
                                            ))}
                                        </div> : null}

                                        {/* CTA */}
                                        <button
                                            className={`w-full py-2.5 rounded-xl font-medium transition-all duration-300 ${selected?.id === plan?.id
                                                ? 'bg-primary text-white hover:opacity-90' : 'bg-muted hover:bg-muted/70'}`} onClick={(e) => {
                                                    e.stopPropagation()
                                                    e.preventDefault()
                                                    setSelected(plan)
                                                    onSelect?.(plan)
                                                    if (isLand) push('/cadastrar')
                                                }}>
                                            {plan.cta}
                                        </button>

                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}

                </div>

                {/* FOOTNOTE */}
                <div className="text-center text-sm text-muted-foreground">
                    Sem taxas escondidas • Cancele quando quiser • Suporte incluído
                </div>

            </div>
        </section>
    )
}