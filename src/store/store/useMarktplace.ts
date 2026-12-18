"use client"

import { IProduto } from "@/types"
import axios from "axios"
import { create } from "zustand"


interface IFilters {
    query?: string,
    minPrice?: number,
    maxPrice?: number,
    category?: string,
    sort?: string
}

type MarktplaceState = {
    loading: boolean
    error?: string | null
    filters: IFilters,
    products?: IProduto[]
    relacionados: IProduto[]
    currentProduct?: IProduto
    activeProductId?: string

    og?: {
        title: string,
        description: string
        url: string,
        image: string,
        price: number,
        currency: string,
        availability: string
        product: IProduto
    }

    fetchMarktplace: () => Promise<void>
    fetchProduct: (id: string) => Promise<void>
    setFilters: (filters: IFilters) => void
    resetFilters: () => void
    clearError: () => void
    setOg: (og: MarktplaceState['og']) => void

}

let marketplaceRequestId = 0
let productRequestId = 0

export const useMarketplace = create<MarktplaceState>((set, get) => ({
    loading: false,
    error: null,
    filters: {},
    relacionados: [],


    setFilters(filters) {
        set((st) => ({ filters: { ...st.filters, ...filters } }))
    },

    resetFilters() {
        set({ filters: {} })
    },

    clearError() {
        set({ error: null })
    },

    setOg(og) {
        set({ og })
    },

    fetchMarktplace: async () => {
        const requestId = ++marketplaceRequestId
        const { filters } = get()
        set({ loading: true, error: null })
        try {
            const params = new URLSearchParams()

            if (filters.category) params.append('category', filters.category)
            if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toFixed())
            if (filters.minPrice) params.append('minPrice', filters.minPrice.toFixed())
            if (filters.query) params.append('query', filters.query)
            if (filters.sort) params.append('sort', filters.sort)

            const res = await axios.get(`/api/store/products?${params}`)

            if (requestId !== marketplaceRequestId) return

            if (res.data?.success) {
                set({ products: res.data.data ?? [], error: null })
            } else {
                set({ products: [], error: res.data?.error || 'Não foi possível carregar os produtos.' })
            }
        } catch {
            if (requestId !== marketplaceRequestId) return
            set({ products: [], error: 'Não foi possível carregar os produtos.' })
        } finally {
            if (requestId === marketplaceRequestId) set({ loading: false })
        }
    },

    fetchProduct: async (id) => {
        const requestId = ++productRequestId
        set({ loading: true, activeProductId: id, currentProduct: undefined, relacionados: [] })
        try {
            const res = await axios.get(`/api/store/products/${id}`)

            if (requestId !== productRequestId) return

            if (res.data?.success) {
                set({
                    currentProduct: res.data.data.product,
                    relacionados: res.data.data.relacionados ?? [],
                })
            } else {
                set({ currentProduct: undefined, relacionados: [] })
            }
        } catch {
            if (requestId !== productRequestId) return
            set({ currentProduct: undefined, relacionados: [] })
        } finally {
            if (requestId === productRequestId) set({ loading: false })
        }
    },
}))
