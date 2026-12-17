'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, MonitorSmartphone, PanelTop, Store } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DashboardMock, StorefrontMock } from './mock'
import { SectionHeading } from './section-heading'

const tabs = [
    { id: 'painel', label: 'Painel de gestão', icon: PanelTop },
    { id: 'loja', label: 'Loja online', icon: Store },
] as const

const bullets = {
    painel: [
        'Vendas, encomendas e clientes num só ecrã',
        'Stock da loja e dos entregadores sempre actualizado',
        'Relatórios de lucro e desempenho em tempo real',
        'Permissões por função para toda a equipa',
    ],
    loja: [
        'Catálogo com variantes, preços e promoções',
        'Carrinho e checkout simples, pensados para mobile',
        'Pesquisa, filtros e produtos relacionados',
        'Avaliações de clientes em cada produto',
    ],
}

export function KShopDemo() {
    const [tab, setTab] = useState<'painel' | 'loja'>('painel')

    return (
        <section
            id="demonstracao"
            className="relative scroll-mt-24 overflow-hidden border-y border-border bg-muted/40 py-20 sm:py-28"
        >
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-sky-500/[0.07] blur-[110px] dark:bg-sky-500/10" />
                <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-orange-500/[0.07] blur-[110px] dark:bg-orange-500/10" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                    <div>
                        <SectionHeading
                            align="left"
                            eyebrow="Demonstração"
                            title={
                                <>
                                    Veja a KShop{' '}
                                    <span className="text-muted-foreground/70">por dentro</span>
                                </>
                            }
                            description="O mesmo produto, duas experiências: uma loja bonita para os seus clientes e um painel claro para você gerir tudo."
                        />

                        <div className="mt-7 inline-flex rounded-xl border border-border bg-card/70 p-1">
                            {tabs.map((t) => {
                                const Icon = t.icon
                                const active = tab === t.id

                                return (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => setTab(t.id)}
                                        className={cn(
                                            'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors',
                                            active
                                                ? 'bg-background text-foreground shadow-sm ring-1 ring-border'
                                                : 'text-muted-foreground hover:text-foreground'
                                        )}
                                    >
                                        <Icon className="size-3.5" />
                                        {t.label}
                                    </button>
                                )
                            })}
                        </div>

                        <ul className="mt-6 space-y-3">
                            {bullets[tab].map((b) => (
                                <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                                    <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300">
                                        <Check className="size-3" />
                                    </span>
                                    {b}
                                </li>
                            ))}
                        </ul>

                        <p className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground">
                            <MonitorSmartphone className="size-3.5" />
                            Funciona perfeitamente no telemóvel, tablet e computador.
                        </p>
                    </div>

                    <motion.div
                        key={tab}
                        initial={{ opacity: 0, y: 24, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                    >
                        <div aria-hidden className="absolute -inset-6 rounded-[3rem] bg-sky-500/10 blur-3xl" />
                        <div className="relative rounded-[1.4rem] border border-border bg-card/70 p-1.5 shadow-[0_40px_120px_-50px_rgba(2,8,23,0.35)] backdrop-blur sm:p-2 dark:shadow-[0_40px_120px_-45px_rgba(0,0,0,0.95)]">
                            {tab === 'painel' ? <DashboardMock /> : <StorefrontMock />}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
