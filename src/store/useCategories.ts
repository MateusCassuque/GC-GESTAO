import { create } from 'zustand'
import axios from 'axios'
import { toast } from 'sonner';

export interface ICategory { id: string; name: string }

interface CategoryState {
    categories: ICategory[]
    loading: boolean
    fetchCategories: (storeId: string) => Promise<void>
    createCategory: (storeId: string, name: string) => Promise<void>
    updateCategory: (id: string, name: string) => Promise<void>
    deleteCategory: (id: string) => Promise<void>
}

export const useCategories = create<CategoryState>((set) => ({
    categories: [],
    loading: false,

    fetchCategories: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/store/${storeId}/categories`)
            set({ categories: res.data })
        } finally { set({ loading: false }) }
    },

    createCategory: async (storeId, name) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/categories', { storeId, name })
            if (res.data.id) {
                set(state => ({ categories: [...state.categories, res.data] }))
                toast.success('Categória Registrada com sucesso✅', { position: 'top-center' })
            }
            return
        } catch (er) { toast.error('Erro ao Registrar Categória', { position: 'top-center' }) } finally { set({ loading: false }) }
    },

    updateCategory: async (id, name) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/categories/${id}`, { name })
            set(state => ({ categories: state.categories.map(c => c.id === id ? res.data : c) }))
        } finally { set({ loading: false }) }
    },

    deleteCategory: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`/api/categories/${id}`)
            set(state => ({ categories: state.categories.filter(c => c.id !== id) }))
        } finally { set({ loading: false }) }
    }
}))