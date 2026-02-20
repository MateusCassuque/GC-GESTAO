// store/orderStore.ts
import { create } from 'zustand'


interface OrderStore {
    isCreateModalOpen: boolean
    editingOrder: any | null
    loading: boolean
    setIsCreateModalOpen: (open: boolean) => void
    setEditingOrder: (order: any | null) => void
}

export const useOrderStore = create<OrderStore>((set, get) => ({
    isCreateModalOpen: false,
    editingOrder: null,
    loading: false,

    setIsCreateModalOpen: (open) => set({ isCreateModalOpen: open, editingOrder: open ? null : null }),

    setEditingOrder: (order) => set({ editingOrder: order, isCreateModalOpen: true }),

}))