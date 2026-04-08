"use client"

import { motion } from "framer-motion"

const testimonials = [
    { name: "Ana Silva", text: "Melhor plataforma que já usei. Vendas subiram 50%!" },
    // { name: "João Pedro", text: "Wallet integrada é um sonho. Nunca foi tão fácil receber." },
    { name: "Maria Gomes", text: "Sistema premium com suporte incrível!" }
]

export default function Testimonials() {
    return (
        <section className="py-24 px-6">
            <h2 className="text-4xl font-bold text-center mb-12">O que nossos usuários dizem</h2>
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        className="p-6 rounded-2xl bg-card/50 backdrop-blur-xl border"
                    >
                        <p className="text-muted-foreground">"{t.text}"</p>
                        <h4 className="mt-4 font-bold">{t.name}</h4>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}