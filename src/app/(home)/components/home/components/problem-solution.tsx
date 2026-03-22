"use client"

import { motion } from "framer-motion"

export default function ProblemSolution() {
    return (
        <section className="py-24 px-6 bg-background/50">
            <div className="max-w-5xl mx-auto space-y-12">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                >
                    <h2 className="text-4xl font-bold mb-4">O problema</h2>
                    <p className="text-lg text-muted-foreground">
                        Gestão dispersa, vendas manuais, falta de integração entre lojas e pagamentos…
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                >
                    <h2 className="text-4xl font-bold mb-4">Nossa solução</h2>
                    <p className="text-lg text-muted-foreground">
                        Uma plataforma unificada que integra ERP, Marketplace, Wallet e Analytics em tempo real.
                    </p>
                </motion.div>

            </div>
        </section>
    )
}