'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from './components/useTheme'
import { useFinance } from './components/useFinance'
import LivroCaixaTab from './components/LivroCaixaTab'
import DespesasTab from './components/DespesasTab'
import RelatoriosTab from './components/RelatoriosTab'

export default function FinancePage() {
    const { colors } = useTheme()
    const finance = useFinance()
    const [tab, setTab] = useState<'livro' | 'despesas' | 'relatorios'>('livro')

    const saldo = finance.financeData.reduce((sum, f) =>
        f.type === 'entrada' ? sum + f.amount : sum - f.amount
        , 0)

    return (
        <div
            className="min-h-screen p-4"
            style={{ backgroundColor: colors.background, color: colors.text }}
        >
            <h1 className="text-2xl font-bold mb-4">💰 Financeiro</h1>

            {/* Cards */}
            <div className="flex flex-col gap-3 mb-4">
                {[{ label: 'Saldo Atual', value: saldo, color: colors.primary }].map((c, i) => (
                    <motion.div
                        key={i}
                        className="p-4 rounded-xl shadow-md"
                        style={{ backgroundColor: colors.card }}
                        animate={{ scale: [1, 1.03, 1] }}
                        transition={{ duration: 1 }}
                    >
                        <div className="text-sm">{c.label}</div>
                        <div className="text-xl font-bold" style={{ color: c.color }}>
                            {c.value.toLocaleString()} Kz
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
                {[
                    { key: 'livro', label: '📘 Livro Caixa' },
                    { key: 'despesas', label: '📉 Despesas' },
                    { key: 'relatorios', label: '📊 Relatórios' }
                ].map(t => (
                    <button
                        key={t.key}
                        onClick={() => setTab(t.key as any)}
                        className="flex-1 p-2 rounded-lg text-sm"
                        style={{
                            backgroundColor: tab === t.key ? colors.primary : colors.card,
                            color: tab === t.key ? '#fff' : colors.text
                        }}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {tab === 'livro' && <LivroCaixaTab finance={finance} />}
            {tab === 'despesas' && <DespesasTab finance={finance} />}
            {tab === 'relatorios' && <RelatoriosTab finance={finance} />}
        </div>
    )
}