'use client'

import { useEffect, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStore } from '@/store'
import { SectionHeading } from './section-heading'

const priceLabel = (value: number) =>
    new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
        maximumFractionDigits: 0,
    }).format(value)

/** Planos usados enquanto a API não responde. */
const fallbackPlans = [
    {
        id: 'starter',
        name: 'Starter',
        desc: 'Para quem está a começar a vender.',
        price: 0,
        highlight: false,
        cta: 'Começar grátis',
        features: ['1 loja online', 'Até 25 produtos', 'Gestão de encomendas', 'Suporte por email'],
    },
    {
        id: 'business',
        name: 'Business',
        desc: 'O equilíbrio ideal para lojas em crescimento.',
        price: 15000,
        highlight: true,
        cta: 'Escolher Business',
        features: [
            'Tudo do Starter',
            'Produtos ilimitados',
            'Relatórios e finanças',
            'Gestão de entregas',
            'Até 5 utilizadores',
        ],
    },
    {
        id: 'pro',
        name: 'Pro',
        desc: 'Para equipas que gerem várias lojas.',
        price: 35000,
        highlight: false,
        cta: 'Falar com vendas',
        features: [
            'Tudo do Business',
            'Múltiplas lojas',
            'Permissões avançadas',
            'Integrações e API',
            'Suporte prioritário',
        ],
    },
]

export function KShopPricing() {
    const plans = useStore((s) => s.plans)
    const getPlans = useStore((s) => s.getPlans)

    useEffect(() => {
        getPlans?.().catch(() => {
            /* mantém os planos de exemplo */
        })
    }, [getPlans])

    const list = useMemo(() => {
        if (!plans?.length) return fallbackPlans

        return plans.map((p) => ({
            id: p.id,
            name: p.name,
            desc: p.desc ?? 'Plano KShop',
            price: p.price,
            highlight: Boolean(p.highlight),
            cta: p.cta ?? 'Escolher plano',
            features: Array.isArray(p.features) ? (p.features as string[]) : [],
        }))
    }, [plans])

    const columns =
        list.length <= 2
            ? 'sm:grid-cols-2'
            : list.length === 4
              ? 'sm:grid-cols-2 xl:grid-cols-4'
              : 'sm:grid-cols-3'

    return (
        <section id="planos" className="relative scroll-mt-24 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Planos"
                    title={
                        <>
                            Preços simples,{' '}
                            <span className="text-muted-foreground/70">sem surpresas</span>
                        </>
                    }
                    description="Escolha o plano certo para o momento do seu negócio. Pode mudar ou cancelar quando quiser, sem taxas escondidas."
                />

                <div className={cn('mx-auto mt-14 grid max-w-6xl gap-4', columns)}>
                    {list.map((plan, i) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 22 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.4, delay: i * 0.07 }}
                            className={cn(
                                'relative flex flex-col rounded-2xl border p-6 transition-colors',
                                plan.highlight
                                    ? 'border-sky-500/40 bg-gradient-to-b from-sky-500/[0.10] to-transparent shadow-[0_30px_80px_-40px_rgba(34,184,255,0.6)] dark:border-sky-400/40 dark:from-sky-500/[0.12]'
                                    : 'border-border bg-card/60 hover:border-sky-400/40'
                            )}
                        >
                            {plan.highlight ? (
                                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#03101f]">
                                    <Sparkles className="size-3" />
                                    Mais popular
                                </span>
                            ) : null}

                            <h3 className="text-base font-semibold text-foreground">{plan.name}</h3>
                            <p className="mt-1 min-h-10 text-xs leading-relaxed text-muted-foreground">{plan.desc}</p>

                            <div className="mt-5 flex items-end gap-1.5">
                                <span className="text-3xl font-semibold tracking-tight tabular-nums text-foreground">
                                    {plan.price === 0 ? 'Grátis' : priceLabel(plan.price)}
                                </span>
                                {plan.price !== 0 ? <span className="pb-1 text-xs text-muted-foreground">/ mês</span> : null}
                            </div>

                            <div className="my-5 h-px bg-border" />

                            <ul className="flex-1 space-y-2.5">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-start gap-2 text-xs text-foreground/85">
                                        <Check
                                            className={cn(
                                                'mt-0.5 size-3.5 shrink-0',
                                                plan.highlight
                                                    ? 'text-sky-500 dark:text-sky-300'
                                                    : 'text-emerald-500 dark:text-emerald-400'
                                            )}
                                        />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/cadastrar"
                                className={cn(
                                    'group mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all',
                                    plan.highlight
                                        ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-[#03101f] hover:shadow-[0_12px_30px_-12px_rgba(34,184,255,0.9)]'
                                        : 'border border-border bg-card/70 text-foreground/85 hover:bg-accent/70'
                                )}
                            >
                                {plan.cta}
                                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                    Sem taxas de adesão · Suporte em português · Dados protegidos
                </p>
            </div>
        </section>
    )
}
