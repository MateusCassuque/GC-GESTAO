'use client'

import { motion } from 'framer-motion'
import { useTheme } from './useTheme'

export default function LivroCaixaTab({ finance }: any) {

    return (
        <div className="flex flex-col gap-3">
            {finance.financeData.map((item: any) => (
                <motion.div
                    key={item.id}
                    className="p-4 rounded-xl shadow bg-card"
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="flex justify-between">
                        <span>{item.category}</span>
                        <span className={`${item.type === 'entrada' ? 'text-green-600' : 'text-red-500'}`}
                        >
                            {item.amount.toLocaleString()} Kz
                        </span>
                    </div>
                    <div className="text-xs text-gray-400">
                        {item.date}
                    </div>
                </motion.div>
            ))}
        </div>
    )
}