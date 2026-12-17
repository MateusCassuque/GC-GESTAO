import { create } from 'zustand'
import { OrderWithRelations, OrderFormData } from '@/types'
import axios from 'axios'
import { toast } from 'sonner'
import { DeliveryStatus, OrderStatus } from '@prisma/client'
import { useStore } from './useStore'

interface OrderStore {
    orders: OrderWithRelations[]
    currentOrder?: OrderWithRelations
    selectedOrder: OrderWithRelations | null
    isRefresh: boolean
    isSaving: boolean
    isLoading: boolean
    isKpiLoading: boolean
    ordersByStatus?: {
        _count: number
        status: OrderStatus
    }[],
    KPi?: {
        totalOrders: number
        averageTicket: number
        totalRevenue?: number
        deliveredOrders?: number
        ordersByStatus: OrderStore['ordersByStatus'],

        topProducts: {
            _sum: { quantity: number },
            productId: string
        }[]
        bestSaler?: {
            name?: string
            image?: string | null
            valor: number
            quantity: number
        }
        esteMes?: {
            valor: number
            grown: number
        }
        mesAnterior?: {
            valor: number
            grown: number
        }
        hoje?: {
            vendas: number
            vendasPendentes: number
            byStatusHoje?: {
                _count: number
                status: OrderStatus
            }[]
        }
    }

    filters: {
        status?: OrderStatus | 'all'
        deliveredAt?: string
        page?: number
        nextCursor?: string | null
        search?: string
    }

    nextCursor?: string
    pages: number

    setOrders: (orders: OrderWithRelations[]) => void
    setSelectedOrder: (order: OrderWithRelations | null) => void
    setLoading: (loading: boolean) => void
    setFilters: (filters: Partial<OrderStore['filters']>) => void

    fetchOrderById: (orderId: string) => Promise<void>
    fetchOrders: (storeId: string, isRefresh?: boolean) => Promise<void>
    fetchCustomerOrders: (customerId: string, isRefresh?: boolean) => Promise<void>
    fetchOrdersKPi: (storeId: string) => Promise<void>

    updateDeliveryStatus: (deliveryId: string, status: DeliveryStatus) => Promise<void>

    assignDelivery: (orderId: string, deliveryManId: string, storeId: string, startedAt?: string | null) => Promise<void | string>
    marcarEntrega: (orderId: string) => Promise<void | string>
    completarEntrega: (orderId: string, contaId?: string) => Promise<void | string>

    cancelar: (orderId: string) => Promise<void | string>


}

let ordersRequestSeq = 0

