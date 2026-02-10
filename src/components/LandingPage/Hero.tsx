"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { LogIn, Map } from "lucide-react";
import Link from "next/link"
import { Header } from "../shared";
export default function Hero() {
  return (
    <section className="w-full h-[650px] text-white text-center">

      <div className="">
        <Header onHero />
      </div>

      <div className="h-full flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-7xl font-bold mb-4"
        >
          Nossa História
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-2xl mb-8 mx-1"
        >
          Conheça a jornada do Freela AO e nossa paixão por conectar pessoas a novos horizontes.
        </motion.p>
      </div>
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex gap-4"
      >
        <Link href="/entrar" >
          <Button className="text-lg flex items-center justify-center">
            Começar
            <LogIn />
          </Button>
        </Link>

        <Link href="/cadastrar" >
          <Button
            variant="outline"

            className="text-lg border-white dark:text-white text-muted-foreground flex items-center justify-center"
          >
            Explorar Freelas
            <Map />
          </Button>
        </Link>
      </motion.div> */}
    </section>
  );
}