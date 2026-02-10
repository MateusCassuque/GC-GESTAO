'use client'

import Sobre from "@/components/LandingPage/Sobre"
import ComoFunciona from "@/components/LandingPage/ComoFunciona"
import Beneficios from "@/components/LandingPage/Beneficios"
import CallToAction from "@/components/LandingPage/CallToAction"
import FooterTop from "./LandingPage/FooterTop"
import { Header } from "./shared"

export default function LandingPage() {

  return (
    <main className={`bg-[url('/images/fundo.jpg')] bg-cover bg-no-repeat bg-center h-screen overflow-hidden`}>
      <div className="h-screen overflow-auto bg-black/75">
        <Header onHero />
        <Sobre />
        <ComoFunciona />
        <Beneficios />
        <CallToAction />
        <FooterTop />
      </div>
    </main>
  )
}
