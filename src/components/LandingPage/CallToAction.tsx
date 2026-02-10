"use client";

import { motion } from "framer-motion"
import { Button } from "../ui/button";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-sidebar/50 py-20 text-center">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-6"
      >
        Pronto para começar?
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex justify-center gap-4"
      >
        <Button variant="outline" className="text-lg border-white dark:text-white text-muted-foreground" asChild>
          <Link href={'/cadastrar'}>
            Cadastrar
          </Link>
        </Button>
        <Button className="text-lg" asChild>
          <Link href={'/entrar'}>
            Publicar Projeto
          </Link>
        </Button>
      </motion.div>
    </section>
  );
}