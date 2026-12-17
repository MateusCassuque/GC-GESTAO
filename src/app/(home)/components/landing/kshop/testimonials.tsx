'use client'

import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { SectionHeading } from './section-heading'

const testimonials = [
    {
        name: 'José Sambuanda',
        role: 'Loja de electrónica · Luanda',
        initials: 'JS',
        quote: 'Fiz as minhas primeiras vendas em dois dias. Hoje recebo praticamente todas as encomendas pela loja e já não perco pedidos no WhatsApp.',
    },
    {
        name: 'Ana Bela Cordeiro',
        role: 'Moda & acessórios · Benguela',
        initials: 'AC',
        quote: 'Consigo organizar tudo pelo telemóvel. O stock, os pagamentos e as entregas estão no mesmo sítio — poupei horas de trabalho por semana.',
    },
    {
        name: 'Edgar Afonso',
        role: 'Casa & decoração · Huambo',
        initials: 'EA',
        quote: 'Comecei sem saber quase nada e a plataforma foi simples desde o início. O painel mostra-me exactamente o que está a vender melhor.',
    },
]

export function KShopTestimonials() {
    return (
        <section className="relative overflow-hidden py-20 sm:py-28">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="mx-auto max-w-7xl px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Histórias"
                    title={
                        <>
                            Quem já vende com a KShop{' '}
                            <span className="text-muted-foreground/70">não volta atrás</span>
                        </>
                    }
                    description="Empreendedores de todo o país usam a KShop todos os dias para vender mais e gerir melhor."
                />

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <motion.figure
                            key={t.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            className="relative flex flex-col rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-sky-400/40"
                        >
                            <Quote className="size-5 text-sky-500/50" />

                            <div className="mt-3 flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, s) => (
                                    <Star key={s} className="size-3.5 fill-amber-400 text-amber-400" />
                                ))}
                            </div>

                            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                                “{t.quote}”
                            </blockquote>

                            <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                                <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500/40 to-blue-700/40 text-[11px] font-semibold text-white ring-1 ring-border">
                                    {t.initials}
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-foreground">{t.name}</p>
                                    <p className="text-[11px] text-muted-foreground">{t.role}</p>
                                </div>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    )
}
