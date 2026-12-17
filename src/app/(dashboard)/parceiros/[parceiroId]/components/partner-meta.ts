import type { DeliveryStatus, OrderStatus } from '@prisma/client'

export interface OrderStatusMeta {
    label: string
    pill: string
    dot: string
}

/** Metadados visuais para os estados de encomenda. */
export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
    PENDENTE: {
        label: 'Pendente',
        pill: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        dot: 'bg-amber-500',
    },
    CONFIRMADA: {
        label: 'Confirmada',
        pill: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        dot: 'bg-sky-500',
    },
    EM_PREPARACAO: {
        label: 'Em preparação',
        pill: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        dot: 'bg-violet-500',
    },
    PRONTA: {
        label: 'Pronta',
        pill: 'bg-teal-500/10 text-teal-600 ring-teal-500/20 dark:text-teal-400',
        dot: 'bg-teal-500',
    },
    EM_ENTREGA: {
        label: 'Em rota',
        pill: 'bg-orange-500/10 text-orange-600 ring-orange-500/20 dark:text-orange-400',
        dot: 'bg-orange-500',
    },
    ENTREGUE: {
        label: 'Entregue',
        pill: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        dot: 'bg-emerald-500',
    },
    CANCELADA: {
        label: 'Cancelada',
        pill: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        dot: 'bg-rose-500',
    },
}

export const ORDER_STATUS_OPTIONS: { value: OrderStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'Todos os estados' },
    { value: 'PENDENTE', label: 'Pendente' },
    { value: 'CONFIRMADA', label: 'Confirmada' },
    { value: 'EM_PREPARACAO', label: 'Em preparação' },
    { value: 'PRONTA', label: 'Pronta' },
    { value: 'EM_ENTREGA', label: 'Em rota' },
    { value: 'ENTREGUE', label: 'Entregue' },
    { value: 'CANCELADA', label: 'Cancelada' },
]

export function orderStatusMeta(status?: string | null): OrderStatusMeta {
    if (status && status in ORDER_STATUS_META) {
        return ORDER_STATUS_META[status as OrderStatus]
    }
    return {
        label: status || 'Sem estado',
        pill: 'bg-slate-500/10 text-slate-600 ring-slate-500/20 dark:text-slate-300',
        dot: 'bg-slate-400',
    }
}

export interface DeliveryStatusMeta {
    label: string
    pill: string
    dot: string
}

export const DELIVERY_STATUS_META: Record<DeliveryStatus, DeliveryStatusMeta> = {
    ATRIBUIDA: {
        label: 'Atribuída',
        pill: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        dot: 'bg-amber-500',
    },
    EM_ENTREGA: {
        label: 'Em entrega',
        pill: 'bg-orange-500/10 text-orange-600 ring-orange-500/20 dark:text-orange-400',
        dot: 'bg-orange-500',
    },
    ENTREGUE: {
        label: 'Entregue',
        pill: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        dot: 'bg-emerald-500',
    },
    CANCELADA: {
        label: 'Cancelada',
        pill: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        dot: 'bg-rose-500',
    },
}

export function deliveryStatusMeta(status?: string | null): DeliveryStatusMeta {
    if (status && status in DELIVERY_STATUS_META) {
        return DELIVERY_STATUS_META[status as DeliveryStatus]
    }
    return {
        label: status || 'Sem estado',
        pill: 'bg-slate-500/10 text-slate-600 ring-slate-500/20 dark:text-slate-300',
        dot: 'bg-slate-400',
    }
}

export interface RoleGuide {
    /** Pequena etiqueta acima do nome. */
    eyebrow: string
    /** Frase curta que resume a função. */
    tagline: string
    /** O que esta função pode fazer na loja. */
    capabilities: string[]
}

export const ROLE_GUIDE: Record<string, RoleGuide> = {
    DELIVERY: {
        eyebrow: 'Entregador',
        tagline: 'Entregas, stock em consignação e facturação deste entregador.',
        capabilities: [
            'Receber e acompanhar entregas atribuídas',
            'Gerir stock em consignação',
            'Registar vendas de stock',
            'Devolver ou transferir produtos',
        ],
    },
    CUSTOMER: {
        eyebrow: 'Cliente',
        tagline: 'Histórico de compras e encomendas deste cliente.',
        capabilities: [
            'Consultar encomendas e respectivos estados',
            'Acompanhar total gasto e ticket médio',
            'Receber entregas no endereço indicado',
        ],
    },
    STORE_SALES: {
        eyebrow: 'Vendedor',
        tagline: 'Vendas registadas e desempenho comercial.',
        capabilities: [
            'Registar vendas no ponto de venda',
            'Acompanhar encomendas e facturação',
            'Consultar o estado dos pedidos',
        ],
    },
    STORE_OWNER: {
        eyebrow: 'Gerente',
        tagline: 'Gestão completa da loja e da equipa.',
        capabilities: [
            'Gerir equipa, stock e finanças',
            'Acompanhar vendas e encomendas',
            'Configurar a loja e permissões',
            'Definir palavras-passe da equipa',
        ],
    },
    STORE_STAFF: {
        eyebrow: 'Parceiro',
        tagline: 'Apoio à operação diária da loja.',
        capabilities: [
            'Apoiar vendas e encomendas',
            'Consultar stock e clientes',
            'Acompanhar a operação da loja',
        ],
    },
    STORE_STOCK: {
        eyebrow: 'Stocker',
        tagline: 'Controlo de stock e inventário.',
        capabilities: [
            'Gerir produtos e lotes',
            'Controlar entradas e ajustes de stock',
            'Manter o inventário actualizado',
        ],
    },
    ADMIN: {
        eyebrow: 'Administração',
        tagline: 'Administração da plataforma.',
        capabilities: [
            'Gerir lojas, planos e utilizadores',
            'Acompanhar indicadores globais',
            'Apoiar as equipas das lojas',
        ],
    },
}

export function roleGuide(role?: string | null): RoleGuide {
    if (role && role in ROLE_GUIDE) return ROLE_GUIDE[role]
    return {
        eyebrow: 'Membro da equipa',
        tagline: 'Perfil e actividade deste membro.',
        capabilities: ['Acesso à loja conforme a função atribuída'],
    }
}

/** O servidor gera emails temporários no formato `<timestamp>@temp.com`. */
export function isTemporaryEmail(email?: string | null): boolean {
    if (!email) return false
    return /^\d+@temp\.com$/i.test(email.trim())
}
