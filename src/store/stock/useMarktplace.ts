"use client"

import { ICategory, IProduto, IProdutoCreate } from "@/types"
import axios from "axios"
import { create } from "zustand"


interface IFilters {
    query?: string,
    minPrice?: number,
    maxPrice?: number,
    category?: string,
    sort?: string
}

interface MarktplaceState {
    loading: boolean
    filters: IFilters,
    products?: IProduto[]
    currentProduct?: IProduto

    fetchMarktplace: () => Promise<void>
    setFilters: (filters: IFilters) => void

}

export const useMarketplace = create<MarktplaceState>((set, get) => ({
    loading: false,
    filters: {},

    setFilters(filters) {
        set((st) => ({ filters: { ...st.filters, ...filters } }))
    },

    fetchMarktplace: async () => {
        const { filters } = get()
        set({ loading: true })
        try {
            const params = new URLSearchParams()

            if (filters.category) params.append('category', filters.category)
            if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toFixed())
            if (filters.minPrice) params.append('minPrice', filters.minPrice.toFixed())
            if (filters.query) params.append('query', filters.query)
            if (filters.sort) params.append('s.sort', filters.sort)

            const res = await axios.get(`/api/stock/marketplace?${params}`)

            if (res.data.success) {
                set({ products: res.data.data })
            }
        } finally { set({ loading: false }) }
    },
}))