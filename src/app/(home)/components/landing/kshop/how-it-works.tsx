'use client'

import { motion } from 'framer-motion'
import { ArrowRight, PackagePlus, Share2, Wallet } from 'lucide-react'
import Link from 'next/link'
import { SectionHeading } from './section-heading'

const steps = [
    {
        icon: PackagePlus,
        title: 'Crie a loja e adicione produtos',
        desc: 'Escolha o nome, carregue o logotipo e adicione os primeiros produtos com fotos, preços e variantes. Sem código, sem complicações.',
    },
    {
        icon: Share2,
        title: 'Partilhe o seu link',
        desc: 'A sua loja fica disponível num endereço próprio, pronta para partilhar no WhatsApp, Instagram ou onde os seus clientes estiverem.',
    },
    {
        icon: Wallet,
        title: 'Receba encomendas e venda',
        desc: 'Acompanhe cada pedido, confirme pagamentos, atribua entregas e veja o seu negócio crescer num painel só.',
    },
]

export function KShopHowItWorks() {
    return (
        <section id="como-funciona" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-0 h-px w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Como funciona"
                    title={
                        <>
                            Da ideia à primeira venda em{' '}
                            <span className="text-slate-500">três passos</span>
                        </>
                    }
                    description="Não precisa de equipa técnica nem de conhecimentos avançados. Em poucos minutos a sua loja está no ar."
                />

                <div className="relative mt-14 grid gap-4 md:grid-cols-3">
                    {/* linha de ligação */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-9 hidden h-px bg-gradient-to-r from-sky-500/40 via-white/15 to-sky-500/40 md:block"
                    />

                    {steps.map((s, i) => {
                        const Icon = s.icon

                        return (
                            <motion.div
                                key={s.title}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.45, delay: i * 0.1 }}
                                className="relative rounded-2xl border border-white/10 bg-[#070c19]/80 p-6 backdrop-blur"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="relative flex size-12 items-center justify-center rounded-xl border border-sky-400/20 bg-gradient-to-br from-sky-400/15 to-blue-700/10 text-sky-300">
                                        <Icon className="size-5" />
                                    </span>
                                    <span className="text-4xl font-semibold tabular-nums leading-none text-white/[0.07]">
                                        0{i + 1}
                                    </span>
                                </div>

                                <h3 className="mt-5 text-base font-semibold tracking-tight text-white">{s.title}</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                            </motion.div>
                        )
                    })}
                </div>

                <div className="mt-10 flex justify-center">
                    <Link
                        href="/cadastrar"
                        className="group inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.07]"
                    >
                        Começar agora — é grátis
                        <ArrowRight className="size-4 text-sky-300 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
