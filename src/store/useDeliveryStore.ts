import { IDelivery } from '@/types'
import { DeliveryStatus } from '@prisma/client'
import axios from 'axios'
import { toast } from 'sonner'
import { create } from 'zustand'

interface Delivery {
    id: string
    order: any

    deliveryManId: string
    deliveryMan: any
    status: string
}

interface DeliveryStateProps {
    loading: boolean
    filters: {
        status?: DeliveryStatus
        deliveryManId?: string
    }
    deliveries: IDelivery[]
    currentDelivery?: IDelivery

    fetchDeliveries: (storeId: string) => void
    // selectDelivery: (d: Delivery) => void
    // startDelivery: (id: string) => void
    // completeDelivery: (id: string) => void

    setFilters: (filters: Partial<DeliveryStateProps['filters']>) => void
}

export const useDeliveryStore = create<DeliveryStateProps>((set, get) => ({
    deliveries: [],
    filters: {},
    loading: false,

    
    fetchDeliveries: async (storeId) => {
        try {
            set({ loading: true })
            const { filters } = get()
            const params = new URLSearchParams({ storeId })
            if (filters?.status) params.append('status', filters.status)
            const response = await axios.get(`/api/delivery?${params}`)

            if (response.data.success) {
                set({ deliveries: response.data.data })
                return
            }

            toast.error(response.data.error)
        } catch (error) {
            set({ loading: false })
            toast.error('Erro ao buscar Entregadores')
        }
    },

    setFilters(filters) {
        set((state) => ({ filters: { ...state.filters, ...filters } }))
    },

    // selectDelivery: (delivery) => set({ selectedDelivery: delivery }),
    // startDelivery: (id) => set(state => ({
    //     deliveries: state.deliveries.map(d => d.id === id ? { ...d, status: 'EM_ENTREGA' } : d)
    // })),
    // completeDelivery: (id) => set(state => ({
    //     deliveries: state.deliveries.map(d => d.id === id ? { ...d, status: 'ENTREGUE' } : d)
    // }))
}))