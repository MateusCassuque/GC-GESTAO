"use client"

import { ICategory, IProduto, IProdutoCreate } from "@/types"
import axios from "axios"
import { create } from "zustand"


interface MarktplaceState {
    loading: boolean
    categories: string[]

    fetchCategories: () => Promise<void>
}

export const useCategoreisClient = create<MarktplaceState>((set, get) => ({
    loading: false,
    categories: [],


    fetchCategories: async () => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/store/category`)

            if (res.data.success) {
                set({ categories: res.data.data })
            }
        } finally { set({ loading: false }) }
    },
}))