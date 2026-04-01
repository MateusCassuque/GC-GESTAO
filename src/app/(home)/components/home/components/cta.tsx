"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function CTA() {
    return (
        <section className="py-24 px-6 bg-primary/20 text-center rounded-3xl mx-6">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold mb-6"
            >
                Comece agora e transforme seu negócio
            </motion.h2>
            <Button size="lg" asChild>
                <Link href={'/cadastrar'}>
                    Criar Conta Grátis
                </Link>
            </Button>
        </section>
    )
}