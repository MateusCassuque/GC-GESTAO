'use client'

import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
const probles = [
    {
        title: 'Sem loja online'
    },
    {
        title: 'Gestão dispersa',
    },
    {
        title: 'Vendas manuais',
    },
    {
        title: 'Perda de clientes todos os dias',
    },
    {
        title: 'Sem organização de pedidos',
    },
    {
        title: 'Falta de integração entre lojas',
    }
]

export default function Problem() {
    return (
        <section className="py-20 px-6 text-center bg-muted/40">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="max-w-5xl mx-auto space-y-6"
            >
                <h2 className="text-3xl font-bold">
                    Enquanto você está parado… outros estão vendendo
                </h2>
                <p className="font-semibold text-lg text-muted-foreground">
                    Se não entrar no digital agora… vai ficar para trás.
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                    {probles.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <Card className="rounded-2xl shadow-lg">
                                <CardContent className="space-y-3">
                                    {/* ICON */}
                                    <div
                                        className="flex items-center gap-2"
                                    >
                                        <X className="text-red-500 w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 
                                    transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110" />
                                        {/* TITLE */}
                                        <h3 className="text-lg font-semibold">
                                            {item.title}
                                        </h3>
                                    </div>

                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}