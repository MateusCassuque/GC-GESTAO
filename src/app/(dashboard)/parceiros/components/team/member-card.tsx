'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    ArrowRight,
    CalendarDays,
    Eye,
    Loader2,
    LockKeyhole,
    MoreVertical,
    Phone,
    UserPen,
    UserRoundX,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { useUsers } from '@/store'
import { formatDateNotTime } from '@/lib/utils'
import type { IUser } from '@/types'
import { initials, roleMeta, statusMeta } from './team-meta'

interface MemberCardProps {
    user: IUser
    index?: number
}

export function MemberCard({ user, index = 0 }: MemberCardProps) {
    const { saving, OpenModal, deleteUser, ActiveUser } = useUsers()

    const role = roleMeta(user.role)
    const status = statusMeta(user.status)
    const RoleIcon = role.icon
    const isActive = user.status === 'ACTIVO'

    return (
        <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.4,
                delay: Math.min(index * 0.035, 0.28),
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -2 }}
            className="surface surface-hover group relative flex flex-col gap-3.5 overflow-hidden rounded-2xl p-4"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="flex items-start gap-3">
                <div
                    className={`relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl text-xs font-semibold ring-1 ${role.avatar}`}
                >
                    {user.image ? (
                        <Image
                            fill
                            sizes="44px"
                            alt={user.name}
                            src={user.image}
                            className="object-cover"
                        />
                    ) : (
                        initials(user.name)
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-sm font-semibold leading-tight">
                            {user.name}
                        </h3>
                        <span
                            className={`size-1.5 shrink-0 rounded-full ${status.dot}`}
                            title={status.label}
                            aria-label={status.label}
                        />
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {user.email}
                    </p>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 shrink-0 text-muted-foreground"
                            aria-label={`Acções de ${user.name}`}
                        >
                            <MoreVertical className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                            <Link href={`/parceiros/${user.id}`}>
                                <Eye /> Ver perfil
                            </Link>
                        </DropdownMenuItem>

                        <Separator />

                        <DropdownMenuItem
                            onClick={(e) => {
                                e.stopPropagation()
                                OpenModal('Edit', user)
                            }}
                        >
                            <UserPen /> Editar
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            onClick={(e) => {
                                e.stopPropagation()
                                OpenModal('password', user)
                            }}
                            className="text-primary"
                        >
                            <LockKeyhole className="text-current" />{' '}
                            {user.password ? 'Alterar senha' : 'Definir senha'}
                        </DropdownMenuItem>

                        <DropdownMenuItem
                            disabled={saving}
                            onClick={async (e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                if (isActive) {
                                    await deleteUser(user.id)
                                } else {
                                    await ActiveUser(user.id)
                                }
                            }}
                            className={isActive ? 'text-red-500' : 'text-green-500'}
                        >
                            {saving ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <UserRoundX className="text-current" />
                            )}
                            {isActive ? 'Bloquear' : 'Activar'}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="flex flex-wrap gap-1.5">
                <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${role.pill}`}
                >
                    <RoleIcon className="size-3" />
                    {role.label}
                </span>
                <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${status.pill}`}
                >
                    {status.label}
                </span>
            </div>

            <dl className="grid grid-cols-1 gap-1.5 rounded-xl bg-muted/40 px-2.5 py-2 text-[11px] sm:grid-cols-2">
                <div className="flex min-w-0 items-center gap-1.5">
                    <Phone className="size-3.5 shrink-0 text-muted-foreground" />
                    <dt className="sr-only">Telefone</dt>
                    <dd className="truncate text-muted-foreground">
                        {user.telefone || 'Sem telefone'}
                    </dd>
                </div>
                <div className="flex min-w-0 items-center gap-1.5">
                    <CalendarDays className="size-3.5 shrink-0 text-muted-foreground" />
                    <dt className="sr-only">Registado em</dt>
                    <dd className="truncate text-muted-foreground">
                        Desde {formatDateNotTime(user.createdAt)}
                    </dd>
                </div>
            </dl>

            <Button
                asChild
                variant="outline"
                size="sm"
                className="group/btn mt-auto w-full justify-between"
            >
                <Link href={`/parceiros/${user.id}`}>
                    <span>Ver perfil</span>
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
            </Button>
        </motion.article>
    )
}
