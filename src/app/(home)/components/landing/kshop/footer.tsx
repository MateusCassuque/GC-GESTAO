import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { KShopLogo } from './logo'

const columns = [
    {
        title: 'Produto',
        links: [
            { label: 'Recursos', href: '#recursos' },
            { label: 'Como funciona', href: '#como-funciona' },
            { label: 'Demonstração', href: '#demonstracao' },
            { label: 'Planos', href: '#planos' },
        ],
    },
    {
        title: 'Empresa',
        links: [
            { label: 'Sobre a KShop', href: '#' },
            { label: 'Contacto', href: '#' },
            { label: 'Termos de uso', href: '/termos' },
            { label: 'Privacidade', href: '/privacidade' },
        ],
    },
]

export function KShopFooter() {
    return (
        <footer className="relative border-t border-border bg-muted/40">
            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
                <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                    <div>
                        <Link href="/" aria-label="KShop — início">
                            <KShopLogo variant="auto" />
                        </Link>

                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                            A plataforma que ajuda empreendedores angolanos a criar, gerir e fazer crescer a sua loja
                            online.
                        </p>

                        <div className="mt-5 flex gap-2">
                            {[
                                { icon: Facebook, label: 'Facebook' },
                                { icon: Instagram, label: 'Instagram' },
                                { icon: Linkedin, label: 'LinkedIn' },
                            ].map((s) => {
                                const Icon = s.icon
                                return (
                                    <a
                                        key={s.label}
                                        href="#"
                                        aria-label={s.label}
                                        className="flex size-9 items-center justify-center rounded-xl border border-border bg-card/60 text-muted-foreground transition-colors hover:border-sky-400/40 hover:text-sky-600 dark:hover:text-sky-300"
                                    >
                                        <Icon className="size-4" />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    {columns.map((c) => (
                        <div key={c.title}>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">{c.title}</p>
                            <ul className="mt-4 space-y-2.5">
                                {c.links.map((l) => (
                                    <li key={l.label}>
                                        <Link
                                            href={l.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">Contacto</p>
                        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2.5">
                                <Mail className="size-4 text-muted-foreground/70" />
                                <a href="mailto:ola@kshop.ao" className="transition-colors hover:text-foreground">
                                    ola@kshop.ao
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="size-4 text-muted-foreground/70" />
                                <a href="tel:+244900000000" className="transition-colors hover:text-foreground">
                                    +244 900 000 000
                                </a>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground/70" />
                                Luanda, Angola
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
                    <p>© {new Date().getFullYear()} KShop · Kodeza Lda. Todos os direitos reservados.</p>
                    <p className="flex items-center gap-1.5">
                        Feito com <span className="text-orange-400">♥</span> em Angola
                    </p>
                </div>
            </div>
        </footer>
    )
}
