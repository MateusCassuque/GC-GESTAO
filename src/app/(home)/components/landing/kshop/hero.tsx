'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Check, PlayCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { DashboardMock } from './mock'

const trust = ['Sem cartão de crédito', 'Pronto em 5 minutos', 'Suporte em português']

export function KShopHero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
            {/* fundo */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(148,163,184,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.10) 1px, transparent 1px)',
                        backgroundSize: '58px 58px',
                        maskImage: 'radial-gradient(ellipse 75% 55% at 50% 0%, black 35%, transparent 100%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 75% 55% at 50% 0%, black 35%, transparent 100%)',
                    }}
                />
                <div className="absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px] dark:bg-sky-500/20" />
                <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-cyan-400/[0.07] blur-[100px] dark:bg-cyan-400/10" />
                <div className="absolute top-40 left-0 h-64 w-64 rounded-full bg-orange-500/[0.07] blur-[100px] dark:bg-orange-500/10" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
                    >
                        <span className="relative flex size-1.5">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                        </span>
                        Já disponível em Angola
                        <Sparkles className="size-3.5 text-sky-500 dark:text-sky-300" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.05 }}
                        className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.4rem]"
                    >
                        A sua loja online,{' '}
                        <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500">
                            pronta para vender
                        </span>{' '}
                        em minutos.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.12 }}
                        className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
                    >
                        A <span className="font-semibold text-foreground">KShop</span> junta catálogo, encomendas, pagamentos,
                        stock e entregas numa só plataforma — simples de usar e feita para empreendedores angolanos.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.18 }}
                        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
                    >
                        <Link
                            href="/cadastrar"
                            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-7 text-sm font-semibold text-[#03101f] shadow-[0_16px_40px_-12px_rgba(34,184,255,0.85)] transition-all hover:shadow-[0_20px_50px_-12px_rgba(34,184,255,1)] sm:w-auto"
                        >
                            Criar a minha loja
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>

                        <a
                            href="#demonstracao"
                            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-6 text-sm font-medium text-foreground/85 backdrop-blur transition-colors hover:bg-accent/70 sm:w-auto"
                        >
                            <PlayCircle className="size-4 text-sky-500 dark:text-sky-300" />
                            Ver demonstração
                        </a>
                    </motion.div>

                    <motion.ul
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
                    >
                        {trust.map((t) => (
                            <li key={t} className="inline-flex items-center gap-1.5">
                                <Check className="size-3.5 text-emerald-500 dark:text-emerald-400" />
                                {t}
                            </li>
                        ))}
                    </motion.ul>
                </div>

                {/* mock com cartões flutuantes */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto mt-14 max-w-5xl lg:mt-20"
                >
                    <div aria-hidden className="absolute -inset-x-10 -bottom-10 top-10 rounded-[3rem] bg-sky-500/10 blur-3xl" />

                    <div className="relative rounded-[1.4rem] border border-border bg-card/70 p-1.5 shadow-[0_40px_120px_-50px_rgba(2,8,23,0.35)] backdrop-blur sm:p-2 dark:shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
                        <DashboardMock />
                    </div>

                    {/* cartão flutuante — pedido */}
                    <motion.div
                        animate={{ y: [0, -9, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -left-10 -top-24 hidden w-52 rounded-xl border border-border bg-popover/90 p-3 shadow-[0_20px_50px_-20px_rgba(2,8,23,0.35)] backdrop-blur-xl min-[1400px]:block dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
                    >
                        <div className="flex items-center gap-2">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300">
                                <BadgeCheck className="size-3.5" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[10px] font-semibold text-foreground">Novo pedido</p>
                                <p className="text-[9px] text-muted-foreground">Vestido Floral · agora</p>
                            </div>
                        </div>
                        <p className="mt-2 text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-300">+ 18 500 Kz</p>
                    </motion.div>

                    {/* cartão flutuante — pagamento */}
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -right-8 bottom-14 hidden w-48 rounded-xl border border-border bg-popover/90 p-3 shadow-[0_20px_50px_-20px_rgba(2,8,23,0.35)] backdrop-blur-xl min-[1400px]:block dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
                    >
                        <div className="flex items-center gap-2">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300">
                                <ShieldCheck className="size-3.5" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold text-foreground">Pagamento confirmado</p>
                                <p className="text-[9px] text-muted-foreground">Transferência · Kz 42 000</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
