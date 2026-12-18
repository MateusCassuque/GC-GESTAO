'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
    ArrowUpRight,
    CalendarDays,
    Mail,
    MapPin,
    Phone,
    RefreshCw,
    Store,
    UserPen,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn, formatDateNotTime } from '@/lib/utils'
import type { IUserAuth } from '@/types'
import {
    initials,
    roleMeta,
    statusMeta,
} from '../../parceiros/components/team/team-meta'
import { roleGuide } from '../../parceiros/[parceiroId]/components/partner-meta'

interface ProfileHeroProps {
    user: Omit<IUserAuth, 'password'>
    storeName?: string | null
    storeSlug?: string | null
    refreshing?: boolean
    onRefresh?: () => void
}

function ContactItem({
    icon: Icon,
    children,
}: {
    icon: typeof Mail
    children: React.ReactNode
}) {
    return (
        <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
            <Icon className="size-3.5 shrink-0" />
            <span className="truncate">{children}</span>
        </span>
    )
}

/** Cabeçalho de identidade do próprio utilizador (página /perfil). */
export function ProfileHero({
    user,
    storeName,
    storeSlug,
    refreshing = false,
    onRefresh,
}: ProfileHeroProps) {
    const role = roleMeta(user.role)
    const status = statusMeta(user.status)
    const guide = roleGuide(user.role)
    const RoleIcon = role.icon

    const firstName = (user.name || '').trim().split(/\s+/)[0] || 'Utilizador'
    const contacts = [
        user.email
            ? { icon: Mail, value: user.email, key: 'email' }
            : null,
        user.telefone
            ? { icon: Phone, value: user.telefone, key: 'telefone' }
            : null,
        user.address
            ? { icon: MapPin, value: user.address, key: 'address' }
            : null,
    ].filter(Boolean) as { icon: typeof Mail; value: string; key: string }[]

    const storeHref = storeSlug ? `/store/${storeSlug}` : '/store/products'
    const isCustomer = user.role === 'CUSTOMER'

    return (
        <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="surface relative overflow-hidden rounded-3xl"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage: `radial-gradient(120% 120% at 0% 0%, ${role.color}22 0%, transparent 55%), radial-gradient(80% 80% at 100% 0%, ${role.color}14 0%, transparent 60%)`,
                }}
            />

            <div className="relative p-5 sm:p-6 lg:p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground backdrop-blur">
                        <span
                            className="size-1.5 rounded-full"
                            style={{ backgroundColor: role.color }}
                        />
                        Olá, {firstName}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <CalendarDays className="size-3.5" />
                        Membro desde {formatDateNotTime(user.createdAt)}
                    </span>
                </div>

                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start">
                        <div
                            className={cn(
                                'relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl text-lg font-semibold shadow-sm ring-1 sm:size-20 sm:text-xl',
                                role.avatar
                            )}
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
                                    className={cn(
                                        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
                                        role.pill
                                    )}
                                >
                                    <RoleIcon className="size-3.5" />
                                    {role.label}
                                </span>
                                <span
                                    className={cn(
                                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
                                        status.pill
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'size-1.5 rounded-full',
                                            status.dot
                                        )}
                                    />
                                    {status.label}
                                </span>
                                {storeName ? (
                                    <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-muted/50 px-2.5 py-1 text-[11px] font-medium text-muted-foreground ring-1 ring-inset ring-border">
                                        <Store className="size-3.5 shrink-0" />
                                        <span className="truncate">
                                            {storeName}
                                        </span>
                                    </span>
                                ) : null}
                            </div>

                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                                {guide.tagline}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                        <Button asChild size="sm">
                            <Link href="/settings">
                                <UserPen className="size-4" />
                                Editar perfil
                            </Link>
                        </Button>

                        <Button asChild size="sm" variant="outline">
                            <Link
                                href={storeHref}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {isCustomer ? 'Ir às compras' : 'Ver loja'}
                                <ArrowUpRight className="size-3.5" />
                            </Link>
                        </Button>

                        {onRefresh ? (
                            <Button
                                type="button"
                                size="icon"
                                variant="outline"
                                onClick={onRefresh}
                                disabled={refreshing}
                                aria-label="Actualizar dados do perfil"
                                title="Actualizar dados do perfil"
                                className="size-9"
                            >
                                <RefreshCw
                                    className={cn(
                                        'size-4',
                                        refreshing && 'animate-spin'
                                    )}
                                />
                            </Button>
                        ) : null}
                    </div>
                </div>

                {contacts.length > 0 ? (
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-border/60 pt-4">
                        {contacts.map(contact => (
                            <ContactItem
                                key={contact.key}
                                icon={contact.icon}
                            >
                                {contact.value}
                            </ContactItem>
                        ))}
                    </div>
                ) : null}
            </div>
        </motion.section>
    )
}
