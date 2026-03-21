"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import FakeDashboard from "./demo"
import RealtimeChart from "./footer"
import Link from "next/link"

export default function Hero() {
    return (
        <>
            <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-orange-500/20 blur-3xl" />
            <section className="relative py-32 px-6 text-center overflow-hidden">

                {/* background glow */}

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight"
                >
                    O futuro do
                    <span className="text-primary"> comércio digital</span> em Angola
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
                >
                    Gere, venda e escale o seu negócio com uma plataforma moderna,
                    feita para o mercado africano.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 flex justify-center gap-4"
                >
                    <Button size="lg" asChild className=""><Link href={'/entrar'}>Começar Agora</Link></Button>
                    <Button size="lg" variant="outline" asChild><Link href={'/store/products'}>Ver Productos</Link></Button>
                </motion.div>
            </section>

            <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-20 max-w-5xl mx-auto p-6 rounded-2xl border bg-background/60 backdrop-blur-xl shadow-2xl"
            >
                <FakeDashboard />
            </motion.div>

            <div className="col-span-3 p-6 rounded-2xl bg-card/60 border backdrop-blur my-10">
                <p className="text-sm text-muted-foreground mb-4">
                    Crescimento de receita
                </p>

                <RealtimeChart />
            </div>
        </>
    )
}