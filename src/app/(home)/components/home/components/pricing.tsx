"use client"

import { Button } from "@/components/ui/button"

const plans = [
    { name: "Free", price: "0 Kz", commission: "15%", highlight: false },
    { name: "Premium", price: "12.000 Kz/ano", commission: "8%", highlight: true }
]

export default function Pricing() {
    return (
        <section className="py-24 px-6 bg-background/50">
            <h2 className="text-4xl font-bold text-center mb-12">Planos</h2>
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
                {plans.map((plan, i) => (
                    <div
                        key={i}
                        className={`p-8 rounded-2xl border ${plan.highlight ? "border-primary shadow-xl scale-105" : "border-card"
                            } bg-card/50 backdrop-blur-xl`}
                    >
                        {plan.highlight && <p className="text-sm text-primary mb-2">Mais popular</p>}
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                        <p className="mt-2 text-muted-foreground">{plan.price}</p>
                        <p className="mt-2 text-muted-foreground">Comissão: {plan.commission}</p>
                        <Button className="mt-4 w-full">Selecionar</Button>
                    </div>
                ))}
            </div>
        </section>
    )
}