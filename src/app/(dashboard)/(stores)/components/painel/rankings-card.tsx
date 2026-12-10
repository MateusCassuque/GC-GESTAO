'use client'

import { useMemo } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Bike, Trophy, UserRound, Users } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency, cn } from '@/lib/utils'
import { roleMeta } from './chart-utils'

export interface RankingPerson {
    id: string
    name: string
    value: number
    image?: string | null
}

export interface TeamRole {
    role: string
    count: number
}

interface RankingsCardProps {
    deliverers?: RankingPerson[]
    customers?: RankingPerson[]
    team?: TeamRole[]
    className?: string
}

const RANK_STYLES = [
    'bg-amber-500/15 text-amber-600 ring-amber-500/25 dark:text-amber-400',
    'bg-slate-400/15 text-slate-500 ring-slate-400/25 dark:text-slate-300',
    'bg-orange-500/15 text-orange-600 ring-orange-500/25 dark:text-orange-400',
]

function initials(name?: string) {
    if (!name) return '?'
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (!parts.length) return '?'
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function EmptyList({ label }: { label: string }) {
    return (
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed py-10 text-center">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-xs text-muted-foreground/70">Ainda não há dados suficientes.</p>
        </div>
    )
}

export function RankingsCard({
    deliverers = [],
    customers = [],
    team = [],
    className,
}: RankingsCardProps) {
    const teamTotal = useMemo(
        () => team.reduce((acc, role) => acc + role.count, 0),
        [team]
    )
    const maxRole = Math.max(...team.map((role) => role.count), 1)

    return (
        <SectionCard
            title="Rankings"
            description="Quem mais contribui para o negócio"
            icon={Trophy}
            className={className}
        >
            <Tabs defaultValue="entregadores" className="gap-4">
                <TabsList className="w-full">
                    <TabsTrigger value="entregadores" className="gap-1.5 text-xs">
                        <Bike className="size-3.5" />
                        Entregadores
                    </TabsTrigger>
                    <TabsTrigger value="clientes" className="gap-1.5 text-xs">
                        <UserRound className="size-3.5" />
                        Clientes
                    </TabsTrigger>
                    <TabsTrigger value="equipa" className="gap-1.5 text-xs">
                        <Users className="size-3.5" />
                        Equipa
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="entregadores" className="mt-0 space-y-1">
                    {deliverers.length ? (
                        deliverers.slice(0, 5).map((person, index) => (
                            <RankRow
                                key={person.id}
                                index={index}
                                name={person.name}
                                image={person.image}
                                value={`${person.value.toLocaleString('pt-PT')} entregas`}
                                sublabel="Entregas concluídas"
                            />
                        ))
                    ) : (
                        <EmptyList label="Sem entregas concluídas" />
                    )}
                </TabsContent>

                <TabsContent value="clientes" className="mt-0 space-y-1">
                    {customers.length ? (
                        customers.slice(0, 5).map((person, index) => (
                            <RankRow
                                key={person.id}
                                index={index}
                                name={person.name}
                                value={formatCurrency(person.value)}
                                sublabel="Total gasto"
                            />
                        ))
                    ) : (
                        <EmptyList label="Sem clientes com compras" />
                    )}
                </TabsContent>

                <TabsContent value="equipa" className="mt-0 space-y-3">
                    {team.length ? (
                        <>
                            <div className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2 text-xs">
                                <span className="text-muted-foreground">Total na equipa</span>
                                <span className="font-semibold tabular-nums">{teamTotal}</span>
                            </div>

                            {team.map((role) => {
                                const meta = roleMeta(role.role)
                                const percent = Math.min(100, (role.count / maxRole) * 100)

                                return (
                                    <div key={role.role}>
                                        <div className="flex items-center justify-between gap-3 text-sm">
                                            <span className="flex min-w-0 items-center gap-2">
                                                <span
                                                    className="size-2 shrink-0 rounded-full"
                                                    style={{ backgroundColor: meta.color }}
                                                />
                                                <span className="truncate">{meta.label}</span>
                                            </span>
                                            <span className="shrink-0 font-semibold tabular-nums">
                                                {role.count}
                                            </span>
                                        </div>
                                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                                            <motion.div
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: meta.color }}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${percent}%` }}
                                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </>
                    ) : (
                        <EmptyList label="Sem utilizadores registados" />
                    )}
                </TabsContent>
            </Tabs>
        </SectionCard>
    )
}

function RankRow({
    index,
    name,
    image,
    value,
    sublabel,
}: {
    index: number
    name: string
    image?: string | null
    value: string
    sublabel: string
}) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            className="flex items-center gap-3 rounded-xl px-1 py-1.5 transition-colors hover:bg-muted/40"
        >
            <span
                className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold ring-1 ring-inset',
                    RANK_STYLES[index] ?? 'bg-muted text-muted-foreground ring-border'
                )}
            >
                {index + 1}
            </span>

            <div className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">
                {image ? (
                    <Image fill sizes="32px" alt={name} src={image} className="object-cover" />
                ) : (
                    initials(name)
                )}
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{name}</p>
                <p className="truncate text-[11px] text-muted-foreground">{sublabel}</p>
            </div>

            <span className="shrink-0 text-sm font-semibold tabular-nums">{value}</span>
        </motion.div>
    )
}
