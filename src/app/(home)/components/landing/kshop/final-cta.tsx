import Link from 'next/link'
import { ArrowRight, Store } from 'lucide-react'

export function KShopFinalCta() {
    return (
        <section className="relative px-5 py-20 sm:px-6 sm:py-28">
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
                {/* brilhos */}
                <div aria-hidden className="pointer-events-none absolute inset-0">
                    <div className="absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[110px] dark:bg-sky-500/25" />
                    <div className="absolute -bottom-24 right-0 h-56 w-72 rounded-full bg-orange-500/10 blur-[100px] dark:bg-orange-500/20" />
                    <div
                        className="absolute inset-0 opacity-[0.10] dark:opacity-[0.15]"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.2) 1px, transparent 1px)',
                            backgroundSize: '48px 48px',
                            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%)',
                            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 100%)',
                        }}
                    />
                </div>

                <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-medium text-muted-foreground">
                        <span className="size-1.5 rounded-full bg-orange-400" />
                        Comece hoje, venda amanhã
                    </span>

                    <h2 className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-5xl">
                        A sua próxima venda pode estar{' '}
                        <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-blue-500">
                            a um clique
                        </span>
                        .
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Crie a sua loja online em minutos, sem custos iniciais. Junte-se aos empreendedores que já
                        estão a crescer com a KShop.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link
                            href="/cadastrar"
                            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-7 text-sm font-semibold text-[#03101f] shadow-[0_16px_40px_-12px_rgba(34,184,255,0.85)] transition-all hover:shadow-[0_20px_50px_-12px_rgba(34,184,255,1)] sm:w-auto"
                        >
                            <Store className="size-4" />
                            Criar a minha loja grátis
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>

                        <Link
                            href="/entrar"
                            className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-border bg-background/60 px-6 text-sm font-medium text-foreground/85 backdrop-blur transition-colors hover:bg-accent/70 sm:w-auto"
                        >
                            Já tenho conta
                        </Link>
                    </div>

                    <p className="mt-5 text-xs text-muted-foreground">
                        Sem cartão de crédito · Configuração em 5 minutos · Suporte em português
                    </p>
                </div>
            </div>
        </section>
    )
}
