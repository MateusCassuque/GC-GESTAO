'use client'

import { useEffect, useMemo, useState } from 'react'
import {
    ArrowUpDown,
    ChevronDown,
    Mail,
    MapPin,
    MessageCircle,
    Package,
    PackageOpen,
    Phone,
    PhoneCall,
    RefreshCw,
    Search,
    ShieldCheck,
    Store,
    Tag,
    X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useStore } from '@/store'
import { IProduto } from '@/types'
import { cn } from '@/lib/utils'
import ProductGrid from '../../components/store/product-grid'

type SortOption = 'recent' | 'price_asc' | 'price_desc' | 'name_asc'

function buildWhatsAppLink(phone: string) {
    let digits = phone.replace(/\D/g, '')
    if (!digits) return null
    if (digits.startsWith('00')) digits = digits.slice(2)
    if (digits.length === 9) digits = `244${digits}`
    return `https://wa.me/${digits}`
}

function getTimestamp(value: Date | string | undefined) {
    if (!value) return 0
    const time = new Date(value).getTime()
    return Number.isNaN(time) ? 0 : time
}

function StorefrontSkeleton() {
    return (
        <div className="min-h-screen bg-background">
            <section className="relative overflow-hidden border-b border-border/60 bg-[#05070f]">
                <div className="container mx-auto px-4 py-12 sm:py-14">
                    <div className="flex items-center gap-4 sm:gap-6">
                        <Skeleton className="size-20 shrink-0 rounded-2xl bg-white/10 sm:size-24" />
                        <div className="min-w-0 flex-1 space-y-3">
                            <Skeleton className="h-5 w-28 rounded-full bg-white/10" />
                            <Skeleton className="h-9 w-64 max-w-full bg-white/10" />
                            <Skeleton className="h-4 w-80 max-w-full bg-white/10" />
                            <div className="flex gap-2">
                                <Skeleton className="h-6 w-24 rounded-full bg-white/10" />
                                <Skeleton className="h-6 w-24 rounded-full bg-white/10" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto space-y-8 px-4 py-8 sm:py-10">
                <div className="surface flex flex-wrap gap-2 rounded-2xl p-4">
                    <Skeleton className="h-9 w-24 rounded-full" />
                    <Skeleton className="h-9 w-28 rounded-full" />
                    <Skeleton className="h-9 w-24 rounded-full" />
                    <Skeleton className="h-9 w-28 rounded-full" />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div key={index} className="surface space-y-3 overflow-hidden rounded-2xl p-0">
                            <Skeleton className="aspect-square w-full rounded-none" />
                            <div className="space-y-2 p-4 pt-0">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-5 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function InfoTile({
    icon: Icon,
    label,
    children,
}: {
    icon: typeof MapPin
    label: string
    children: React.ReactNode
}) {
    return (
        <div className="surface flex items-start gap-3 rounded-2xl p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                <Icon className="size-4.5" />
            </span>
            <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                </p>
                <div className="mt-0.5 break-words text-sm font-medium text-foreground/90">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default function StorefrontView({ slug }: { slug: string }) {
    const { currentStoreSlug: store, fetchStore, loading, storeError } = useStore()

    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
    const [query, setQuery] = useState('')
    const [sort, setSort] = useState<SortOption>('recent')

    useEffect(() => {
        if (!slug) return
        fetchStore(slug)
    }, [slug, fetchStore])

    useEffect(() => {
        setSelectedCategory(null)
        setQuery('')
        setSort('recent')
    }, [slug])

    const products = useMemo<IProduto[]>(() => store?.products ?? [], [store])

    const categories = useMemo(
        () => (store?.productCategories ?? []).filter(category => category.isActive !== false),
        [store]
    )

    const productCountByCategory = useMemo(() => {
        const count = new Map<string, number>()
        for (const product of products) {
            const categoryId = product.categoryId ?? product.category?.id
            if (!categoryId) continue
            count.set(categoryId, (count.get(categoryId) ?? 0) + 1)
        }
        return count
    }, [products])

    const filteredProducts = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase()

        let list = products.filter(product => {
            const categoryId = product.categoryId ?? product.category?.id ?? null

            if (selectedCategory && categoryId !== selectedCategory) return false

            if (normalizedQuery) {
                const haystack = `${product.name ?? ''} ${product.description ?? ''}`.toLowerCase()
                if (!haystack.includes(normalizedQuery)) return false
            }

            return true
        })

        switch (sort) {
            case 'price_asc':
                list = [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
                break
            case 'price_desc':
                list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
                break
            case 'name_asc':
                list = [...list].sort((a, b) =>
                    (a.name ?? '').localeCompare(b.name ?? '', 'pt', { sensitivity: 'base' })
                )
                break
            default:
                list = [...list].sort(
                    (a, b) => getTimestamp(b.createdAt) - getTimestamp(a.createdAt)
                )
        }

        return list
    }, [products, selectedCategory, query, sort])

    const hasActiveFilters = Boolean(selectedCategory || query.trim() || sort !== 'recent')

    const clearFilters = () => {
        setSelectedCategory(null)
        setQuery('')
        setSort('recent')
    }

    if (loading) return <StorefrontSkeleton />

    if (!store) {
        return (
            <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4">
                <div
                    aria-hidden
                    className="brand-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_40%,black_20%,transparent_100%)]"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full bg-sky-500/15 blur-[120px]"
                />

                <div className="relative flex max-w-md flex-col items-center text-center">
                    <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <Store className="size-7" />
                    </span>
                    <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                        Loja não encontrada
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {storeError ||
                            'Não encontrámos nenhuma loja neste endereço. Verifique o link ou tente novamente.'}
                    </p>
                    <Button
                        type="button"
                        onClick={() => fetchStore(slug)}
                        className="mt-6 rounded-xl"
                    >
                        <RefreshCw className="size-4" />
                        Tentar novamente
                    </Button>
                </div>
            </div>
        )
    }

    const phoneHref = store.telefone ? `tel:${store.telefone.replace(/[^\d+]/g, '')}` : null
    const whatsappHref = store.telefone ? buildWhatsAppLink(store.telefone) : null
    const hasContactActions = Boolean(whatsappHref || phoneHref || store.email)
    const hasContactDetails = Boolean(store.address || store.telefone || store.email)

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Hero da loja */}
            <section className="relative overflow-hidden border-b border-border/60 bg-[#05070f] text-white">
                <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(120%_120%_at_10%_0%,rgba(14,165,233,0.35),transparent_58%)]"
                />
                <div
                    aria-hidden
                    className="brand-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
                />
                <div
                    aria-hidden
                    className="absolute -right-20 top-0 size-72 rounded-full bg-sky-500/20 blur-[110px]"
                />
                <div
                    aria-hidden
                    className="absolute -left-16 bottom-0 size-64 rounded-full bg-orange-500/15 blur-[110px]"
                />

                <div className="container relative mx-auto px-4 py-10 sm:py-14">
                    <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                        <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                            <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:size-24">
                                <img
                                    src={store.logo || '/images/kshop-mark.png'}
                                    alt={`Logotipo de ${store.name}`}
                                    className="size-full rounded-xl object-cover"
                                />
                            </div>

                            <div className="min-w-0 space-y-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-200">
                                    <ShieldCheck className="size-3.5" />
                                    Loja oficial
                                </span>

                                <h1 className="break-words text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
                                    {store.name}
                                </h1>

                                {store.description ? (
                                    <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                                        {store.description}
                                    </p>
                                ) : null}

                                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-300 sm:text-xs">
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1">
                                        <Package className="size-3.5 text-sky-300" />
                                        {products.length} produto{products.length === 1 ? '' : 's'}
                                    </span>

                                    {categories.length > 0 ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1">
                                            <Tag className="size-3.5 text-sky-300" />
                                            {categories.length} categoria{categories.length === 1 ? '' : 's'}
                                        </span>
                                    ) : null}

                                    {store.nif ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1">
                                            NIF {store.nif}
                                        </span>
                                    ) : null}
                                </div>
                            </div>
                        </div>

                        {hasContactActions ? (
                            <div className="flex flex-wrap items-center gap-2.5">
                                {whatsappHref ? (
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-11 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-white shadow-[0_16px_30px_-16px_rgba(16,185,129,0.95)] hover:bg-emerald-400"
                                    >
                                        <a
                                            href={whatsappHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <MessageCircle className="size-4" />
                                            WhatsApp
                                        </a>
                                    </Button>
                                ) : null}

                                {phoneHref ? (
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="lg"
                                        className="h-11 rounded-xl border-white/15 bg-white/[0.04] px-4 text-white hover:bg-white/10 hover:text-white"
                                    >
                                        <a href={phoneHref}>
                                            <PhoneCall className="size-4" />
                                            Ligar
                                        </a>
                                    </Button>
                                ) : null}

                                {store.email ? (
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="lg"
                                        className="h-11 rounded-xl border-white/15 bg-white/[0.04] px-4 text-white hover:bg-white/10 hover:text-white"
                                    >
                                        <a href={`mailto:${store.email}`}>
                                            <Mail className="size-4" />
                                            Email
                                        </a>
                                    </Button>
                                ) : null}
                            </div>
                        ) : null}
                    </div>
                </div>
            </section>

            <div className="container mx-auto space-y-8 px-4 py-8 sm:py-10">
                {hasContactDetails ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {store.address ? (
                            <InfoTile icon={MapPin} label="Endereço">
                                {store.address}
                            </InfoTile>
                        ) : null}

                        {store.telefone ? (
                            <InfoTile icon={Phone} label="Telefone">
                                <a
                                    href={phoneHref ?? undefined}
                                    className="transition-colors hover:text-primary"
                                >
                                    {store.telefone}
                                </a>
                            </InfoTile>
                        ) : null}

                        {store.email ? (
                            <InfoTile icon={Mail} label="Email">
                                <a
                                    href={`mailto:${store.email}`}
                                    className="transition-colors hover:text-primary"
                                >
                                    {store.email}
                                </a>
                            </InfoTile>
                        ) : null}
                    </div>
                ) : null}

                {store.description ? (
                    <section className="surface rounded-2xl p-5 sm:p-6">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            Sobre
                        </p>
                        <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                            Sobre a loja
                        </h2>
                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                            {store.description}
                        </p>
                    </section>
                ) : null}

                {/* Catálogo */}
                <section className="space-y-5" aria-label="Produtos da loja">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            Catálogo
                        </p>
                        <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Produtos
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {products.length === 0
                                ? 'Ainda não existem produtos publicados nesta loja.'
                                : hasActiveFilters
                                  ? `A mostrar ${filteredProducts.length} de ${products.length} produto${products.length === 1 ? '' : 's'}`
                                  : `${products.length} produto${products.length === 1 ? '' : 's'} disponível${products.length === 1 ? '' : 'eis'}`}
                        </p>
                    </div>

                    {products.length > 0 ? (
                        <div className="surface space-y-4 rounded-2xl p-3 sm:p-4">
                            <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
                                <div className="relative flex-1">
                                    <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        value={query}
                                        onChange={event => setQuery(event.target.value)}
                                        placeholder="Pesquisar nesta loja..."
                                        aria-label="Pesquisar nesta loja"
                                        className="h-11 rounded-xl border-border/70 bg-background/60 pl-10 pr-10"
                                    />
                                    {query ? (
                                        <button
                                            type="button"
                                            onClick={() => setQuery('')}
                                            aria-label="Limpar pesquisa"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                        >
                                            <X className="size-4" />
                                        </button>
                                    ) : null}
                                </div>

                                <div className="relative md:w-52">
                                    <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <select
                                        value={sort}
                                        onChange={event => setSort(event.target.value as SortOption)}
                                        aria-label="Ordenar produtos"
                                        className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-border/70 bg-background/60 pl-10 pr-9 text-sm outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/15 [&>option]:bg-background [&>option]:text-foreground"
                                    >
                                        <option value="recent">Mais recentes</option>
                                        <option value="price_asc">Menor preço</option>
                                        <option value="price_desc">Maior preço</option>
                                        <option value="name_asc">Nome (A–Z)</option>
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                </div>
                            </div>

                            {categories.length > 0 ? (
                                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedCategory(null)}
                                        className={cn(
                                            'inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-all',
                                            !selectedCategory
                                                ? 'brand-gradient brand-gradient-text shadow-[0_10px_24px_-12px_rgba(14,165,233,0.9)]'
                                                : 'border border-border/70 bg-background/50 text-muted-foreground hover:border-primary/35 hover:text-foreground'
                                        )}
                                    >
                                        Todas
                                        <span
                                            className={cn(
                                                'rounded-full px-1.5 py-0.5 text-[10px] tabular-nums',
                                                !selectedCategory ? 'bg-black/10' : 'bg-muted'
                                            )}
                                        >
                                            {products.length}
                                        </span>
                                    </button>

                                    {categories.map(category => {
                                        const count = productCountByCategory.get(category.id) ?? 0
                                        const active = selectedCategory === category.id

                                        return (
                                            <button
                                                key={category.id}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedCategory(active ? null : category.id)
                                                }
                                                className={cn(
                                                    'inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-all',
                                                    active
                                                        ? 'brand-gradient brand-gradient-text shadow-[0_10px_24px_-12px_rgba(14,165,233,0.9)]'
                                                        : 'border border-border/70 bg-background/50 text-muted-foreground hover:border-primary/35 hover:text-foreground',
                                                    count === 0 && !active && 'opacity-60'
                                                )}
                                            >
                                                {category.name}
                                                <span
                                                    className={cn(
                                                        'rounded-full px-1.5 py-0.5 text-[10px] tabular-nums',
                                                        active ? 'bg-black/10' : 'bg-muted'
                                                    )}
                                                >
                                                    {count}
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>
                            ) : null}
                        </div>
                    ) : null}

                    {products.length === 0 ? (
                        <div className="surface flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-16 text-center">
                            <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                <PackageOpen className="size-6" />
                            </span>
                            <div>
                                <h3 className="text-base font-semibold">Ainda sem produtos</h3>
                                <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
                                    Esta loja ainda não publicou produtos. Volte em breve ou
                                    contacte a loja para mais informações.
                                </p>
                            </div>
                            {whatsappHref ? (
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="rounded-xl"
                                >
                                    <a
                                        href={whatsappHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle className="size-4" />
                                        Contactar loja
                                    </a>
                                </Button>
                            ) : null}
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="surface flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-14 text-center">
                            <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                <Search className="size-6" />
                            </span>
                            <div>
                                <h3 className="text-base font-semibold">
                                    Nenhum produto encontrado
                                </h3>
                                <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                                    Tente ajustar a pesquisa ou selecionar outra categoria.
                                </p>
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="rounded-xl"
                                onClick={clearFilters}
                            >
                                <X className="size-4" />
                                Limpar filtros
                            </Button>
                        </div>
                    ) : (
                        <ProductGrid products={filteredProducts} />
                    )}
                </section>
            </div>
        </div>
    )
}
