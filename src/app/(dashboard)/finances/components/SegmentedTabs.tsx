'use client'

import { motion } from 'framer-motion'

export default function SegmentedTabs({ tab, setTab }: any) {

    const tabs = [
        { key: 'ledger', label: 'Livro Caixa' },
        { key: 'expense', label: 'Despesas' },
        { key: 'reports', label: 'Relatórios' }
    ]

    return (
        <div
            className="relative flex p-1 rounded-lg w-fit bg-card border"
        >
            {tabs.map(t => (
                <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className="relative px-4 py-2 text-sm font-medium z-10"
                >
                    {t.label}
                    {tab === t.key && (
                        <motion.div
                            layoutId="tabHighlight"
                            className="absolute inset-0 rounded-md -z-10"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    )}
                </button>
            ))}
        </div>
    )
}