import { motion } from "framer-motion"

export function StatsCard({ title, value, trend }: any) {
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="p-4 rounded-2xl bg-white/5 backdrop-blur border"
        >
            <p className="text-sm text-muted-foreground">{title}</p>

            <h2 className="text-xl font-bold mt-2">{value}</h2>

            <span className="text-green-500 text-sm">{trend}</span>
        </motion.div>
    )
}