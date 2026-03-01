'use client'

import { motion } from 'framer-motion'

export default function ExecutiveSummary({ finance }: any) {

    const saldo = finance.balance
    const entradas = finance.income
    const saidas = finance.expenses

    const Card = ({ label, value }: any) => (
        <motion.div
            whileHover={{ y: -2 }}
            className=" bg-card flex-1 p-6 rounded-xl border"
            >
            <div className="text-sm mb-2 text-muted-foreground">
                {label}
            </div>
            <div className="text-2xl font-semibold text-primary">
                {value.toLocaleString()} Kz
            </div>
        </motion.div>
    )

    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <Card label="Saldo Atual" value={10} />
            <Card label="Entradas" value={20} />
            <Card label="Saídas" value={50} />
        </div>
    )
}