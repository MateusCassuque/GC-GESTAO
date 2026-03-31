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

type MarktplaceState = {
    loading: boolean
    filters: IFilters,
    products?: IProduto[]
    relacionados: IProduto[]
    currentProduct?: IProduto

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
    setOg: (og: MarktplaceState['og']) => void

}

export const useMarketplace = create<MarktplaceState>((set, get) => ({
    loading: false,
    filters: {},
    relacionados: [],


    setFilters(filters) {
        set((st) => ({ filters: { ...st.filters, ...filters } }))
    },

    setOg(og) {
        set({ og })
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
            if (filters.sort) params.append('sort', filters.sort)

            const res = await axios.get(`/api/store/products?${params}`)

            if (res.data.success) {
                set({ products: res.data.data })
            }
        } finally { set({ loading: false }) }
    },

    fetchProduct: async (id) => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/store/products/${id}`)

            if (res.data.success) {
                set({
                    currentProduct: res.data.data.product,
                    relacionados: res.data.data.relacionados,
                })
            }
        } finally { set({ loading: false }) }
    },
}))