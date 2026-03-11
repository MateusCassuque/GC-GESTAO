import { create } from "zustand";


interface props {
    open: boolean
    image?: string
    legend?: string
    OpenImage: (image: string, legend?: string) => void
    closeImage: () => void
}

export const useImage = create<props>((set, get) => ({
    open: false,
    OpenImage: (image, legend) => {
        set({ open: true, image, legend })
    },

    closeImage: () => {
        set({ open: false, image: undefined, legend: undefined })
    }
}))