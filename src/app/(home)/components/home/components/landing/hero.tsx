'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Box, Boxes, FileQuestion, Store } from 'lucide-react'
import FakeDashboard from '../demo'

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-24 pb-12 px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto space-y-6"
            >

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-7xl font-bold tracking-tight leading-tight"
                >
                    Crie sua
                    <span className="text-primary"> Loja Online e comece a Vender</span> todos os dias
                </motion.h1>

                <p className="sm:text-lg text-muted-foreground">
                    Tudo-Aqui é o sistema completo para vender em Angola — loja, clientes e gestão num só lugar.
                </p>

                <Button size="lg" className="text-lg px-8" asChild>
                    <Link href={'/cadastrar'}>
                        Criar Loja Grátis
                        <Store />
                    </Link>
                </Button>

                <div className="flex gap-4 justify-center">
                    <Button variant={'secondary'} asChild>
                        <Link href={'/store/products'}>
                            Produtos
                            <Boxes />
                        </Link>
                    </Button>

                    <Button variant="outline" asChild>
                        <Link href={'#comoFunciona'}>
                            Como funciona
                            <FileQuestion />
                        </Link>
                    </Button>
                </div>

                <p className="text-sm text-muted-foreground">
                    +100 empreendedores já começaram
                </p>
                <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-5xl mx-auto p-6 rounded-2xl border bg-background/60 backdrop-blur-xl shadow-2xl"
                >
                    <FakeDashboard />
                </motion.div>
            </motion.div>
        </section>
    )
}