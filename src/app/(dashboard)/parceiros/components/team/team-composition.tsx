'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { PieChart as PieChartIcon, Users2 } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { roleMeta } from './team-meta'

export interface RoleSlice {
    role: string
    count: number
}

interface TeamCompositionProps {
    roles: RoleSlice[]
    className?: string
}

export function TeamComposition({ roles, className }: TeamCompositionProps) {
    const { series, total } = useMemo(() => {
        const rows = (roles ?? [])
            .filter((item) => item.count > 0)
            .map((item) => {
                const meta = roleMeta(item.role)
                return {
                    role: item.role,
                    label: meta.label,
                    color: meta.color,
                    value: item.count,
                }
            })
            .sort((a, b) => b.value - a.value)

        return {
            series: rows,
            total: rows.reduce((acc, row) => acc + row.value, 0),
        }
    }, [roles])

    return (
        <SectionCard
            title="Composição da equipa"
            description="Membros por função, sem contar clientes"
            icon={Users2}
            className={className}
            actions={
                total > 0 ? (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                        {total.toLocaleString('pt-PT')} membro{total === 1 ? '' : 's'}
                    </span>
                ) : null
            }
        >
            {series.length ? (
                <div className="grid items-center gap-5 sm:grid-cols-[200px_1fr]">
                    <div className="relative mx-auto h-52 w-full max-w-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Tooltip
                                    formatter={(value) => [
                                        `${(Number(value) || 0).toLocaleString('pt-PT')} membro${Number(value) === 1 ? '' : 's'}`,
                                        'Total',
                                    ]}
                                    contentStyle={{
                                        background: 'var(--card)',
                                        border: '1px solid var(--border)',
                                        borderRadius: 12,
                                        fontSize: 12,
                                        boxShadow: '0 8px 24px -12px rgb(0 0 0 / 0.35)',
                                    }}
                                    labelStyle={{ color: 'var(--muted-foreground)' }}
                                />
                                <Pie
                                    data={series}
                                    dataKey="value"
                                    nameKey="label"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={62}
                                    outerRadius={88}
                                    paddingAngle={3}
                                    cornerRadius={6}
                                    stroke="none"
                                    animationDuration={900}
                                >
                                    {series.map((entry) => (
                                        <Cell key={entry.role} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-semibold leading-none tabular-nums">
                                {total.toLocaleString('pt-PT')}
                            </span>
                            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                membros
                            </span>
                        </div>
                    </div>

                    <div className="space-y-1">
                        {series.map((entry, index) => {
                            const percent = total ? (entry.value / total) * 100 : 0
                            const meta = roleMeta(entry.role)
                            const Icon = meta.icon

                            return (
                                <motion.div
                                    key={entry.role}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.35, delay: index * 0.04 }}
                                    className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-muted/50"
                                >
                                    <span
                                        className="size-2 shrink-0 rounded-full"
                                        style={{ backgroundColor: entry.color }}
                                    />
                                    <Icon className="size-3.5 shrink-0 text-muted-foreground" />
                                    <span className="min-w-0 flex-1 truncate text-muted-foreground">
                                        {entry.label}
                                    </span>
                                    <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground/70">
                                        {percent.toLocaleString('pt-PT', {
                                            maximumFractionDigits: 0,
                                        })}
                                        %
                                    </span>
                                    <span className="min-w-6 shrink-0 text-right font-semibold tabular-nums">
                                        {entry.value}
                                    </span>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            ) : (
                <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <PieChartIcon className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Sem equipa registada
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Adicione gerentes, entregadores ou parceiros para ver a composição.
                    </p>
                </div>
            )}
        </SectionCard>
    )
}
