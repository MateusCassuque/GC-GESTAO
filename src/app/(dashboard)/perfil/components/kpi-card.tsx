'use client'

import { motion } from 'framer-motion'

interface KpiCardProps {
    label: string
    value?: string
    loading?: boolean
}

export default function KpiCard({ label, value, loading }: KpiCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border bg-card p-5 shadow-sm"
        >
            <span className="text-xs text-muted-foreground">{label}</span>
            <div className="mt-2 text-2xl font-semibold">
                {loading ? <div className="h-6 w-20 animate-pulse rounded bg-muted" /> : value}
            </div>
        </motion.div>
    )
}