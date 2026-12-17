'use client'

import { motion } from 'framer-motion'
import {
    BarChart3,
    Bike,
    Boxes,
    CreditCard,
    ShieldCheck,
    ShoppingBag,
    Store,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const features = [
    {
        icon: Store,
        title: 'A sua loja, com a sua identidade',
        desc: 'Link próprio, logotipo, cores e catálogo — pronto a partilhar em segundos.',
        span: 'lg:col-span-2',
        visual: 'store',
    },
    {
        icon: ShoppingBag,
        title: 'Encomendas em tempo real',
        desc: 'Receba, confirme e acompanhe cada pedido do início à entrega.',
        visual: 'orders',
    },
    {
        icon: CreditCard,
        title: 'Pagamentos flexíveis',
        desc: 'Transferência, pagamento na entrega e métodos configuráveis.',
    },
    {
        icon: Boxes,
        title: 'Stock sempre certo',
        desc: 'Saiba o que tem em loja e com os entregadores, sem contas manuais.',
    },
    {
        icon: Bike,
        title: 'Entregas organizadas',
        desc: 'Atribua entregadores e acompanhe o estado em tempo real.',
    },
    {
        icon: BarChart3,
        title: 'Relatórios claros',
        desc: 'Vendas, lucros e desempenho em gráficos fáceis de entender.',
    },
    {
        icon: ShieldCheck,
        title: 'Equipa e permissões',
        desc: 'Convide a sua equipa e defina exactamente o que cada pessoa pode ver e fazer.',
        span: 'lg:col-span-2',
        visual: 'team',
    },
]

export function KShopFeatures() {
    return (
        <section id="recursos" className="relative scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Recursos"
                    title={
                        <>
                            Tudo o que a sua loja precisa,{' '}
                            <span className="text-muted-foreground/70">sem complicações</span>
                        </>
                    }
                    description="Uma plataforma pensada para o dia-a-dia do comércio em Angola — do primeiro produto à entrega final."
                />

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((f, i) => {
                        const Icon = f.icon

                        return (
                            <motion.article
                                key={f.title}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                                className={cn(
                                    'group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6',
                                    'transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-card',
                                    f.span
                                )}
                            >
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-sky-500/[0.07] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-sky-500/10"
                                />

                                <div className="relative">
                                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/15 to-blue-600/10 text-sky-600 ring-1 ring-border dark:from-sky-400/20 dark:to-blue-600/10 dark:text-sky-300 dark:ring-white/10">
                                        <Icon className="size-5" />
                                    </span>

                                    <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                                        {f.title}
                                    </h3>
                                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                                        {f.desc}
                                    </p>

                                    {f.visual === 'store' ? <StoreVisual /> : null}
                                    {f.visual === 'orders' ? <OrdersVisual /> : null}
                                    {f.visual === 'team' ? <TeamVisual /> : null}
                                </div>
                            </motion.article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

function StoreVisual() {
    const products = [
        { n: 'Vestido Floral', p: '18 500 Kz', g: 'from-sky-500/25 via-sky-500/10 dark:from-sky-500/40 dark:via-sky-500/10' },
        { n: 'Ténis Branco', p: '42 000 Kz', g: 'from-cyan-400/25 via-cyan-400/10 dark:from-cyan-400/35 dark:via-cyan-400/10' },
        { n: 'Relógio Premium', p: '95 000 Kz', g: 'from-orange-500/25 via-orange-500/10 dark:from-orange-500/35 dark:via-orange-500/10' },
    ]

    return (
        <div className="mt-5 overflow-hidden rounded-xl border border-border bg-muted/50">
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
                <span className="size-2 rounded-full bg-muted-foreground/30" />
                <span className="size-2 rounded-full bg-muted-foreground/30" />
                <span className="mx-auto rounded bg-background px-3 py-0.5 text-[9px] text-muted-foreground">
                    kshop.ao/dza-tudo
                </span>
            </div>
            <div className="grid grid-cols-3 gap-2 p-3">
                {products.map((p) => (
                    <div key={p.n} className="min-w-0 rounded-lg border border-border bg-card/70">
                        <div className={cn('aspect-[4/3] rounded-t-lg bg-gradient-to-br to-transparent', p.g)} />
                        <div className="px-2 py-1.5">
                            <p className="truncate text-[10px] font-medium text-foreground">{p.n}</p>
                            <p className="truncate text-[9px] tabular-nums text-muted-foreground">{p.p}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function OrdersVisual() {
    const rows = [
        {
            n: 'Vestido Floral',
            s: 'Entregue',
            c: 'text-emerald-600 bg-emerald-500/10 dark:text-emerald-300 dark:bg-emerald-400/10',
            v: '18 500 Kz',
        },
        {
            n: 'Ténis Branco',
            s: 'Em rota',
            c: 'text-sky-600 bg-sky-500/10 dark:text-sky-300 dark:bg-sky-400/10',
            v: '42 000 Kz',
        },
        {
            n: 'Relógio Premium',
            s: 'Pendente',
            c: 'text-amber-600 bg-amber-500/10 dark:text-amber-300 dark:bg-amber-400/10',
            v: '95 000 Kz',
        },
    ]

    return (
        <div className="mt-5 space-y-1.5">
            {rows.map((o) => (
                <div
                    key={o.n}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card/70 px-2.5 py-2"
                >
                    <ShoppingBag className="size-3 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate text-[10px] text-foreground/85">{o.n}</span>
                    <span className="hidden text-[9px] tabular-nums text-muted-foreground sm:block">{o.v}</span>
                    <span className={cn('rounded-full px-1.5 py-0.5 text-[9px] font-medium', o.c)}>{o.s}</span>
                </div>
            ))}

            <div className="flex items-center justify-between rounded-lg border border-dashed border-border px-2.5 py-2 text-[10px]">
                <span className="text-muted-foreground">Hoje</span>
                <span className="font-semibold tabular-nums text-emerald-600 dark:text-emerald-300">+ Kz 155 500</span>
            </div>
        </div>
    )
}

function TeamVisual() {
    return (
        <div className="mt-5 flex items-center gap-3">
            <div className="flex -space-x-2">
                {['G', 'P', 'A', 'M'].map((l, i) => (
                    <span
                        key={i}
                        className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-sky-500/40 to-blue-700/40 text-[10px] font-semibold text-white"
                    >
                        {l}
                    </span>
                ))}
            </div>
            <div className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">4 membros</span> · permissões por função
            </div>
        </div>
    )
}
