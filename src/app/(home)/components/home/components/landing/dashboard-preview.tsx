'use client'

import { motion } from 'framer-motion'
import {
    BarChart3,
    ShoppingCart,
    Users,
    Package
} from 'lucide-react'

export default function DashboardPreview() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-6xl mx-auto space-y-16">

                {/* HEADER */}
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                        Controle total do seu negócio em um único painel
                    </h2>

                    <p className="text-muted-foreground">
                        Acompanhe vendas, pedidos, clientes e desempenho em tempo real — de forma simples e organizada.
                    </p>
                </div>

                {/* DASHBOARD MOCK */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="
            relative rounded-3xl border bg-background
            shadow-2xl p-6 md:p-10
            overflow-hidden
          "
                >

                    {/* GRID */}
                    <div className="grid lg:grid-cols-3 gap-6">

                        {/* LEFT SIDE */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* STATS */}
                            <div className="grid sm:grid-cols-3 gap-4">
                                <StatCard
                                    icon={BarChart3}
                                    label="Vendas"
                                    value="Kz 1.2M"
                                />
                                <StatCard
                                    icon={ShoppingCart}
                                    label="Pedidos"
                                    value="320"
                                />
                                <StatCard
                                    icon={Users}
                                    label="Clientes"
                                    value="89"
                                />
                            </div>

                            {/* CHART MOCK */}
                            <div className="h-48 rounded-2xl bg-muted/40 flex items-end gap-2 p-4">
                                {[40, 60, 30, 80, 55, 70, 90].map((h, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 bg-primary/60 rounded-md"
                                        style={{ height: `${h}%` }}
                                    />
                                ))}
                            </div>

                            {/* ORDERS */}
                            <div className="space-y-3">
                                <OrderItem name="Sapato Nike" status="Entregue" />
                                <OrderItem name="Vestido Floral" status="Em entrega" />
                                <OrderItem name="Relógio Premium" status="Processando" />
                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div className="space-y-6">

                            {/* STOCK */}
                            <div className="p-4 rounded-2xl bg-muted/40 space-y-3">
                                <h4 className="font-semibold flex items-center gap-2">
                                    <Package size={16} />
                                    Estoque
                                </h4>

                                <StockItem name="T-shirt Preta" qty="12 restantes" />
                                <StockItem name="Tênis Branco" qty="Baixo estoque" />
                                <StockItem name="Boné" qty="32 disponíveis" />
                            </div>

                            {/* ACTIVITY */}
                            <div className="p-4 rounded-2xl bg-muted/40 space-y-3">
                                <h4 className="font-semibold">
                                    Atividade recente
                                </h4>

                                <p className="text-sm text-muted-foreground">
                                    Novo pedido recebido
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Cliente registado
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Produto atualizado
                                </p>
                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>
        </section>
    )
}

/* COMPONENTES AUXILIARES */

function StatCard({ icon: Icon, label, value }: any) {
    return (
        <div className="
      p-4 rounded-xl bg-muted/40
      flex flex-col gap-2
      hover:bg-muted/60 transition
    ">
            <Icon className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">
                {label}
            </span>
            <span className="text-lg font-bold">
                {value}
            </span>
        </div>
    )
}

function OrderItem({ name, status }: any) {
    return (
        <div className="
      flex items-center justify-between
      p-3 rounded-xl bg-muted/40
      hover:bg-muted/60 transition
    ">
            <span className="text-sm font-medium">
                {name}
            </span>

            <span className="text-xs text-muted-foreground">
                {status}
            </span>
        </div>
    )
}

function StockItem({ name, qty }: any) {
    return (
        <div className="flex justify-between text-sm">
            <span>{name}</span>
            <span className="text-muted-foreground">{qty}</span>
        </div>
    )
}