import type { LucideIcon } from 'lucide-react'
import {
    Bike,
    Crown,
    Package,
    ShieldCheck,
    ShoppingBag,
    UserRound,
    Users2,
} from 'lucide-react'

export interface RoleMeta {
    /** Rótulo no singular, usado nos cartões e pills. */
    label: string
    /** Rótulo no plural, usado nas descrições. */
    plural: string
    /** Cor "crua" para gráficos SVG/Recharts. */
    color: string
    /** Classes estáticas para pills e ícones. */
    pill: string
    /** Classes estáticas para o avatar tintado. */
    avatar: string
    icon: LucideIcon
}

/**
 * Metadados por função. As classes são estáticas para o Tailwind as conseguir
 * gerar em build (não construir strings dinamicamente).
 */
export const ROLE_META: Record<string, RoleMeta> = {
    ADMIN: {
        label: 'Administração',
        plural: 'Administração',
        color: '#f43f5e',
        pill: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        avatar: 'bg-rose-500/12 text-rose-600 ring-rose-500/25 dark:text-rose-400',
        icon: ShieldCheck,
    },
    STORE_OWNER: {
        label: 'Gerente',
        plural: 'Gerentes',
        color: '#3b82f6',
        pill: 'bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400',
        avatar: 'bg-blue-500/12 text-blue-600 ring-blue-500/25 dark:text-blue-400',
        icon: Crown,
    },
    DELIVERY: {
        label: 'Entregador',
        plural: 'Entregadores',
        color: '#f59e0b',
        pill: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        avatar: 'bg-amber-500/12 text-amber-600 ring-amber-500/25 dark:text-amber-400',
        icon: Bike,
    },
    STORE_STAFF: {
        label: 'Parceiro',
        plural: 'Parceiros',
        color: '#8b5cf6',
        pill: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        avatar: 'bg-violet-500/12 text-violet-600 ring-violet-500/25 dark:text-violet-400',
        icon: Users2,
    },
    STORE_SALES: {
        label: 'Vendedor',
        plural: 'Vendedores',
        color: '#0ea5e9',
        pill: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        avatar: 'bg-sky-500/12 text-sky-600 ring-sky-500/25 dark:text-sky-400',
        icon: ShoppingBag,
    },
    STORE_STOCK: {
        label: 'Stocker',
        plural: 'Stockers',
        color: '#10b981',
        pill: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        avatar: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400',
        icon: Package,
    },
    CUSTOMER: {
        label: 'Cliente',
        plural: 'Clientes',
        color: '#94a3b8',
        pill: 'bg-slate-500/10 text-slate-600 ring-slate-500/20 dark:text-slate-300',
        avatar: 'bg-slate-500/12 text-slate-600 ring-slate-500/25 dark:text-slate-300',
        icon: UserRound,
    },
}

export function roleMeta(role: string): RoleMeta {
    return ROLE_META[role] ?? ROLE_META.CUSTOMER
}

export interface StatusMeta {
    label: string
    dot: string
    pill: string
    color: string
}

export const USER_STATUS_META: Record<string, StatusMeta> = {
    ACTIVO: {
        label: 'Ativo',
        dot: 'bg-emerald-500',
        pill: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        color: '#10b981',
    },
    BLOQUEADO: {
        label: 'Bloqueado',
        dot: 'bg-amber-500',
        pill: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        color: '#f59e0b',
    },
    BANIDO: {
        label: 'Banido',
        dot: 'bg-rose-500',
        pill: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        color: '#f43f5e',
    },
}

export function statusMeta(status: string): StatusMeta {
    return USER_STATUS_META[status] ?? USER_STATUS_META.BLOQUEADO
}

/** Ordem das abas na página de equipa. */
export const TEAM_TABS = [
    'STORE_OWNER',
    'DELIVERY',
    'STORE_STAFF',
    'CUSTOMER',
    'STORE_STOCK',
    'STORE_SALES',
] as const

export function initials(name?: string | null): string {
    if (!name) return '?'
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (!parts.length) return '?'
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

/** Tempo relativo curto, em português. */
export function timeAgo(date: Date | string | null | undefined): string {
    if (!date) return ''
    const then = new Date(date).getTime()
    if (Number.isNaN(then)) return ''

    const diffMs = Date.now() - then
    if (diffMs < 0) return 'agora'
    const min = Math.floor(diffMs / 60_000)
    if (min < 1) return 'agora'
    if (min < 60) return `há ${min} min`
    const hours = Math.floor(min / 60)
    if (hours < 24) return `há ${hours} h`
    const days = Math.floor(hours / 24)
    if (days < 30) return `há ${days} d`
    const months = Math.floor(days / 30)
    if (months < 12) return `há ${months} mês${months > 1 ? 'es' : ''}`
    const years = Math.floor(months / 12)
    return `há ${years} ano${years > 1 ? 's' : ''}`
}
