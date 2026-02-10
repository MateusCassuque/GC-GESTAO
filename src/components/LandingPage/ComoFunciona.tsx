"use client";

import { motion } from "framer-motion";
import { LucideUsers, LucideRocket, LucideShieldCheck } from "lucide-react";

export default function ComoFunciona() {
  const steps = [
    { icon: LucideUsers, title: "Cadastre-se" },
    { icon: LucideRocket, title: "Crie ou encontre projetos" },
    { icon: LucideShieldCheck, title: "Contrate ou seja contratado" },
    { icon: LucideRocket, title: "Receba com segurança" },
  ];

  return (
    <section className="bg-muted/60 py-20 w-full">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold text-center mb-12"
      >
        Como Funciona
      </motion.h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <step.icon className="w-16 h-16 mb-4 text-primary" />
            <h3 className="text-2xl font-semibold">{step.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}