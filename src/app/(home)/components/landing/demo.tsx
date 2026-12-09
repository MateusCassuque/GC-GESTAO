"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function FakeDashboard() {
    const [revenue, setRevenue] = useState(1200000)
    const [orders, setOrders] = useState(324)
    const [notifications, setNotifications] = useState<string[]>([])

    // simular crescimento
    useEffect(() => {
        const interval = setInterval(() => {
            setRevenue(prev => prev + Math.floor(Math.random() * 5000))
            setOrders(prev => prev + Math.floor(Math.random() * 3))
        }, 2000)

        return () => clearInterval(interval)
    }, [])

    // simular notificações
    useEffect(() => {
        const messages = [
            "Novo pedido recebido 🛒",
            "Pagamento confirmado 💰",
            "Novo cliente registrado 👤",
            "Transferência confirmada 💳"
        ]

        const interval = setInterval(() => {
            const random = messages[Math.floor(Math.random() * messages.length)]

            setNotifications(prev => [random, ...prev.slice(0, 2)])
        }, 3000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="grid md:grid-cols-3 gap-4">

            {/* METRICS */}
            <Card title="Receita" value={`Kz ${revenue.toLocaleString('pt-AO')}`} />
            <Card title="Pedidos" value={orders} />
            <Card title="Clientes" value="89" />

            {/* NOTIFICAÇÕES */}
            <div className="md:col-span-3 mt-6">
                <h3 className="mb-2 text-sm text-muted-foreground">
                    Atividade em tempo real
                </h3>

                <div className="space-y-2">
                    <AnimatePresence>
                        {notifications.map((note, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 40 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0 }}
                                className="p-3 rounded-xl bg-card/60 border backdrop-blur"
                            >
                                {note}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

        </div>
    )
}

function Card({ title, value }: any) {
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="p-6 rounded-2xl bg-card/60 backdrop-blur border"
        >
            <p className="text-sm text-muted-foreground">{title}</p>
            <h2 className="text-2xl font-bold mt-2">{value}</h2>
        </motion.div>
    )
}