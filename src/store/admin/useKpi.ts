import { create } from 'zustand'
import axios from 'axios'
import { toast } from 'sonner'
import { KPIAdmin } from '@/types/admin'


interface FinanceState {
    kpi?: KPIAdmin

    loading: boolean

    chart?: {
        labels: string[]
        datasets: {
            name: string,
            data: number[],
            stroke: string,
            fill: string,
        }[]
    }

    fetchKPI: () => Promise<void>
}

export const useAdminKPI = create<FinanceState>((set, get) => ({
    loading: false,


    fetchKPI: async () => {
        set({ loading: true })
        try {
            const res = await axios.get(`api/admin/kpi`)

            if (res.data.success) {
                set({ kpi: res.data.data })
                return
            }

            toast.error(res.data.error)
        } finally { set({ loading: false }) }
    },

}))