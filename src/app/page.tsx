'use client'

import LandingPage from "@/components/landing-page";
import Footer from "@/components/shared/footer";
import { Header } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full sm:h-screen  px-4 sm:px-6 bg-black overflow-hidden"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
        >
          <source src="/videos/African_Freelancers_at_Work.mp4" type="video/mp4" />
          <img
            src="/videos/freelaBg.jpg"
            alt="background"
            className="w-full h-full object-cover"
          />
        </video>

        <Header onHero />

        <div className="flex items-end justify-center text-center h-screen -mt-28">
          <div className="relative z-10 max-w-full text-white -top-10">
            <h1 className="not-sm:text-2xl text-4xl md:text-6xl font-extrabold leading-tight">
              Encontre os melhores freelancers de Angola.
            </h1>
            <p className="mt-4 text-lg md:text-xl text-zinc-200">
              Trabalhos remotos e presenciais à distância de um clique.
            </p>

            <div className="mt-6 flex items-center not-sm:justify-between justify-center gap-4">
              <Button size="lg" variant="outline" className="text-black dark:text-white border-white hover:bg-white/10 hover:text-white" asChild>
                <Link href={'/cadastrar'} className="flex">
                  Registrar
                  <UserPlus />
                </Link>
              </Button>

              <Button size="lg" className="" asChild>
                <Link href={'/entrar'} className="flex">
                  Entrar
                  <LogIn />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        {/* <FloatingButton /> */}
      </motion.section>
    </>
  );
}

