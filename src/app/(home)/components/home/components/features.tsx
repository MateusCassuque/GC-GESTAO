"use client"

import { motion } from "framer-motion"

const features = [
    "Pagamentos integrados",
    "Multi-vendedores",
    "Analytics inteligente",
    "Automação completa",
    "Suporte premium",
    "Relatórios avançados"
]

export default function Features() {
    return (
        <section className="py-24 px-6">
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {features.map((feat, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.03 }}
                        className="p-6 rounded-2xl bg-card/50 backdrop-blur-xl border transition"
                    >
                        <h3 className="text-xl font-semibold">{feat}</h3>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}