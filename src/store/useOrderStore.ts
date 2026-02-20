// store/useOrderStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { OrderStatus } from '@prisma/client'
import { toast } from 'sonner'

// Tipos
export interface OrderItem {
    id?: string
    productId: string
    productName?: string
    quantity: number
    price: number
}

export interface Order {
    id: string
    storeId: string
    customerId: string
    customerName?: string
    customerPhone?: string
    status: OrderStatus
    total: number
    items: OrderItem[]
    createdAt: Date | string
    updatedAt?: Date | string
    delivery?: any
    transactions?: any[]
}

export interface OrdersResponse {
    success: boolean
    data: Order[]
    pagination: {
        page: number
        pageSize: number
        total: number
        totalPages: number
    }
    error?: string
}

export interface OrderResponse {
    success: boolean
    data?: Order
    error?: string
    message?: any
}

export interface Customer {
    id: string
    name: string
    fone?: string
    address?: string
}

export interface Product {
    id: string
    name: string
    price: number
    stock: number
}

interface OrderFilters {
    page?: number
    pageSize?: number
    storeId?: string
    customerId?: string
    status?: OrderStatus
    search?: string
    startDate?: Date
    endDate?: Date
}

interface OrderState {
    // Estado
    orders: Order[]
    selectedOrder: Order | null
    customers: Customer[]
    products: Product[]
    filters: OrderFilters
    pagination: {
        page: number
        pageSize: number
        total: number
        totalPages: number
    }
    loading: boolean
    error: string | null

    // Ações
    fetchOrders: (filters?: OrderFilters) => Promise<void>
    fetchOrderById: (id: string) => Promise<void>

    createOrder: (data: any) => Promise<OrderResponse>
    updateOrder: (id: string, data: any) => Promise<OrderResponse>
    deleteOrder: (id: string) => Promise<OrderResponse>

    updateOrderStatus: (id: string, status: OrderStatus) => Promise<OrderResponse>

    fetchCustomers: (storeId: string) => Promise<void>
    fetchProducts: (storeId: string) => Promise<void>

    setFilters: (filters: Partial<OrderFilters>) => void
    resetFilters: () => void

    clearSelectedOrder: () => void
    clearError: () => void
    
}

const API_BASE = '/api/orders'

