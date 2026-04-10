'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function StickyCtaMobile() {
    const [show, setShow] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY
            setShow(scrollY > 400) // aparece depois do hero
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 pb-4">
                    <div className=" bg-background/95 backdrop-blur-xl border rounded-2xl shadow-2xl p-3 flex items-center justify-between gap-3">

                        {/* TEXT */}
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold">
                                Comece seu negócio agora
                            </span>
                            <span className="text-xs text-muted-foreground">
                                Crie sua loja em minutos
                            </span>
                        </div>

                        {/* CTA BUTTON */}
                        <button className=" bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium  active:scale-95 transition whitespace-nowrap">
                            Começar grátis
                        </button>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}