import { create } from 'zustand'
import axios from 'axios'

interface OrderItem { productId: string; quantity: number; price: number }
interface Order { id: string; storeId: string; customerId?: string; total: number; status: string; items: OrderItem[] }

interface OrdersState {
    orders: Order[]
    loading: boolean
    fetchOrders: (storeId: string) => Promise<void>
    createOrder: (data: { storeId: string; customerId?: string; items: { productId: string; quantity: number }[] }) => Promise<void>
    confirmOrder: (id: string) => Promise<void>
    cancelOrder: (id: string) => Promise<void>
}

export const useOrders = create<OrdersState>((set) => ({
    orders: [],
    loading: false,

    fetchOrders: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/orders', { params: { storeId } })
            set({ orders: res.data })
        } finally { set({ loading: false }) }
    },

    createOrder: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/orders', data)
            set(state => ({ orders: [...state.orders, res.data] }))
        } finally { set({ loading: false }) }
    },

    confirmOrder: async (id) => {
        set({ loading: true })
        try {
            await axios.put(`/api/orders/${id}?action=confirm`)
            await useOrders.getState().fetchOrders(id)
        } finally { set({ loading: false }) }
    },

    cancelOrder: async (id) => {
        set({ loading: true })
        try {
            await axios.put(`/api/orders/${id}?action=cancel`)
            await useOrders.getState().fetchOrders(id)
        } finally { set({ loading: false }) }
    }
}))