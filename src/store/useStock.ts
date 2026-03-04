import { create } from 'zustand'
import axios from 'axios'
import { IProduto, IProdutoCreate } from '@/types'
import { toast } from 'sonner'



interface StockState {
    products: IProduto[]
    loading: boolean
    kpi?: {
        totalProducts: number,
        lowStockProducts: number,
        totalStock: number
        totalVendido: number
        receitas: number,
        lucros: number,
    },

    fetchProducts: (storeId: string) => Promise<void>
    fetchKPI: (storeId: string) => Promise<void>

    createProduct: (data: IProdutoCreate) => Promise<void | string>
    updateProduct: (id: string, data: Partial<IProduto>) => Promise<void | string>
    deleteProduct: (id: string) => Promise<void>

    adjustStock: (id: string, amount: number) => Promise<void | boolean>
}

export const useStock = create<StockState>((set, get) => ({
    products: [],
    loading: false,

    fetchProducts: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/store/${storeId}/stock`)
            if (res.data.success) set({ products: res.data.data })
        } finally { set({ loading: false }) }
    },

    fetchKPI: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/stock/kpi?${params}`)
            if (res.data.success) set({ kpi: res.data.data })
        } finally { set({ loading: false }) }
    },

    createProduct: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/stock', data)
            if (res.data.success) {
                toast.success('Stock adicionado com sucesso✅', { position: 'top-center' })
                const { fetchProducts } = get()
                await fetchProducts(data.storeId)
                return 'ok'
            }

            toast.error('Erro ao adicionar Stock', { position: 'top-center' })
            return
        } catch (er) {
            toast.error('Erro no Servidor', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    updateProduct: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/stock/${id}`, data)
            if (res.data.success) {
                const { fetchProducts } = get()
                fetchProducts(data.storeId || '')
                toast.success('Stock Ajustado com sucesso✅', { position: 'top-center' })
                return 'ok'
            }
        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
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
            const res = await axios.put(`/api/stock/${id}`, { stock: amount })
            if (res.data.success) {
                await useStock.getState().fetchProducts(id)
                toast.success('Stock ajustado com sucesso✅', { position: 'top-center' })
                return res.data.success
            }

        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    }
}))