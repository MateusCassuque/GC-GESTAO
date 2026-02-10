"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function Sobre() {
  return (
    <section className="max-w-6xl py-20 mx-auto text-center" id="about">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold mb-6"
            >
              Freela AO
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-lg text-muted-foreground mb-8 text-"
            >
              Somos a primeira plataforma angolana a conectar freelancers e clientes em diversos setores, promovendo oportunidades de trabalho acessíveis e seguras, tanto remoto quanto presencial.
            </motion.p>
          </div>


          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="bg-primary/10 p-8 rounded-xl">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg overflow-hidden">
                <motion.img
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  src="/images/mossa.jpg"
                  alt="Sobre"
                  className="mx-auto w-full max-w-lg"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-background p-4 rounded-lg shadow-lg border">
                <Globe className="w-12 h-12 text-primary" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}