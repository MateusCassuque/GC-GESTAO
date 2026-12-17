'use client'

import {
    Check,
    FileText,
    ShieldCheck,
    Store,
    UserRound,
    type LucideIcon,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatDate } from '@/lib/utils'
import type { IUser } from '@/types'
import { roleMeta, statusMeta, timeAgo } from '../../components/team/team-meta'
import { isTemporaryEmail, roleGuide } from './partner-meta'
import { PartnerSalesView } from './partner-sales-view'

interface PartnerAccessViewProps {
    user: IUser
}

interface DetailRowProps {
    icon: LucideIcon
    label: string
    value: React.ReactNode
}

function DetailRow({ icon: Icon, label, value }: DetailRowProps) {
    return (
        <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {label}
                </dt>
                <dd className="mt-0.5 break-words text-sm font-medium">
                    {value}
                </dd>
            </div>
        </div>
    )
}

/**
 * Conteúdo da página de detalhe para funções de gestão/equipa
 * (STORE_OWNER, STORE_STAFF, STORE_STOCK, ADMIN). Se o membro tiver vendas
 * registadas, mostra também essa actividade real.
 */
export function PartnerAccessView({ user }: PartnerAccessViewProps) {
    const role = roleMeta(user.role)
    const status = statusMeta(user.status)
    const guide = roleGuide(user.role)
    const RoleIcon = role.icon
    const hasEmail = Boolean(user.email?.trim())
    const temporaryEmail = hasEmail && isTemporaryEmail(user.email)
    const hasSales = (user.orders?.length ?? 0) > 0

    return (
        <div className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-3">
                <SectionCard
                    title="Âmbito da função"
                    description={`O que ${role.label.toLowerCase()} pode fazer na loja`}
                    icon={ShieldCheck}
                    className="lg:col-span-2"
                    bodyClassName="space-y-4"
                >
                    <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-3.5 ring-1 ring-inset ring-border/60">
                        <span
                            className={`flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${role.avatar}`}
                        >
                            <RoleIcon className="size-[18px]" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold">
                                {role.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                {guide.tagline}
                            </p>
                        </div>
                    </div>

                    <ul className="grid gap-2 sm:grid-cols-2">
                        {guide.capabilities.map((capability) => (
                            <li
                                key={capability}
                                className="flex items-start gap-2 rounded-xl border bg-background/60 px-3 py-2.5 text-sm"
                            >
                                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                                    <Check className="size-3" />
                                </span>
                                <span className="leading-snug">
                                    {capability}
                                </span>
                            </li>
                        ))}
                    </ul>
                </SectionCard>

                <SectionCard
                    title="Dados da conta"
                    description="Informação registada no sistema"
                    icon={FileText}
                    bodyClassName="space-y-4"
                >
                    <dl className="space-y-3.5">
                        <DetailRow
                            icon={UserRound}
                            label="ID do utilizador"
                            value={
                                <span className="block break-all font-mono text-xs text-muted-foreground">
                                    {user.id}
                                </span>
                            }
                        />
                        <DetailRow
                            icon={Store}
                            label="Loja"
                            value={
                                user.store?.name || (
                                    <span className="font-normal text-muted-foreground">
                                        Sem loja associada
                                    </span>
                                )
                            }
                        />
                        <DetailRow
                            icon={FileText}
                            label="Email"
                            value={
                                !hasEmail ? (
                                    <span className="font-normal text-muted-foreground">
                                        Sem email
                                    </span>
                                ) : temporaryEmail ? (
                                    <span className="font-normal text-muted-foreground">
                                        Email temporário
                                    </span>
                                ) : (
                                    user.email
                                )
                            }
                        />
                        <DetailRow
                            icon={ShieldCheck}
                            label="Estado"
                            value={
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${status.pill}`}
                                >
                                    <span
                                        className={`size-1.5 rounded-full ${status.dot}`}
                                    />
                                    {status.label}
                                </span>
                            }
                        />
                        <DetailRow
                            icon={FileText}
                            label="Registado em"
                            value={formatDate(user.createdAt)}
                        />
                        <DetailRow
                            icon={FileText}
                            label="Última actualização"
                            value={
                                <span>
                                    {formatDate(user.updatedAt)}
                                    <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                                        ({timeAgo(user.updatedAt)})
                                    </span>
                                </span>
                            }
                        />
                    </dl>
                </SectionCard>
            </div>

            {hasSales ? <PartnerSalesView user={user} /> : null}
        </div>
    )
}
