'use client'


import { useStore } from "@/store"
import { motion } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

type Accent = 'blue' | 'green'

const accents: Record<Accent, { label: string, value: string, ring: string, glow: string }> = {
    blue: {
        label: 'text-blue-600 dark:text-blue-400',
        value: 'text-blue-600 dark:text-blue-400',
        ring: 'ring-blue-500/25',
        glow: 'bg-blue-500/10',
    },
    green: {
        label: 'text-emerald-600 dark:text-emerald-400',
        value: 'text-emerald-600 dark:text-emerald-400',
        ring: 'ring-emerald-500/25',
        glow: 'bg-emerald-500/10',
    },
}

export function TopPerformer({ title, name, value, accent = 'blue', quantity, image }: any) {
    const { currentStore } = useStore()
    const a = accents[(accent as Accent)] || accents.blue

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-md"
        >
            {/* brilho subtil de fundo */}
            <div className={cn('pointer-events-none absolute -right-16 -top-16 size-48 rounded-full blur-2xl', a.glow)} />

            <div className="relative flex items-center gap-4">
                <div className={cn('relative size-16 shrink-0 overflow-hidden rounded-2xl ring-2 sm:size-20', a.ring)}>
                    <Image
                        fill
                        alt={`foto de perfil de ${name}`}
                        src={image || currentStore?.logo || `/placeholder.png`}
                        className="object-cover"
                    />
                </div>

                <div className="min-w-0">
                    <p className={cn('text-[11px] font-semibold uppercase tracking-wider', a.label)}>{title}</p>
                    <h2 className="mt-1 truncate text-lg font-semibold">{name || '—'}</h2>

                    {quantity ? (
                        <p className="mt-0.5 text-sm text-muted-foreground">total: {quantity}</p>
                    ) : null}

                    <p className={cn('mt-2 text-2xl font-bold tabular-nums', a.value)}>{value}</p>
                </div>
            </div>
        </motion.div>
    )
}
