"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function Beneficios() {
  const benefits = [
    "Sem taxas abusivas",
    "Freelancers verificados",
    "Pagamento seguro",
    "Jobs remotos e presenciais",
    "Comissões acessíveis (10%)",
    "Suporte dedicado",
  ];

  return (
    <section className="py-20 mx-2 text-center">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-12"
      >
        Benefícios
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="hover:shadow-xl transition bg-card/70">
              <CardContent className="p-6 text-lg font-medium">
                {benefit}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}