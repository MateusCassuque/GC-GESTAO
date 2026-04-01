import Benefits from "./components/home/components/benefits";
import CTA from "./components/home/components/cta";
import Demo from "./components/home/components/demo";
import Features from "./components/home/components/features";
import Footer from "./components/home/components/footer";
import Hero from "./components/home/components/hero";
import HowItWorks from "./components/home/components/how-it-works";
import Pricing from "./components/home/components/pricing";
import ProblemSolution from "./components/home/components/problem-solution";
import SocialProof from "./components/home/components/social-proof";
import Testimonials from "./components/home/components/testimonials";

export default function LandingPage() {
    return (
        <main className="flex flex-col max-h-screen overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-orange-500/20 blur-3xl" />
            <div className="relative max-h-screen overflow-auto">
                <Hero />
                <SocialProof />
                <ProblemSolution />
                <Features />
                <HowItWorks />
                <Benefits />
                <Pricing />
                <Testimonials />
                <CTA />
                <Footer />
            </div>
        </main>
    )
}