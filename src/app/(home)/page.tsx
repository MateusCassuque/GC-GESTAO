import Benefits from "./components/landing/benefits"
import FakeDashboard from "./components/landing/demo"
import Footer from "./components/landing/footer"
import DashboardPreview from "./components/landing/dashboard-preview"
import FinalCTA from "./components/landing/final-cta"
import Hero from "./components/landing/hero"
import Pricing from "./components/landing/pricing"
import Problem from "./components/landing/problem"
import SocialProof from "./components/landing/social-proof"
import Solution from "./components/landing/solution"
import StickyCtaMobile from "./components/landing/sticky-cta-mobile"
import ValueProposition from "./components/landing/value-proposition"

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
                <Pricing isLand />
                <Benefits />
                <FinalCTA />

                <Footer />
                <StickyCtaMobile />
            </div>
        </main>
    )
}