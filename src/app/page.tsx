'use client'
import { Header } from "@/components/shared"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function HeroKodeza() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full h-screen  px-4 sm:px-6 bg-black overflow-hidden"
        >
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
            >
                <source src="/videos/kodeza-tech-bg.mp4" type="video/mp4" />
                <img
                    src="/videos/kodeza-bg.png"
                    alt="background"
                    className="w-full h-full object-cover"
                />
            </video>

            <Header onHero />

            <div className="flex items-center justify-center text-center h-screen">
                <div className="relative z-10 max-w-3xl text-white">
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        Tua Marca, teu site, nosso Código
                        {/* Kodeza – Agência Tech Premium */}
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-zinc-200">
                        Desenvolvemos produtos digitais modernos.
                        {/* com DNA angolano. */}
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" className="bg-green-500 hover:bg-transparent border-green-500 border hover:text-green-500 text-white text-base" asChild>
                            <Link href={'/service'}>
                                Explorar Serviços
                            </Link>
                        </Button>

                        <Button size="lg" variant="outline" className="text-black dark:text-white border-white hover:bg-white/10 hover:text-white" asChild>
                            <Link href={'/schedule'}>
                                Agendar Reunião
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
            {/* <FloatingButton /> */}
        </motion.section>
    )
}
