'use client'

import { motion } from 'framer-motion'

const stores = ['Dza-Tudo', 'Sara Store', 'Kodeza', 'Casa Nova', 'Ndala Store']

const stats = [
    { value: '+120', label: 'lojas activas' },
    { value: '+8 500', label: 'encomendas processadas' },
    { value: '99,9%', label: 'disponibilidade' },
    { value: '4,9/5', label: 'satisfação dos lojistas' },
]

export function KShopSocial() {
    return (
        <section className="relative border-y border-border bg-muted/40">
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
                <p className="text-center text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground/80">
                    Lojas que já vendem com a KShop
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-80">
                    {stores.map((s, i) => (
                        <span
                            key={s}
                            className="text-lg font-semibold tracking-tight text-muted-foreground grayscale transition hover:text-foreground hover:grayscale-0"
                            style={{ opacity: 1 - i * 0.06 }}
                        >
                            {s}
                        </span>
                    ))}
                </div>
            </div>

            <div className="border-t border-border">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border sm:grid-cols-4">
                    {stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06, duration: 0.4 }}
                            className="bg-background px-5 py-8 text-center sm:py-10"
                        >
                            <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                {s.value}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
