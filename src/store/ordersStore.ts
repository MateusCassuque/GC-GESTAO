import { create } from 'zustand'

interface Product {
    name: string
    quantity: number
    price: number
}

interface Order {
    id: string
    customerName: string
    total: number
    status: 'PENDENTE' | 'ENTREGUE' | 'CANCELADO'
    createdAt: string
    products: Product[]
}

interface OrdersState {
    orders: Order[]
    loading: boolean
    fetchOrders: () => Promise<void>
    confirmOrder: (id: string) => Promise<void>
    cancelOrder: (id: string) => Promise<void>
}

export const useOrders = create<OrdersState>((set, get) => ({
    orders: [],
    loading: false,

    fetchOrders: async () => {
        set({ loading: true })
        try {
            await new Promise((r) => setTimeout(r, 1000)) // simula fetch API
            const mockOrders: Order[] = [
                {
                    id: 'ORD-001',
                    customerName: 'João Silva',
                    total: 35000,
                    status: 'PENDENTE',
                    createdAt: new Date().toISOString(),
                    products: [
                        { name: 'Produto A', quantity: 2, price: 10000 },
                        { name: 'Produto B', quantity: 1, price: 15000 },
                    ],
                },
                {
                    id: 'ORD-002',
                    customerName: 'Maria Fernandes',
                    total: 50000,
                    status: 'ENTREGUE',
                    createdAt: new Date().toISOString(),
                    products: [
                        { name: 'Produto C', quantity: 5, price: 10000 },
                    ],
                },
                {
                    id: 'ORD-003',
                    customerName: 'Carlos Mendes',
                    total: 20000,
                    status: 'CANCELADO',
                    createdAt: new Date().toISOString(),
                    products: [
                        { name: 'Produto D', quantity: 2, price: 10000 },
                    ],
                },
            ]
            set({ orders: mockOrders })
        } finally {
            set({ loading: false })
        }
    },

    confirmOrder: async (id: string) => {
        set({ loading: true })
        try {
            await new Promise((r) => setTimeout(r, 500)) // simula API
            set({
                orders: get().orders.map((o) =>
                    o.id === id ? { ...o, status: 'ENTREGUE' } : o
                ),
            })
        } finally {
            set({ loading: false })
        }
    },

    cancelOrder: async (id: string) => {
        set({ loading: true })
        try {
            await new Promise((r) => setTimeout(r, 500)) // simula API
            set({
                orders: get().orders.map((o) =>
                    o.id === id ? { ...o, status: 'CANCELADO' } : o
                ),
            })
        } finally {
            set({ loading: false })
        }
    },
}))