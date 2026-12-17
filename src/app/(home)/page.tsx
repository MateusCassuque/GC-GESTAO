import { KShopNavbar } from "./components/landing/kshop/navbar"
import { KShopHero } from "./components/landing/kshop/hero"
import { KShopSocial } from "./components/landing/kshop/social"
import { KShopFeatures } from "./components/landing/kshop/features"
import { KShopHowItWorks } from "./components/landing/kshop/how-it-works"
import { KShopDemo } from "./components/landing/kshop/demo"
import { KShopTestimonials } from "./components/landing/kshop/testimonials"
import { KShopPricing } from "./components/landing/kshop/pricing"
import { KShopFaq } from "./components/landing/kshop/faq"
import { KShopFinalCta } from "./components/landing/kshop/final-cta"
import { KShopFooter } from "./components/landing/kshop/footer"
import { KShopStickyCta } from "./components/landing/kshop/sticky-cta"

export const metadata = {
    title: { absolute: 'KShop — A sua loja online, pronta para vender' },
    description:
        'Crie a sua loja online em minutos. Catálogo, encomendas, pagamentos, stock e entregas numa só plataforma, feita para empreendedores angolanos.',
}

export default function LandingPage() {
    return (
        <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-sky-400/30 selection:text-foreground">
            <KShopNavbar />

            <main>
                <KShopHero />
                <KShopSocial />
                <KShopFeatures />
                <KShopHowItWorks />
                <KShopDemo />
                <KShopTestimonials />
                <KShopPricing />
                <KShopFaq />
                <KShopFinalCta />
            </main>

            <KShopFooter />
            <KShopStickyCta />
        </div>
    )
}
