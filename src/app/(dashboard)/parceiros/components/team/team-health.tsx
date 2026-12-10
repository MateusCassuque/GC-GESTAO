'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Activity, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatDateNotTime } from '@/lib/utils'
import type { IUser } from '@/types'
import { initials, roleMeta, statusMeta, timeAgo } from './team-meta'

interface TeamHealthProps {
    total: number
    active: number
    blocked: number
    banned: number
    completeProfiles: number
    newest?: IUser
    className?: string
}

function percent(part: number, total: number) {
    return total > 0 ? Math.min(100, (part / total) * 100) : 0
}

function HealthMetric({
    label,
    value,
    hint,
    progress,
    barClass,
    delay = 0,
}: {
    label: string
    value: string
    hint?: string
    progress: number
    barClass: string
    delay?: number
}) {
    return (
        <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-semibold tabular-nums">{value}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                    className={`h-full rounded-full ${barClass}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
                />
            </div>
            {hint ? <p className="text-[11px] text-muted-foreground">{hint}</p> : null}
        </div>
    )
}

export function TeamHealth({
    total,
    active,
    blocked,
    banned,
    completeProfiles,
    newest,
    className,
}: TeamHealthProps) {
    const activeRate = percent(active, total)
    const completeRate = percent(completeProfiles, total)

    const statuses = [
        { key: 'ACTIVO', count: active },
        { key: 'BLOQUEADO', count: blocked },
        { key: 'BANIDO', count: banned },
    ]

    return (
        <SectionCard
            title="Saúde da equipa"
            description="Atividade e qualidade dos perfis"
            icon={Activity}
            className={className}
            bodyClassName="space-y-4"
        >
            {total > 0 ? (
                <>
                    <div className="space-y-4">
                        <HealthMetric
                            label="Membros activos"
                            value={`${active}/${total}`}
                            hint={`${activeRate.toLocaleString('pt-PT', { maximumFractionDigits: 0 })}% da equipa tem acesso`}
                            progress={activeRate}
                            barClass="bg-emerald-500"
                        />

                        <HealthMetric
                            label="Perfis completos"
                            value={`${completeProfiles}/${total}`}
                            hint="Com telefone e endereço preenchidos"
                            progress={completeRate}
                            barClass="bg-sky-500"
                            delay={0.1}
                        />
                    </div>

                    <div className="hairline h-px" />

                    <div>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            Estado dos acessos
                        </p>
                        <div className="grid grid-cols-3 gap-2 text-center">
                            {statuses.map((item) => {
                                const meta = statusMeta(item.key)
                                return (
                                    <div
                                        key={item.key}
                                        className="rounded-xl border bg-muted/30 px-2 py-2.5"
                                    >
                                        <p className="text-lg font-semibold leading-none tabular-nums">
                                            {item.count}
                                        </p>
                                        <p className="mt-1.5 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                                            <span
                                                className={`size-1.5 rounded-full ${meta.dot}`}
                                            />
                                            {meta.label}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {newest ? (
                        <>
                            <div className="hairline h-px" />
                            <Link
                                href={`/parceiros/${newest.id}`}
                                className="group block rounded-xl border bg-muted/30 p-3 transition-colors hover:border-primary/30 hover:bg-muted/50"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                        Último a entrar
                                    </p>
                                    <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </div>

                                <div className="mt-2.5 flex items-center gap-2.5">
                                    <div
                                        className={`relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-[10px] font-semibold ring-1 ${roleMeta(newest.role).avatar}`}
                                    >
                                        {newest.image ? (
                                            <Image
                                                fill
                                                sizes="36px"
                                                alt={newest.name}
                                                src={newest.image}
                                                className="object-cover"
                                            />
                                        ) : (
                                            initials(newest.name)
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium">
                                            {newest.name}
                                        </p>
                                        <p className="truncate text-[11px] text-muted-foreground">
                                            {roleMeta(newest.role).label} ·{' '}
                                            {timeAgo(newest.createdAt)} ·{' '}
                                            {formatDateNotTime(newest.createdAt)}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </>
                    ) : null}
                </>
            ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <ShieldAlert className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Ainda sem membros
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Crie o primeiro membro para acompanhar a saúde da equipa.
                    </p>
                </div>
            )}

            {total > 0 && completeProfiles === total ? (
                <p className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="size-3.5" />
                    Todos os perfis estão completos.
                </p>
            ) : null}
        </SectionCard>
    )
}
