'use client'

import { motion } from 'framer-motion'
import { useTheme } from './useTheme'

export default function LivroCaixaTab({ finance }: any) {
    const { colors } = useTheme()

    return (
        <div className="flex flex-col gap-3">
            {finance.data.map((item: any) => (
                <motion.div
                    key={item.id}
                    className="p-4 rounded-xl shadow"
                    style={{ backgroundColor: colors.card }}
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="flex justify-between">
                        <span>{item.category}</span>
                        <span
                            style={{
                                color: item.type === 'entrada'
                                    ? colors.success
                                    : colors.error
                            }}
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