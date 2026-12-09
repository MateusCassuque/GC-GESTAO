import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { KShopLogo } from '@/components/brand/kshop-logo'

export const metadata = {
    title: 'Termos e Condições',
    description: 'Leia os termos de uso da plataforma'
}

export default function LegalLayout({
    children
}: {
    children: React.ReactNode
}) {
    return (
        <div className="relative min-h-screen overflow-hidden bg-[#05070f] text-white">
            <div aria-hidden className="brand-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_25%,transparent_100%)]" />
            <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[120px]" />

            <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-[260px_1fr]">

                {/* Sidebar */}
                <aside className="sticky top-20 h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                    <Link href="/" aria-label="KShop — início" className="mb-5 inline-flex">
                        <KShopLogo />
                    </Link>

                    <h2 className="mb-4 text-lg font-semibold">Legal</h2>

                    <nav className="flex flex-col gap-2 text-sm text-slate-300">
                        <Link href="/termos" className="transition-colors hover:text-sky-300">
                            Termos e Condições
                        </Link>
                        <Link href="/privacidade" className="transition-colors hover:text-sky-300">
                            Política de Privacidade
                        </Link>
                        <Link href="/" className="flex gap-4 transition-colors hover:text-sky-300">
                            <ArrowLeft />
                            Voltar
                        </Link>
                    </nav>
                </aside>

                {/* Conteúdo */}
                <main className="rounded-2xl border border-white/10 bg-[#070c19]/80 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl md:p-10">
                    {children}
                </main>
            </div>
        </div>
    )
}
