'use client'

import { DashboardKPIs } from '@/types/kpi'
import axios from 'axios'
import { toast } from 'sonner'
import { create } from 'zustand'



interface DashboardState {
    KPI?: DashboardKPIs
    loading: boolean
    fetchKpis: (storeId: string) => Promise<void>
}

export const useDashboardStore = create<DashboardState>((set) => ({
    loading: false,
    fetchKpis: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/finance/dashboard?${params}`)

            if (res.data.success) {
                set({ KPI: res.data.data })
                return
            }
            toast.error(res.data.error)
        } finally { set({ loading: false }) }
    }
})) 