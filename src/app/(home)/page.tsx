import Benefits from "./components/home/components/benefits"
import FakeDashboard from "./components/home/components/demo"
import Footer from "./components/home/components/footer"
import DashboardPreview from "./components/home/components/landing/dashboard-preview"
import FinalCTA from "./components/home/components/landing/final-cta"
import Hero from "./components/home/components/landing/hero"
import Pricing from "./components/home/components/landing/pricing"
import Problem from "./components/home/components/landing/problem"
import SocialProof from "./components/home/components/landing/social-proof"
import Solution from "./components/home/components/landing/solution"
import StickyCtaMobile from "./components/home/components/landing/sticky-cta-mobile"
import ValueProposition from "./components/home/components/landing/value-proposition"

export default function LandingPage() {
    return (
        <main className="flex flex-col max-h-screen overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-red-500/20 via-transparent to-orange-400/20 blur-3xl" />
            <div className="relative max-h-screen overflow-auto">
                <Hero />
                <ValueProposition /> {/* NOVA SEÇÃO ESTRATÉGICA */}
                <DashboardPreview />
                <Problem />
                <Solution />
                <SocialProof />
                <Pricing isLand/>
                <Benefits />
                <FinalCTA />

                <Footer />
                <StickyCtaMobile />
            </div>
        </main>
    )
}