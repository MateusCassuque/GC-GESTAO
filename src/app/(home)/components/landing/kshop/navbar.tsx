'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, LogIn, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { KShopLogo } from './logo'
import { ThemeToggle } from './theme-toggle'

const links = [
    { label: 'Recursos', href: '#recursos' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Demonstração', href: '#demonstracao' },
    { label: 'Planos', href: '#planos' },
]

export function KShopNavbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 transition-all duration-300',
                scrolled
                    ? 'border-b border-border bg-background/80 backdrop-blur-2xl'
                    : 'border-b border-transparent bg-transparent'
            )}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-20">
                <Link href="/" aria-label="KShop — início" className="shrink-0">
                    <KShopLogo variant="auto" />
                </Link>

                <nav className="hidden items-center gap-1 lg:flex">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden items-center gap-2 lg:flex">
                    <ThemeToggle />

                    <Link
                        href="/entrar"
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent/70 hover:text-foreground"
                    >
                        <LogIn className="size-4" />
                        Entrar
                    </Link>

                    <Link
                        href="/cadastrar"
                        className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#03101f] shadow-[0_8px_24px_-8px_rgba(34,184,255,0.8)] transition-all hover:shadow-[0_12px_32px_-8px_rgba(34,184,255,0.9)]"
                    >
                        Criar loja grátis
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                        aria-expanded={open}
                        className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card/70 text-foreground"
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
            </div>

            {/* menu mobile */}
            <div
                className={cn(
                    'overflow-hidden border-t border-border bg-background/95 backdrop-blur-2xl transition-all duration-300 lg:hidden',
                    open ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent opacity-0'
                )}
            >
                <div className="mx-auto max-w-7xl space-y-1 px-5 py-4">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent/70 hover:text-foreground"
                        >
                            {l.label}
                        </a>
                    ))}

                    <div className="grid gap-2 pt-3">
                        <Link
                            href="/entrar"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground"
                        >
                            <LogIn className="size-4" /> Entrar
                        </Link>
                        <Link
                            href="/cadastrar"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#03101f]"
                        >
                            Criar loja grátis <ArrowRight className="size-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
