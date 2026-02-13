import { create } from 'zustand'
import axios from 'axios'

interface Transaction { id: string; storeId: string; type: 'ENTRADA' | 'SAIDA'; category: string; amount: number; description?: string }

interface FinanceState {
    ledger: Transaction[]
    loading: boolean
    fetchLedger: (storeId: string) => Promise<void>
    createExpense: (storeId: string, amount: number, category: string, note?: string) => Promise<void>
}

export const useFinance = create<FinanceState>((set) => ({
    ledger: [],
    loading: false,

    fetchLedger: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/finance', { params: { storeId } })
            set({ ledger: res.data })
        } finally { set({ loading: false }) }
    },

    createExpense: async (storeId, amount, category, note) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/finance', { storeId, amount, category, note })
            set(state => ({ ledger: [...state.ledger, res.data] }))
        } finally { set({ loading: false }) }
    }
}))