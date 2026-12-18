'use client'

import Link from 'next/link'
import {
    ArrowUpRight,
    Bike,
    CreditCard,
    Package,
    Settings,
    ShoppingBag,
    Store,
    Users2,
    Wallet,
    type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuickLink {
    href: string
    label: string
    description: string
    icon: LucideIcon
    accent: string
    newTab?: boolean
}

const ACCENT = {
    sky: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400',
    emerald:
        'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    amber: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
    violet:
        'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
    rose: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
    slate: 'bg-muted text-muted-foreground ring-border',
} as const

function quickLinksForRole(
    role: string,
    storeSlug?: string | null
): QuickLink[] {
    const storeHref = storeSlug ? `/store/${storeSlug}` : '/store/products'

    const storeLink: QuickLink = {
        href: storeHref,
        label: 'Loja',
        description: 'Ver a loja como cliente',
        icon: Store,
        accent: ACCENT.emerald,
        newTab: true,
    }
    const settingsLink: QuickLink = {
        href: '/settings',
        label: 'Definições',
        description: 'Dados pessoais e segurança',
        icon: Settings,
        accent: ACCENT.slate,
    }
    const productsLink: QuickLink = {
        href: '/products',
        label: 'Produtos',
        description: 'Stock, lotes e preços',
        icon: Package,
        accent: ACCENT.sky,
    }
    const ordersLink: QuickLink = {
        href: '/orders',
        label: 'Encomendas',
        description: 'Acompanhar pedidos da loja',
        icon: ShoppingBag,
        accent: ACCENT.amber,
    }

    const stockLink: QuickLink = {
        href: '/parceiros/e-stock',
        label: 'Stock em consignação',
        description: 'Produtos que tens para vender',
        icon: Bike,
        accent: ACCENT.amber,
    }

    switch (role) {
        case 'ADMIN':
            return [
                {
                    href: '/admin/stores',
                    label: 'Lojas',
                    description: 'Lojas e subscrições',
                    icon: Store,
                    accent: ACCENT.rose,
                },
                {
                    href: '/parceiros',
                    label: 'Equipa',
                    description: 'Membros e permissões',
                    icon: Users2,
                    accent: ACCENT.violet,
                },
                {
                    href: '/payments',
                    label: 'Pagamentos',
                    description: 'Validar pagamentos',
                    icon: CreditCard,
                    accent: ACCENT.amber,
                },
                {
                    href: '/finances',
                    label: 'Finanças',
                    description: 'Receitas e movimentos',
                    icon: Wallet,
                    accent: ACCENT.emerald,
                },
            ]
        case 'STORE_OWNER':
            return [productsLink, ordersLink, storeLink, settingsLink]
        case 'STORE_STAFF':
            return [productsLink, ordersLink, storeLink, settingsLink]
        case 'STORE_STOCK':
            return [
                productsLink,
                {
                    href: '/deliveryStock',
                    label: 'Stock com entregadores',
                    description: 'Consignação e devoluções',
                    icon: Bike,
                    accent: ACCENT.amber,
                },
                ordersLink,
                settingsLink,
            ]
        case 'STORE_SALES':
            return [ordersLink, productsLink, storeLink, settingsLink]
        case 'DELIVERY':
            return [stockLink, storeLink, settingsLink]
        case 'CUSTOMER':
            return [
                {
                    ...storeLink,
                    description: 'Explorar produtos e novidades',
                },
                settingsLink,
            ]
        default:
            return [ordersLink, productsLink, settingsLink]
    }
}

interface ProfileQuickLinksProps {
    role: string
    storeSlug?: string | null
}

/** Atalhos rápidos ajustados à função do utilizador. */
export function ProfileQuickLinks({ role, storeSlug }: ProfileQuickLinksProps) {
    const links = quickLinksForRole(role, storeSlug)

    return (
        <section aria-label="Atalhos do perfil">
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Atalhos
            </p>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {links.map(link => {
                    const Icon = link.icon
                    return (
                        <Link
                            key={`${link.href}-${link.label}`}
                            href={link.href}
                            target={link.newTab ? '_blank' : undefined}
                            rel={link.newTab ? 'noopener noreferrer' : undefined}
                            className="group surface flex min-w-0 items-center gap-3 rounded-2xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-sm"
                        >
                            <span
                                className={cn(
                                    'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                                    link.accent
                                )}
                            >
                                <Icon className="size-4.5" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-semibold leading-tight">
                                    {link.label}
                                </span>
                                <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                                    {link.description}
                                </span>
                            </span>
                            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </Link>
                    )
                })}
            </div>
        </section>
    )
}
