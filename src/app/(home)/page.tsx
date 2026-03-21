import Features from "./components/home/components/features";
import Hero from "./components/home/components/hero";

export default function LandingPage() {
    return (
        <main className="flex flex-col">
            <Hero />
            {/* <SocialProof />
            <ProblemSolution /> */}
            <Features />
            {/* <HowItWorks />
            <Demo />
            <Benefits />
            <Pricing />
            <Testimonials />
            <CTA />
            <Footer /> */}
        </main>
    )
}