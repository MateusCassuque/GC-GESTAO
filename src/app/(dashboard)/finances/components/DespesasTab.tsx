'use client'

import { useState } from 'react'
import { useTheme } from './useTheme'
import { Button } from '@/components/ui/button'

export default function DespesasTab({ finance }: any) {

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

            <Button
                onClick={handleSubmit}
                className="p-2 rounded-lg"
            >
                Registrar Despesa
            </Button>
        </div>
    )
}