'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    ArrowLeft,
    CalendarDays,
    KeyRound,
    Loader2,
    Mail,
    MapPin,
    MoreVertical,
    Phone,
    Store,
    UserCheck,
    UserPen,
    UserRoundX,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useUsers } from '@/store'
import { formatDateNotTime } from '@/lib/utils'
import type { IUser } from '@/types'
import { initials, roleMeta, statusMeta, timeAgo } from '../../components/team/team-meta'
import { isTemporaryEmail, roleGuide } from './partner-meta'

interface PartnerHeaderProps {
    user: IUser
}

interface ContactTileProps {
    icon: typeof Mail
    label: string
    value: React.ReactNode
    hint?: string
}

function ContactTile({ icon: Icon, label, value, hint }: ContactTileProps) {
    return (
        <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-muted/40 p-3 ring-1 ring-inset ring-border/60">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground ring-1 ring-border/70">
                <Icon className="size-4" />
            </span>
            <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {label}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium" title={typeof value === 'string' ? value : undefined}>
                    {value}
                </p>
                {hint ? (
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {hint}
                    </p>
                ) : null}
            </div>
        </div>
    )
}

/** Cabeçalho do perfil de um membro com acções de gestão. */
export function PartnerHeader({ user }: PartnerHeaderProps) {
    const { back } = useRouter()
    const { saving, OpenModal, deleteUser, ActiveUser } = useUsers()

    const role = roleMeta(user.role)
    const status = statusMeta(user.status)
    const guide = roleGuide(user.role)
    const RoleIcon = role.icon
    const isActive = user.status === 'ACTIVO'
    const hasEmail = Boolean(user.email?.trim())
    const temporaryEmail = hasEmail && isTemporaryEmail(user.email)

    const handleToggleStatus = async () => {
        const confirmed = window.confirm(
            isActive
                ? `Bloquear o acesso de ${user.name}?`
                : `Reactivar o acesso de ${user.name}?`
        )
        if (!confirmed) return

        if (isActive) {
            await deleteUser(user.id)
        } else {
            await ActiveUser(user.id)
        }
    }

    return (
        <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="surface relative overflow-hidden rounded-2xl"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage: `radial-gradient(120% 120% at 0% 0%, ${role.color}1f 0%, transparent 55%), radial-gradient(80% 80% at 100% 0%, ${role.color}12 0%, transparent 60%)`,
                }}
            />

            <div className="relative p-5 sm:p-6 lg:p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => back()}
                        className="-ml-2 text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar à equipa
                    </Button>

                    <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <CalendarDays className="size-3.5" />
                        Membro desde {formatDateNotTime(user.createdAt)}
                    </span>
                </div>

                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                        <div
                            className={`relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl text-lg font-semibold shadow-sm ring-1 sm:size-20 sm:text-xl ${role.avatar}`}
                        >
                            {user.image ? (
                                <Image
                                    fill
                                    sizes="80px"
                                    alt={user.name}
                                    src={user.image}
                                    className="object-cover"
                                />
                            ) : (
                                initials(user.name)
                            )}
                        </div>

                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                {guide.eyebrow}
                            </p>
                            <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-[1.75rem]">
                                {user.name}
                            </h1>

                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${role.pill}`}
                                >
                                    <RoleIcon className="size-3.5" />
                                    {role.label}
                                </span>
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${status.pill}`}
                                >
                                    <span
                                        className={`size-1.5 rounded-full ${status.dot}`}
                                    />
                                    {status.label}
                                </span>
                            </div>

                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                                {guide.tagline}
                            </p>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                                Actualizado {timeAgo(user.updatedAt)}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => OpenModal('Edit', user)}
                        >
                            <UserPen className="size-4" />
                            Editar
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => OpenModal('password', user)}
                        >
                            <KeyRound className="size-4" />
                            {user.password ? 'Alterar senha' : 'Definir senha'}
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    className="size-9"
                                    aria-label={`Mais acções para ${user.name}`}
                                >
                                    <MoreVertical className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Acções</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    disabled={saving}
                                    onClick={handleToggleStatus}
                                    className={
                                        isActive
                                            ? 'text-rose-600 focus:text-rose-600 dark:text-rose-400'
                                            : 'text-emerald-600 focus:text-emerald-600 dark:text-emerald-400'
                                    }
                                >
                                    {saving ? (
                                        <Loader2 className="size-4 animate-spin" />
                                    ) : isActive ? (
                                        <UserRoundX className="size-4" />
                                    ) : (
                                        <UserCheck className="size-4" />
                                    )}
                                    {isActive
                                        ? 'Bloquear acesso'
                                        : 'Reactivar acesso'}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                    <ContactTile
                        icon={Mail}
                        label="Email"
                        value={
                            !hasEmail ? (
                                <span className="text-muted-foreground">
                                    Sem email
                                </span>
                            ) : temporaryEmail ? (
                                <span className="text-muted-foreground">
                                    Email temporário
                                </span>
                            ) : (
                                user.email
                            )
                        }
                        hint={
                            temporaryEmail
                                ? 'Gerado automaticamente pelo sistema'
                                : undefined
                        }
                    />
                    <ContactTile
                        icon={Phone}
                        label="Telefone"
                        value={
                            user.telefone || (
                                <span className="font-normal text-muted-foreground">
                                    Sem telefone
                                </span>
                            )
                        }
                    />
                    <ContactTile
                        icon={MapPin}
                        label="Endereço"
                        value={
                            user.address || (
                                <span className="font-normal text-muted-foreground">
                                    Sem endereço
                                </span>
                            )
                        }
                    />
                    <ContactTile
                        icon={Store}
                        label="Loja"
                        value={
                            user.store?.name || (
                                <span className="font-normal text-muted-foreground">
                                    Sem loja associada
                                </span>
                            )
                        }
                        hint={
                            user.store?.name ? user.store.id : undefined
                        }
                    />
                </div>
            </div>
        </motion.section>
    )
}
