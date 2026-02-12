'use client'

import { useState } from 'react'
import { useTheme } from './useTheme'

export default function DespesasTab({ finance }: any) {
    const { colors } = useTheme()

    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('')

    function handleSubmit() {
        finance.addExpense({
            type: 'saida',
            amount: Number(amount),
            category,
            date: new Date().toISOString().slice(0, 10)
        })
        setAmount('')
        setCategory('')
    }

    return (
        <div className="flex flex-col gap-3">
            <input
                placeholder="Categoria"
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="p-2 rounded-lg border"
            />

            <input
                placeholder="Valor"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="p-2 rounded-lg border"
            />

            <button
                onClick={handleSubmit}
                className="p-2 rounded-lg"
                style={{ backgroundColor: colors.primary, color: '#fff' }}
            >
                Registrar Despesa
            </button>
        </div>
    )
}