export const useOrderStore = create<OrderStore>((set, get) => ({
    orders: [],
    selectedOrder: null,
    isLoading: false,
    isRefresh: false,
    isSaving: false,
    isKpiLoading: false,
    filters: {},
    pages: 0,

    setOrders: (orders) => set({ orders }),

    setSelectedOrder: (order) => set({ selectedOrder: order }),

    setLoading: (loading) => set({ isLoading: loading }),
    setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
    })),

    fetchOrders: async (storeId, isRefresh) => {
        const requestId = ++ordersRequestSeq
        isRefresh ? set({ isRefresh: true }) : set({ isLoading: true })
        try {
            const { filters } = get()
            const params = new URLSearchParams({ storeId })

            if (filters.status) params.append('status', filters.status)
            if (filters.deliveredAt) params.append('deliveredAt', filters.deliveredAt)
            if (filters.nextCursor) params.append('cursor', filters.nextCursor)
            if (filters.page) params.append('page', filters.page.toString())
            if (filters.search) params.append('search', filters.search)

            const response = await axios.get(`/api/orders?${params}`)
            if (requestId !== ordersRequestSeq) return

            if (response.data.success) {
                const data = response.data.data.orders
                const nextCursor = response.data.data.nextCursor
                const total = response.data.data.total
                set({ orders: data, nextCursor, pages: total })
            }
        } catch (error) {
            if (requestId !== ordersRequestSeq) return
            toast.error('Erro ao buscar pedidos')
            // console.error('Erro ao buscar pedidos:', error)
        } finally {
            if (requestId === ordersRequestSeq) {
                isRefresh ? set({ isRefresh: false }) : set({ isLoading: false })
            }
        }
    },

    fetchCustomerOrders: async (customerId, isRefresh) => {
        isRefresh ? set({ isRefresh: true }) : set({ isLoading: true })
        try {
            const { filters } = get()
            const params = new URLSearchParams({ customerId })

            if (filters.status) params.append('status', filters.status)
            if (filters.deliveredAt) params.append('deliveredAt', filters.deliveredAt)
            if (filters.nextCursor) params.append('cursor', filters.nextCursor)
            if (filters.page) params.append('page', filters.page.toString())

            const response = await axios.get(`/api/orders/customer?${params}`)
            if (response.data.success) {
                const data = response.data.data.orders
                const nextCursor = response.data.data.nextCursor
                const total = response.data.data.total
                const status = response.data.data.ordersByStatus
                set({
                    orders: data, nextCursor, pages: total, ordersByStatus: status?.map((e: any) => {
                        return {
                            _count: e._count.status,
                            status: e.status
                        }
                    })
                })
            }
        } catch (error) {
            toast.error('Erro ao buscar pedidos')
        } finally {
            isRefresh ? set({ isRefresh: false }) : set({ isLoading: false })
        }
    },

    fetchOrderById: async (orderId) => {
        set({ isLoading: true })
        try {

            const response = await axios.get(`/api/orders/${orderId}`)
            if (response.data.success) {
                const data = response.data.data
                set({ currentOrder: data })
            }
        } catch (error) {
            toast.error('Erro ao buscar pedidos')
            // console.error('Erro ao buscar pedidos:', error)
        } finally {
            set({ isLoading: false })
        }
    },

    fetchOrdersKPi: async (storeId) => {
        set({ isKpiLoading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const response = await axios.get(`/api/orders/kpi?${params}`)

            if (response.data.success) {
                const data = response.data.data
                set({ KPi: data })
            }

        } catch (error) {
            toast.error('Erro ao buscar pedidos')
            console.error('Erro ao buscar pedidos:', error)
        } finally {
            set({ isKpiLoading: false })
        }
    },

    assignDelivery: async (orderId, deliveryManId, storeId, startedAt) => {
        set({ isSaving: true })
        try {
            const response = await axios.patch(`/api/orders/${orderId}`, {
                deliveryManId,
                startedAt,
                storeId,
                mode: 'create'
            })

            if (response.data.success) {
                // const storeId = get().orders[0]?.store?.id
                const { currentStore } = useStore.getState()
                const { fetchOrders, fetchOrdersKPi } = get()
                const storeId = currentStore?.id || ''
                fetchOrders(storeId)
                fetchOrdersKPi(storeId)
                toast.info('Pedido atribuido com sucesso.')
                return 'ok'
            } else {
                toast.error('Erro ao atribuir Pedido.')
            }
        } catch (error) {
            toast.error('Erro de servidar.')
            console.log(error)
        } finally {
            set({ isSaving: false })
        }
    },

    marcarEntrega: async (orderId) => {
        set({ isSaving: true })
        try {
            const response = await axios.patch(`/api/orders/${orderId}`, {
                mode: 'run'
            })

            if (response.data.success) {
                // const storeId = get().orders[0]?.store?.id
                const { currentStore } = useStore.getState()
                const { fetchOrders, fetchOrdersKPi } = get()
                const storeId = currentStore?.id || ''
                fetchOrders(storeId)
                fetchOrdersKPi(storeId)
                toast.info('Entrega em andamento.')
                return 'ok'
            } else {
                toast.error('Erro ao alterar estado.')
            }
        } catch (error) {
            toast.error('Erro de servidar.')
            console.log(error)
        } finally {
            set({ isSaving: false })
        }
    },

    cancelar: async (orderId) => {
        set({ isSaving: true })
        try {
            const response = await axios.patch(`/api/orders/${orderId}`, {
                mode: 'cancel'
            })

            if (response.data.success) {
                const { currentStore } = useStore.getState()
                const { fetchOrders, fetchOrdersKPi } = get()
                const storeId = currentStore?.id || ''
                fetchOrders(storeId)
                fetchOrdersKPi(storeId)
                toast.success('Entrega Cancelada.')
                return 'ok'
            } else {
                toast.error('Erro ao alterar estado.')
            }
        } catch (error) {
            toast.error('Erro de servidar.')
            console.log(error)
        } finally {
            set({ isSaving: false })
        }
    },

    completarEntrega: async (orderId, contaId) => {
        set({ isSaving: true })
        try {
            const response = await axios.patch(`/api/orders/${orderId}`, {
                mode: 'stop',
                contaId
            })

            if (response.data.success) {
                // const storeId = get().orders[0]?.store?.id
                const { currentStore } = useStore.getState()
                const { fetchOrders, fetchOrdersKPi } = get()
                const storeId = currentStore?.id || ''
                await fetchOrders(storeId)
                fetchOrdersKPi(storeId)
                toast.success('Entrega Completa.')
                return 'ok'
            } else {
                if (response.data.error)
                    toast.error(response.data.error)
                else
                    toast.error('Erro ao alterar estado.')

            }
        } catch (error) {
            toast.error('Erro de servidar.')
            console.log(error)
        } finally {
            set({ isSaving: false })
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
                const { currentStore } = useStore.getState()
                if (currentStore?.id) await get().fetchOrders(currentStore.id)
            }
        } catch (error) {
            console.error('Erro ao atualizar entrega:', error)
        } finally {
            set({ isLoading: false })
        }
    },

}))