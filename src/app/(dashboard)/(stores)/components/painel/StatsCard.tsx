import { motion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
    title: string
    value?: string | number
    trend?: string | number
    icon?: LucideIcon
    delay?: number
}

/** Lê o sinal de um trend tipo "+12%", "-3" ou "8" */
function parseTrend(trend?: string | number): number | null {
    if (trend === undefined || trend === null || trend === '') return null
    const n = parseFloat(String(trend).replace(/[^\d.,-]/g, '').replace(',', '.'))
    return Number.isNaN(n) ? null : n
}

export function StatsCard({ title, value, trend, icon: Icon, delay = 0 }: StatsCardProps) {
    const parsed = parseTrend(trend)
    const positive = parsed !== null && parsed >= 0

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="surface surface-hover group relative overflow-hidden rounded-2xl p-5"
        >
            {/* brilho subtil da marca */}
            <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

            {/* linha de acento no topo */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {title}
                    </p>

                    <div className="mt-2.5 truncate text-[1.75rem] font-semibold leading-none tracking-tight tabular-nums">
                        {value ?? '—'}
                    </div>
                </div>

                {Icon ? (
                    <span
                        className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-xl",
                            "bg-gradient-to-br from-primary/16 to-primary/5 text-primary",
                            "ring-1 ring-primary/10",
                            "transition-colors duration-300 group-hover:from-primary group-hover:to-primary group-hover:text-primary-foreground group-hover:ring-primary/40"
                        )}
                    >
                        <Icon className="size-[18px]" />
                    </span>
                ) : null}
            </div>

            {parsed !== null ? (
                <div className="relative mt-3.5 flex items-center gap-2">
                    <span
                        className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset",
                            positive
                                ? "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400"
                                : "bg-red-500/10 text-red-600 ring-red-500/20 dark:text-red-400"
                        )}
                    >
                        {positive ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
                        {trend}
                    </span>
                    <span className="truncate text-[11px] text-muted-foreground">
                        vs. período anterior
                    </span>
                </div>
            ) : null}
        </motion.div>
    )
}
