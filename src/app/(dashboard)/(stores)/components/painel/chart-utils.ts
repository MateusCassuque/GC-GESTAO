/**
 * Utilitários partilhados pelos gráficos do dashboard.
 * Mantém rótulos, cores e formatação consistentes entre todos os painéis.
 */

export const ORDER_STATUS_META: Record<
    string,
    { label: string; color: string }
> = {
    PENDENTE: { label: 'Pendente', color: '#f59e0b' },
    CONFIRMADA: { label: 'Confirmada', color: '#0ea5e9' },
    EM_PREPARACAO: { label: 'Em preparação', color: '#8b5cf6' },
    PRONTA: { label: 'Pronta', color: '#06b6d4' },
    EM_ENTREGA: { label: 'Em rota', color: '#3b82f6' },
    ENTREGUE: { label: 'Entregue', color: '#10b981' },
    CANCELADA: { label: 'Cancelada', color: '#f43f5e' },
}

export function orderStatusMeta(status: string) {
    return ORDER_STATUS_META[status] ?? { label: status, color: '#94a3b8' }
}

/** Classes Tailwind (estáticas) para os "pills" de estado das encomendas. */
export const ORDER_STATUS_PILL: Record<string, string> = {
    PENDENTE: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
    CONFIRMADA: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400',
    EM_PREPARACAO: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
    PRONTA: 'bg-cyan-500/10 text-cyan-600 ring-cyan-500/20 dark:text-cyan-400',
    EM_ENTREGA: 'bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400',
    ENTREGUE: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    CANCELADA: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
}

export function orderStatusPill(status: string) {
    return ORDER_STATUS_PILL[status] ?? 'bg-muted text-muted-foreground ring-border'
}

export const ROLE_META: Record<string, { label: string; color: string }> = {
    ADMIN: { label: 'Administração', color: '#f43f5e' },
    STORE_OWNER: { label: 'Gerência', color: '#3b82f6' },
    STORE_STAFF: { label: 'Equipa', color: '#8b5cf6' },
    STORE_SALES: { label: 'Vendas', color: '#0ea5e9' },
    STORE_STOCK: { label: 'Stock', color: '#10b981' },
    DELIVERY: { label: 'Entregadores', color: '#f59e0b' },
    CUSTOMER: { label: 'Clientes', color: '#94a3b8' },
}

export function roleMeta(role: string) {
    return ROLE_META[role] ?? { label: role, color: '#94a3b8' }
}

/** Formata valores grandes de forma curta para eixos de gráficos. */
export function formatCompactNumber(value: number): string {
    const abs = Math.abs(value)
    const sign = value < 0 ? '-' : ''
    if (abs >= 1_000_000) {
        return `${sign}${(abs / 1_000_000).toLocaleString('pt-PT', { maximumFractionDigits: 1 })}M`
    }
    if (abs >= 1_000) {
        return `${sign}${(abs / 1_000).toLocaleString('pt-PT', { maximumFractionDigits: 1 })}k`
    }
    return `${sign}${abs.toLocaleString('pt-PT', { maximumFractionDigits: 0 })}`
}

export function formatPercent(value: number): string {
    return `${value.toLocaleString('pt-PT', { maximumFractionDigits: 1 })}%`
}

export function truncateLabel(value: string, max = 16): string {
    if (!value) return '—'
    return value.length > max ? `${value.slice(0, max - 1)}…` : value
}

/** Tempo relativo curto, em português, para listas de actividade. */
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
