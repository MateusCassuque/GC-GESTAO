'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import {
    Store,
    Package,
    Layers,
    CreditCard,
    Bell,
    Truck,
    Boxes,
    ClipboardList,
    BarChart3,
    Smartphone,
    Users,
    FileText,
    MessageSquare
} from 'lucide-react'

const features = [
    {
        title: 'Loja online profissional',
        desc: 'Link próprio, identidade visual e catálogo completo',
        icon: Store
    },
    {
        title: 'Catálogo avançado',
        desc: 'Produtos com variantes, preços e múltiplas imagens',
        icon: Package
    },
    {
        title: 'Categorias organizadas',
        desc: 'Facilite a navegação dos seus clientes',
        icon: Layers
    },
    {
        title: 'Múltiplos pagamentos',
        desc: 'Transferência, entrega e métodos configuráveis',
        icon: CreditCard
    },
    {
        title: 'Notificações instantâneas',
        desc: 'Receba alertas de pedidos no telemóvel',
        icon: Bell
    },
    {
        title: 'Sistema de entregas',
        desc: 'Organize e acompanhe entregas facilmente',
        icon: Truck
    },
    {
        title: 'Controle de estoque',
        desc: 'Saiba o que tem disponível em tempo real',
        icon: Boxes
    },
    {
        title: 'Gestão de pedidos',
        desc: 'Acompanhe tudo do início à entrega',
        icon: ClipboardList
    },
    {
        title: 'Relatórios e estatísticas',
        desc: 'Dados claros para decisões melhores',
        icon: BarChart3
    },
    {
        title: 'App no telemóvel',
        desc: 'Instale e use como um aplicativo normal',
        icon: Smartphone
    },
    {
        title: 'Gestão de equipa',
        desc: 'Adicione membros e controle acessos',
        icon: Users
    },
    {
        title: 'Faturação e relatórios',
        desc: 'Emita faturas e exporte dados',
        icon: FileText
    },
    {
        title: 'Chat interno',
        desc: 'Comunique-se dentro da plataforma',
        icon: MessageSquare
    }
]

export default function ValueProposition() {
    return (
        <section className="py-24 px-6 bg-muted/30" id='comoFunciona'>
            <div className="max-w-6xl mx-auto space-y-16">

                {/* HEADER */}
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                        Um sistema completo para gerir e crescer o seu negócio
                    </h2>

                    <p className="text-muted-foreground">
                        Tudo foi pensado para ser simples, rápido e funcional — mesmo para iniciantes.
                    </p>
                </div>

                {/* GRID */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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

                {/* BOTTOM STATEMENT */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center max-w-2xl mx-auto pt-8"
                >
                    <p className="text-lg font-medium">
                        Tudo em um só lugar — simples de usar, poderoso para crescer.
                    </p>
                </motion.div>

            </div>
        </section>
    )
}