export const useOrderStore = create<OrderState>()(
    persist(
        (set, get) => ({
            // Estado inicial
            orders: [],
            selectedOrder: null,
            customers: [],
            products: [],
            filters: {
                page: 1,
                pageSize: 10,
            },
            pagination: {
                page: 1,
                pageSize: 10,
                total: 0,
                totalPages: 0,
            },
            loading: false,
            error: null,

            // Buscar pedidos com filtros
            fetchOrders: async (filters?: OrderFilters) => {
                try {
                    set({ loading: true, error: null })

                    const currentFilters = get().filters
                    const newFilters = { ...currentFilters, ...filters }

                    // Construir query string
                    const params = new URLSearchParams()
                    if (newFilters.page) params.set('page', newFilters.page.toString())
                    if (newFilters.pageSize) params.set('pageSize', newFilters.pageSize.toString())
                    if (newFilters.storeId) params.set('storeId', newFilters.storeId)
                    if (newFilters.customerId) params.set('customerId', newFilters.customerId)
                    if (newFilters.status) params.set('status', newFilters.status)
                    if (newFilters.search) params.set('search', newFilters.search)
                    if (newFilters.startDate) params.set('startDate', newFilters.startDate.toISOString())
                    if (newFilters.endDate) params.set('endDate', newFilters.endDate.toISOString())

                    const response = await fetch(`${API_BASE}?${params.toString()}`)

                    if (!response.ok) {
                        const error = await response.json()
                        toast.error('Erro ao buscar pedidos')
                    }

                    const result: OrdersResponse = await response.json()

                    set({
                        orders: result.data,
                        pagination: result.pagination,
                        filters: newFilters
                    })
                } catch (error) {
                    set({
                        error: error instanceof Error ? error.message : 'Erro ao buscar pedidos',
                    })
                    toast.error('Erro ao buscar pedidos')
                }finally{
                    set({ loading: false })
                }
            },

            // Buscar pedido por ID
            fetchOrderById: async (id: string) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(`${API_BASE}/${id}`)

                    if (!response.ok) {
                        const error = await response.json()
                        throw new Error(error.error || 'Erro ao buscar pedido')
                    }

                    const result: OrderResponse = await response.json()

                    set({
                        selectedOrder: result.data || null,
                        loading: false
                    })
                } catch (error) {
                    set({
                        error: error instanceof Error ? error.message : 'Erro ao buscar pedido',
                        loading: false
                    })
                }
            },

            // Criar pedido
            createOrder: async (data: any) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(API_BASE, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(data),
                    })

                    const result: OrderResponse = await response.json()

                    if (!response.ok) {
                        throw new Error(result.error || 'Erro ao criar pedido')
                    }

                    // Atualizar lista se estiver na mesma página
                    const { filters } = get()
                    await get().fetchOrders(filters)

                    set({ loading: false })
                    return result
                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : 'Erro ao criar pedido'
                    set({
                        error: errorMessage,
                        loading: false
                    })
                    return { success: false, error: errorMessage }
                }
            },

            // Atualizar pedido
            updateOrder: async (id: string, data: any) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(`${API_BASE}/${id}`, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(data),
                    })

                    const result: OrderResponse = await response.json()

                    if (!response.ok) {
                        throw new Error(result.error || 'Erro ao atualizar pedido')
                    }

                    // Atualizar pedido na lista
                    set(state => ({
                        orders: state.orders.map(order =>
                            order.id === id ? { ...order, ...result.data } : order
                        ),
                        selectedOrder: result.data || null,
                        loading: false
                    }))

                    return result
                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : 'Erro ao atualizar pedido'
                    set({
                        error: errorMessage,
                        loading: false
                    })
                    return { success: false, error: errorMessage }
                }
            },

            // Deletar pedido
            deleteOrder: async (id: string) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(`${API_BASE}/${id}`, {
                        method: 'DELETE',
                    })

                    const result: OrderResponse = await response.json()

                    if (!response.ok) {
                        throw new Error(result.error || 'Erro ao deletar pedido')
                    }

                    // Remover pedido da lista
                    set(state => ({
                        orders: state.orders.filter(order => order.id !== id),
                        selectedOrder: state.selectedOrder?.id === id ? null : state.selectedOrder,
                        loading: false
                    }))

                    return result
                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : 'Erro ao deletar pedido'
                    set({
                        error: errorMessage,
                        loading: false
                    })
                    return { success: false, error: errorMessage }
                }
            },

            // Atualizar status do pedido
            updateOrderStatus: async (id: string, status: OrderStatus) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(`${API_BASE}/${id}/status`, {
                        method: 'PATCH',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ status }),
                    })

                    const result: OrderResponse = await response.json()

                    if (!response.ok) {
                        throw new Error(result.error || 'Erro ao atualizar status')
                    }

                    // Atualizar status na lista e no pedido selecionado
                    set(state => ({
                        orders: state.orders.map(order =>
                            order.id === id ? { ...order, status } : order
                        ),
                        selectedOrder: state.selectedOrder?.id === id
                            ? { ...state.selectedOrder, status }
                            : state.selectedOrder,
                        loading: false
                    }))

                    return result
                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : 'Erro ao atualizar status'
                    set({
                        error: errorMessage,
                        loading: false
                    })
                    return { success: false, error: errorMessage }
                }
            },

            // Buscar clientes da loja
            fetchCustomers: async (storeId: string) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(`${API_BASE}/customers/${storeId}`)

                    if (!response.ok) {
                        const error = await response.json()
                        throw new Error(error.error || 'Erro ao buscar clientes')
                    }

                    const result = await response.json()

                    set({
                        customers: result.data,
                        loading: false
                    })
                } catch (error) {
                    set({
                        error: error instanceof Error ? error.message : 'Erro ao buscar clientes',
                        loading: false
                    })
                }
            },

            // Buscar produtos da loja
            fetchProducts: async (storeId: string) => {
                try {
                    set({ loading: true, error: null })

                    const response = await fetch(`${API_BASE}/products/${storeId}`)

                    if (!response.ok) {
                        const error = await response.json()
                        throw new Error(error.error || 'Erro ao buscar produtos')
                    }

                    const result = await response.json()

                    set({
                        products: result.data,
                        loading: false
                    })
                } catch (error) {
                    set({
                        error: error instanceof Error ? error.message : 'Erro ao buscar produtos',
                        loading: false
                    })
                }
            },

            // Definir filtros
            setFilters: (filters: Partial<OrderFilters>) => {
                set(state => ({
                    filters: { ...state.filters, ...filters }
                }))
            },

            // Resetar filtros
            resetFilters: () => {
                set({
                    filters: {
                        page: 1,
                        pageSize: 10,
                    }
                })
            },

            // Limpar pedido selecionado
            clearSelectedOrder: () => {
                set({ selectedOrder: null })
            },

            // Limpar erro
            clearError: () => {
                set({ error: null })
            },
        }),
        {
            name: 'order-storage',
            partialize: (state) => ({
                // Persistir apenas dados não-sensíveis
                filters: state.filters,
                // Não persistir dados de carregamento ou erros
            }),
        }
    )
)