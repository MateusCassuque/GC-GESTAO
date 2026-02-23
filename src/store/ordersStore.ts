import { create } from 'zustand'
import { OrderWithRelations, OrderFormData } from '@/types'
import axios from 'axios'
import { toast } from 'sonner'
import { DeliveryStatus, OrderStatus } from '@prisma/client'

interface OrderStore {
    orders: OrderWithRelations[]
    selectedOrder: OrderWithRelations | null
    isRefresh: boolean
    isSaving: boolean
    isLoading: boolean
    filters: {
        status?: OrderStatus
        dateFrom?: Date
        dateTo?: Date
    }

    setOrders: (orders: OrderWithRelations[]) => void
    setSelectedOrder: (order: OrderWithRelations | null) => void
    setLoading: (loading: boolean) => void
    setFilters: (filters: Partial<OrderStore['filters']>) => void

    fetchOrders: (storeId: string, isRefresh?: boolean) => Promise<void>
    updateDeliveryStatus: (deliveryId: string, status: DeliveryStatus) => Promise<void>
    assignDelivery: (orderId: string, deliveryManId: string) => Promise<void>
}

export const useOrderStore = create<OrderStore>((set, get) => ({
    orders: [],
    selectedOrder: null,
    isLoading: false,
    isRefresh: false,
    isSaving: false,
    filters: {},

    setOrders: (orders) => set({ orders }),
    setSelectedOrder: (order) => set({ selectedOrder: order }),
    setLoading: (loading) => set({ isLoading: loading }),
    setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
    })),

    fetchOrders: async (storeId, isRefresh) => {
        isRefresh ? set({ isRefresh: true }) : set({ isLoading: true })
        try {
            const { filters } = get()
            const params = new URLSearchParams({ storeId })

            if (filters.status) params.append('status', filters.status)
            if (filters.dateFrom) params.append('startDate', filters.dateFrom.toISOString())
            if (filters.dateTo) params.append('endDate', filters.dateTo.toISOString())

            const response = await axios.get(`/api/orders?${params}`)
            if (response.data.success) {
                const data = response.data.data
                set({ orders: data })
            }
        } catch (error) {
            toast.error('Erro ao buscar pedidos')
            console.error('Erro ao buscar pedidos:', error)
        } finally {
            isRefresh ? set({ isRefresh: false }) : set({ isLoading: false })
        }
    },

    assignDelivery: async (orderId: string, deliveryManId: string) => {
        set({ isLoading: true })
        try {
            const response = await fetch(`/api/orders/${orderId}/delivery`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ deliveryManId })
            })

            if (response.ok) {
                const storeId = get().orders[0]?.store?.id
                if (storeId) await get().fetchOrders(storeId)
            }
        } catch (error) {
            console.error('Erro ao atribuir entregador:', error)
        } finally {
            set({ isLoading: false })
        }
    },

    updateDeliveryStatus: async (deliveryId: string, status: DeliveryStatus) => {
        set({ isLoading: true })
        try {
            const response = await fetch(`/api/deliveries/${deliveryId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            })

            if (response.ok) {
                const storeId = get().orders[0]?.store.id
                if (storeId) await get().fetchOrders(storeId)
            }
        } catch (error) {
            console.error('Erro ao atualizar entrega:', error)
        } finally {
            set({ isLoading: false })
        }
    },

}))