'use client'

import { create } from 'zustand'

interface KpiData {
    pedidos: number
    clientes: number
    receita: number
    taxaSucesso: number
}

interface DashboardState {
    kpis: KpiData | null
    loading: boolean
    fetchKpis: () => Promise<void>
}

export const useDashboardStore = create<DashboardState>((set) => ({
    kpis: null,
    loading: false,
    fetchKpis: async () => {
        set({ loading: true })
        try {
            const res = await fetch('/api/dashboard/kpis')
            const data: KpiData = await res.json()
            set({ kpis: data, loading: false })
        } catch (e) {
            console.error(e)
            set({ loading: false })
        }
    }
}))