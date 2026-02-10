'use client'

import { useAvaliacao } from "@/store"
import { motion } from "framer-motion"
import { Star, StarHalf } from "lucide-react"


export const AvaliacaoList: React.FC = () => {
    const { avaliacoes, notaTotal } = useAvaliacao()

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="my-12 mx-2 px-4 flex flex-col w-full "
        >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                Avaliações 
                {notaTotal < 10 ? <StarHalf className="w-5 h-5 text-yellow-400" fill="currentColor" /> : <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />}
                {(notaTotal > 10 && notaTotal < 50) ? <StarHalf className="w-5 h-5 text-yellow-400" fill="currentColor" /> : notaTotal >= 50 ? <Star className="w-5 h-5 text-yellow-400" fill="currentColor" /> : undefined}
                {(notaTotal > 50 && notaTotal < 100) ? <StarHalf className="w-5 h-5 text-yellow-400" fill="currentColor" /> : notaTotal >= 100 ? <Star className="w-5 h-5 text-yellow-400" fill="currentColor" /> : undefined}
                {(notaTotal > 100 && notaTotal < 200) ? <StarHalf className="w-5 h-5 text-yellow-400" fill="currentColor" /> : notaTotal >= 200 ? <Star className="w-5 h-5 text-yellow-400" fill="currentColor" /> : undefined}
                {(notaTotal > 200 && notaTotal < 500) ? <StarHalf className="w-5 h-5 text-yellow-400" fill="currentColor" /> : notaTotal >= 500 ? <Star className="w-5 h-5 text-yellow-400" fill="currentColor" /> : undefined}
            </h2>

            <div className="space-y-4 w-full not-sm:grid not-sm:grid-cols-2 sm:flex space-x-4 scroll-auto">
                {avaliacoes.map((av) => (
                    <div className="p-4 rounded-xl shadow">
                        <div className="flex items-center gap-2">
                            <p className="font-medium">{av.de?.name}</p>
                            <div className="flex text-yellow-400">
                                {[...Array(av.nota)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{av.comentario}</p>
                        {/* Excelente trabalho e atendimento. Entregou antes do prazo. Recomendo! */}
                    </div>
                ))}
            </div>
        </motion.div>
    )
}