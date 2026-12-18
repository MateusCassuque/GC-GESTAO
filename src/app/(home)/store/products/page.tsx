'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
    PackageSearch,
    RefreshCw,
    SearchX,
    SlidersHorizontal,
    Sparkles,
    X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn, formatCurrency } from '@/lib/utils'
import { useMarketplace } from '@/store/store/useMarktplace'
import ProductGrid from '../../components/store/product-grid'
import ProductSearch from '../../components/store/product-search'
import ProductFilters from '../../components/store/product-filters'
import ProductCategoryFilter from '../../components/store/product-filter-category'
import ProductFilterPrice from '../../components/store/product-filter-price'
import { ProductSkeleton } from '../../components/store/loading'

const SORT_LABELS: Record<string, string> = {
    price_asc: 'Menor preço',
    price_desc: 'Maior preço',
}

function FilterChip({
    label,
    onClear,
}: {
    label: React.ReactNode
    onClear: () => void
}) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 py-1 pl-3 pr-1.5 text-xs font-medium text-primary">
            {label}
            <button
                type="button"
                onClick={onClear}
                aria-label="Remover filtro"
                className="rounded-full p-0.5 transition-colors hover:bg-primary/15"
            >
                <X className="size-3.5" />
            </button>
        </span>
    )
}

export default function ProductsPage() {
    const { products, filters, loading, error, fetchMarktplace, setFilters, resetFilters } =
        useMarketplace()
    const [showFilters, setShowFilters] = useState(false)

    useEffect(() => {
        fetchMarktplace()
    }, [filters, fetchMarktplace])

    const list = useMemo(() => products ?? [], [products])

    const advancedFilterCount =
        (filters.category ? 1 : 0) +
        (filters.minPrice != null ? 1 : 0) +
        (filters.maxPrice != null ? 1 : 0)

    const hasAnyFilter = Boolean(
        filters.query ||
            filters.category ||
            filters.minPrice != null ||
            filters.maxPrice != null ||
            filters.sort
    )

    const priceLabel =
        filters.minPrice != null && filters.maxPrice != null
            ? `${formatCurrency(filters.minPrice)} — ${formatCurrency(filters.maxPrice)}`
            : filters.minPrice != null
              ? `A partir de ${formatCurrency(filters.minPrice)}`
              : filters.maxPrice != null
                ? `Até ${formatCurrency(filters.maxPrice)}`
                : null

    const isInitialLoading = loading && list.length === 0

    return (
        <div className="container mx-auto space-y-5 px-4 py-6 pb-16 sm:space-y-6 sm:py-10">
            {/* Cabeçalho */}
            <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-[#05070f] p-6 text-white sm:p-8">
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
                    className="absolute -right-16 -top-10 size-64 rounded-full bg-sky-500/20 blur-[110px]"
                />

                <div className="relative flex items-start gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10 text-sky-200">
                        <Sparkles className="size-5" />
                    </span>
                    <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-200/90">
                            Marketplace KShop
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                            Explorar produtos
                        </h1>
                        <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-300">
                            Descubra produtos de várias lojas KShop, compare preços e compre
                            diretamente com a loja.
                        </p>
                    </div>
                </div>
            </section>

            {/* Barra de pesquisa e filtros */}
            <div className="surface flex flex-col gap-2.5 rounded-2xl p-3 sm:flex-row sm:items-center">
                <ProductSearch />

                <div className="flex items-center gap-2">
                    <ProductFilters />

                    <Button
                        type="button"
                        variant={showFilters || advancedFilterCount > 0 ? 'default' : 'outline'}
                        onClick={() => setShowFilters((value) => !value)}
                        className="h-11 shrink-0 rounded-xl px-4"
                        aria-expanded={showFilters}
                    >
                        <SlidersHorizontal className="size-4" />
                        Filtros
                        {advancedFilterCount > 0 ? (
                            <span
                                className={cn(
                                    'ml-0.5 flex size-5 items-center justify-center rounded-full text-[10px] font-bold',
                                    showFilters || advancedFilterCount > 0
                                        ? 'bg-primary-foreground/15 text-primary-foreground'
                                        : 'bg-primary/10 text-primary'
                                )}
                            >
                                {advancedFilterCount}
                            </span>
                        ) : null}
                    </Button>
                </div>
            </div>

            <AnimatePresence initial={false}>
                {showFilters ? (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="surface space-y-4 rounded-2xl p-4">
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-semibold">Filtros avançados</p>
                                {advancedFilterCount > 0 ? (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFilters({
                                                category: undefined,
                                                minPrice: undefined,
                                                maxPrice: undefined,
                                            })
                                        }
                                        className="text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
                                    >
                                        Limpar avançados
                                    </button>
                                ) : null}
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                        Categoria
                                    </label>
                                    <ProductCategoryFilter />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                        Intervalo de preço
                                    </label>
                                    <ProductFilterPrice />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : null}
            </AnimatePresence>

            {/* Filtros ativos */}
            {hasAnyFilter ? (
                <div className="flex flex-wrap items-center gap-2">
                    {filters.query ? (
                        <FilterChip
                            label={`Pesquisa: “${filters.query}”`}
                            onClear={() => setFilters({ query: undefined })}
                        />
                    ) : null}

                    {filters.category ? (
                        <FilterChip
                            label={`Categoria: ${
                                filters.category.charAt(0) + filters.category.slice(1).toLowerCase()
                            }`}
                            onClear={() => setFilters({ category: undefined })}
                        />
                    ) : null}

                    {priceLabel ? (
                        <FilterChip
                            label={`Preço: ${priceLabel}`}
                            onClear={() =>
                                setFilters({ minPrice: undefined, maxPrice: undefined })
                            }
                        />
                    ) : null}

                    {filters.sort ? (
                        <FilterChip
                            label={`Ordenação: ${SORT_LABELS[filters.sort] ?? filters.sort}`}
                            onClear={() => setFilters({ sort: undefined })}
                        />
                    ) : null}

                    <button
                        type="button"
                        onClick={resetFilters}
                        className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive"
                    >
                        <X className="size-3.5" />
                        Limpar tudo
                    </button>
                </div>
            ) : null}

            {/* Resultados */}
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                    {isInitialLoading
                        ? 'A carregar produtos...'
                        : `${list.length} produto${list.length === 1 ? '' : 's'} encontrado${list.length === 1 ? '' : 's'}`}
                </p>
                {loading && list.length > 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <RefreshCw className="size-3.5 animate-spin" />
                        A actualizar...
                    </span>
                ) : null}
            </div>

            {isInitialLoading ? (
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <ProductSkeleton key={index} />
                    ))}
                </div>
            ) : error ? (
                <div className="surface flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-14 text-center">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive ring-1 ring-destructive/15">
                        <SearchX className="size-6" />
                    </span>
                    <div>
                        <h2 className="text-base font-semibold">Não foi possível carregar os produtos</h2>
                        <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                            {error}
                        </p>
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-xl"
                        onClick={() => fetchMarktplace()}
                    >
                        <RefreshCw className="size-4" />
                        Tentar novamente
                    </Button>
                </div>
            ) : list.length === 0 ? (
                <div className="surface flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-14 text-center">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <PackageSearch className="size-6" />
                    </span>
                    <div>
                        <h2 className="text-base font-semibold">Nenhum produto encontrado</h2>
                        <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                            {hasAnyFilter
                                ? 'Não encontrámos produtos que correspondam aos filtros selecionados. Experimente ajustar ou limpar os filtros.'
                                : 'Ainda não há produtos disponíveis no marketplace. Volte em breve.'}
                        </p>
                    </div>
                    {hasAnyFilter ? (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-xl"
                            onClick={resetFilters}
                        >
                            <X className="size-4" />
                            Limpar filtros
                        </Button>
                    ) : null}
                </div>
            ) : (
                <div
                    className={cn(
                        'transition-opacity duration-200',
                        loading && 'pointer-events-none opacity-60'
                    )}
                >
                    <ProductGrid products={list} />
                </div>
            )}
        </div>
    )
}
