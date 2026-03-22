"use client"

import { motion } from "framer-motion"

const steps = [
    { step: 1, title: "Criar conta", desc: "Cadastre-se rapidamente e configure sua loja." },
    { step: 2, title: "Selecionar plano", desc: "Escolha entre Free e Premium." },
    { step: 3, title: "Adicionar produtos", desc: "Suba produtos e serviços para venda." },
    { step: 4, title: "Receber pagamentos", desc: "Transações automáticas via Wallet." }
]

export default function HowItWorks() {
    return (
        <section className="py-24 px-6 bg-background/50">
            <div className="max-w-5xl mx-auto space-y-8">
                {steps.map((s, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="p-6 border-l-4 border-primary bg-card/40 backdrop-blur-xl rounded-l-xl"
                    >
                        <h3 className="text-xl font-bold">{s.title}</h3>
                        <p className="text-muted-foreground">{s.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}