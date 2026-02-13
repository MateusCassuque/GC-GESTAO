import { create } from 'zustand'
import axios from 'axios'

interface Product { id: string; name: string; price: number; stock: number; categoryId?: string }

interface StockState {
    products: Product[]
    loading: boolean
    fetchProducts: (storeId: string) => Promise<void>
    createProduct: (data: Omit<Product, 'id'> & { storeId: string }) => Promise<void>
    updateProduct: (id: string, data: Partial<Product>) => Promise<void>
    deleteProduct: (id: string) => Promise<void>
    adjustStock: (id: string, amount: number) => Promise<void>
}

export const useStock = create<StockState>((set) => ({
    products: [],
    loading: false,

    fetchProducts: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/stock', { params: { storeId } })
            set({ products: res.data })
        } finally { set({ loading: false }) }
    },

    createProduct: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/stock', data)
            set(state => ({ products: [...state.products, res.data] }))
        } finally { set({ loading: false }) }
    },

    updateProduct: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/stock/${id}`, data)
            set(state => ({ products: state.products.map(p => p.id === id ? res.data : p) }))
        } finally { set({ loading: false }) }
    },

    deleteProduct: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`/api/stock/${id}`)
            set(state => ({ products: state.products.filter(p => p.id !== id) }))
        } finally { set({ loading: false }) }
    },

    adjustStock: async (id, amount) => {
        set({ loading: true })
        try {
            await axios.put(`/api/stock/${id}`, { stockAdjustment: amount })
            await useStock.getState().fetchProducts(id) // Recarrega
        } finally { set({ loading: false }) }
    }
}))