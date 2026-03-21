"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Wallet, Store, BarChart } from "lucide-react"

const features = [
    {
        icon: Wallet,
        title: "Wallet integrada",
        desc: "Gerencie receitas, comissões e saldos em tempo real."
    },
    {
        icon: Store,
        title: "Multi-lojas",
        desc: "Crie várias lojas e vendedores no mesmo sistema."
    },
    {
        icon: BarChart,
        title: "Analytics avançado",
        desc: "Decisões baseadas em dados."
    }
]

export default function Features() {
    return (
        <section className="py-24 px-6">
            <div className="grid md:grid-cols-3 gap-6">
                {features.map((feature, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                    >
                        <Card className="rounded-2xl">
                            <CardContent className="p-6">
                                <feature.icon className="mb-4 text-primary" />
                                <h3 className="text-xl font-semibold">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground mt-2">
                                    {feature.desc}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}