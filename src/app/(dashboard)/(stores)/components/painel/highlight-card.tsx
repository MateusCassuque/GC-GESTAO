'use client'

import type { LucideIcon } from 'lucide-react'
import { Bike, Crown, UserRound } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useStore } from '@/store'
import { cn } from '@/lib/utils'

type HighlightKind = 'seller' | 'delivery' | 'customer'

interface HighlightCardProps {
    kind: HighlightKind
    title: string
    name?: string | null
    value: string
    meta?: string
    image?: string | null
    delay?: number
}

const KIND_META: Record<
    HighlightKind,
    {
        icon: LucideIcon
        accentText: string
        ring: string
        glow: string
        badge: string
        gradient: string
    }
> = {
    seller: {
        icon: Crown,
        accentText: 'text-amber-600 dark:text-amber-400',
        ring: 'ring-amber-500/30',
        glow: 'bg-amber-500/15',
        badge: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        gradient: 'from-amber-500/10',
    },
    delivery: {
        icon: Bike,
        accentText: 'text-sky-600 dark:text-sky-400',
        ring: 'ring-sky-500/30',
        glow: 'bg-sky-500/15',
        badge: 'bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        gradient: 'from-sky-500/10',
    },
    customer: {
        icon: UserRound,
        accentText: 'text-violet-600 dark:text-violet-400',
        ring: 'ring-violet-500/30',
        glow: 'bg-violet-500/15',
        badge: 'bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        gradient: 'from-violet-500/10',
    },
}

export function HighlightCard({
    kind,
    title,
    name,
    value,
    meta,
    image,
    delay = 0,
}: HighlightCardProps) {
    const { currentStore } = useStore()
    const meta_ = KIND_META[kind]
    const Icon = meta_.icon
    const hasName = Boolean(name)

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className={cn(
                'surface surface-hover relative overflow-hidden rounded-2xl bg-gradient-to-br to-card p-5',
                meta_.gradient
            )}
        >
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none absolute -right-14 -top-14 size-40 rounded-full blur-3xl',
                    meta_.glow
                )}
            />
            <Icon
                aria-hidden
                className={cn(
                    'pointer-events-none absolute -right-2 -top-2 size-20 opacity-[0.06]',
                    meta_.accentText
                )}
                strokeWidth={1.2}
            />

            <div className="relative flex items-center gap-4">
                <div
                    className={cn(
                        'relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-muted ring-2 sm:size-16',
                        meta_.ring
                    )}
                >
                    {hasName ? (
                        <Image
                            fill
                            sizes="64px"
                            alt={`Foto de ${name}`}
                            src={image || currentStore?.logo || '/placeholder.png'}
                            className="object-cover"
                        />
                    ) : (
                        <Icon className={cn('size-6', meta_.accentText)} />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <span
                        className={cn(
                            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ring-inset',
                            meta_.badge
                        )}
                    >
                        <Icon className="size-3" />
                        {title}
                    </span>

                    <h3 className="mt-1.5 truncate text-base font-semibold leading-tight">
                        {name || 'Sem dados ainda'}
                    </h3>

                    <p
                        className={cn(
                            'mt-0.5 truncate text-lg font-semibold tabular-nums',
                            hasName ? meta_.accentText : 'text-muted-foreground'
                        )}
                    >
                        {hasName ? value : '—'}
                    </p>

                    {meta && hasName ? (
                        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{meta}</p>
                    ) : null}
                </div>
            </div>
        </motion.div>
    )
}
