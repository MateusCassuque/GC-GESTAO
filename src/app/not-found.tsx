import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'
import { KShopLogo } from '@/components/brand/kshop-logo'

export const metadata = {
    title: 'Página não encontrada',
}

export default function NotFound() {
    return (
        <main className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#05070f] px-5 text-white">
            <div
                aria-hidden
                className="brand-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_35%,black_20%,transparent_100%)]"
            />
            <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[130px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 right-1/4 size-72 rounded-full bg-orange-500/10 blur-[120px]" />

            <div className="relative flex w-full max-w-lg flex-col items-center text-center">
                <Link href="/" className="mb-10 inline-flex" aria-label="KShop — início">
                    <KShopLogo />
                </Link>

                <p className="text-gradient text-[5.5rem] font-extrabold leading-none tracking-tighter sm:text-[7rem]">404</p>

                <h1 className="mt-2 text-2xl font-semibold tracking-tight">Esta página saiu do catálogo</h1>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                    O endereço que procura não existe ou foi movido. Volte ao início e continue a gerir a sua loja.
                </p>

                <Link
                    href="/"
                    className="brand-gradient mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#03101f] shadow-[0_18px_40px_-18px_rgba(34,184,255,0.9)] transition hover:brightness-110"
                >
                    <ArrowLeft className="size-4" />
                    Voltar ao início
                </Link>

                <Link
                    href="/store/products"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-sky-300"
                >
                    <Compass className="size-3.5" />
                    Explorar a loja
                </Link>
            </div>
        </main>
    )
}
