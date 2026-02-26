import { create } from 'zustand'
import axios from 'axios'
import { ITransaction } from '@/types';
import { toast } from 'sonner';


interface FinanceState {
    ledger: ITransaction[]

    KPI: {
        balance: number,
        totalEntradas: number,
        totalSaidas: number,
        lucro: number,
        margem: number
    },

    PandingKPI: {
        balance: number,
        totalEntradas: number,
        totalSaidas: number,
        lucro: number,
        margem: number
    },

    loading: boolean
    isSaving: boolean


    fetchLedger: (storeId: string) => Promise<void>
    fetchKPI: (storeId: string) => Promise<void>

    createExpense: (storeId: string, amount: number, category: string, note?: string) => Promise<void>
}

export const useFinance = create<FinanceState>((set) => ({
    ledger: [],
    loading: false,
    isSaving: false,


    KPI: {
        balance: 0,
        totalEntradas: 0,
        totalSaidas: 0,
        lucro: 0,
        margem: 0
    },

    PandingKPI: {
        balance: 0,
        totalEntradas: 0,
        totalSaidas: 0,
        lucro: 0,
        margem: 0
    },

    fetchLedger: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams(storeId)
            const res = await axios.get(`/api/finance?${params}`)
            if (res.data.success) {
                set({ ledger: res.data.data })
                return
            }

            toast.error(res.data.error)
        } finally { set({ loading: false }) }
    },

    fetchKPI: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/finance/kpi?${params}`)

            if (res.data.success) {
                set({ KPI: res.data.data })
                return
            }
            toast.error(res.data.error)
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