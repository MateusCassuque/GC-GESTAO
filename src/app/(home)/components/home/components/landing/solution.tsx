'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { BarChart3, ClipboardList, Layers, Plus, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
    {
        title: 'Crie sua loja',
        desc: 'Catálogo online + Gestão integrado',
        icon: Store
    },
    {
        title: 'Receba pedidos',
        desc: 'Organize vendas facilmente',
        icon: ClipboardList
    },
    {
        title: 'Controle tudo',
        desc: 'Clientes, produtos e relatórios',
        icon: BarChart3
    },
    {
        title: 'Plataforma unificada',
        desc: 'integra ERP, Marketplace e Analytics em tempo real',
        icon: Layers

    },
]

export default function Solution() {
    return (
        <section className="py-24 px-6 mx-auto">
            <div className="max-w-7xl mx-auto text-center space-y-12">
                <h2 className="text-2xl font-bold">
                    Tudo que você precisa para vender online
                </h2>

                <div className="grid md:grid-cols-4 gap-4">
                    {features.map((item, i) => {
                        const Icon = item.icon

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.04 }}
                                viewport={{ once: true }}
                            >
                                <Card
                                    className="
                                        group h-full rounded-2xl border
                                        transition-all duration-300
                                        hover:shadow-xl hover:-translate-y-1
                                        cursor-pointer
                                      "
                                >
                                    <CardContent className="p-6 space-y-4">

                                        {/* ICON */}
                                        <div
                                            className="
                                            w-12 h-12 flex items-center justify-center
                                            rounded-xl bg-primary/10
                                            transition-all duration-300
                                            group-hover:bg-primary/20 group-hover:scale-110
                                          "
                                        >
                                            <Icon className="w-6 h-6 text-primary" />
                                        </div>

                                        {/* TITLE */}
                                        <h3 className="text-lg font-semibold">
                                            {item.title}
                                        </h3>

                                        {/* DESC */}
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {item.desc}
                                        </p>

                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
                {/* <div className="flex items-center justify-center">
                    <Button size="lg" className="mt-8">
                        Criar minha loja agora
                        <Plus/>
                    </Button>
                </div> */}
            </div>
        </section>
    )
}