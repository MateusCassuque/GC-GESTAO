'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function KShopStickyCta() {
    const [show, setShow] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            const nearBottom =
                window.innerHeight + window.scrollY >= document.body.scrollHeight - 520
            setShow(window.scrollY > 620 && !nearBottom)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <AnimatePresence>
            {show ? (
                <motion.div
                    initial={{ y: 90, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 90, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-x-4 bottom-4 z-40 lg:hidden"
                >
                    <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-[#070c19]/95 p-2.5 pl-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                        <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-white">Crie a sua loja grátis</p>
                            <p className="text-[10px] text-slate-400">Sem cartão · Pronto em 5 minutos</p>
                        </div>
                        <Link
                            href="/cadastrar"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-2.5 text-xs font-semibold text-[#03101f]"
                        >
                            Começar
                            <ArrowRight className="size-3.5" />
                        </Link>
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    )
}
