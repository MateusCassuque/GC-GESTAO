"use client"

import { ICategory, IProduto, IProdutoCreate } from "@/types"
import { create } from "zustand"



export interface LotPreview {
    batchId: string
    available: number
    expiryDate?: Date
    unitCost?: number
}

interface StockMovementState {
    step: number
    type?: "ENTRY" | "ADJUSTMENT_IN" | "ADJUSTMENT_OUT" | 'CREATE' | 'EDIT' | 'VIEW'
    typeModal: 'CREATE' | 'EDIT' | 'VIEW' | 'AJUST' | 'IMAGE'
    lotPreview: LotPreview[]


    categories: ICategory[]
    product?: IProduto

    newProductData?: Partial<IProdutoCreate>
    large: boolean
    open: boolean

    setStep: (s: number) => void
    setLarge: (s: boolean) => void
    setType: (t: StockMovementState["type"]) => void
    setLotPreview: (l: LotPreview[]) => void

    OpenModal: (type: StockMovementState['typeModal'], categories: ICategory[], product?: IProduto) => void
    closeModal: () => void

    setNewProductData: (data: Partial<IProdutoCreate>) => void
}

export const useStockMovement = create<StockMovementState>((set) => ({
    step: 1,
    lotPreview: [],
    open: false,
    large: false,
    categories: [],
    typeModal: 'CREATE',

    setLarge: (s) => set({ large: s }),
    setStep: (s) => set({ step: s }),
    setType: (t) => set({ type: t }),
    setLotPreview: (l) => set({ lotPreview: l }),

    OpenModal: (type, categories, product) => {
        set({
            open: true,
            typeModal: type,
            categories,
            product,
            step: type === 'IMAGE' ? 5 : 1,
            type: undefined,
            lotPreview: [],
            newProductData: undefined,
            large: type === 'CREATE' ? true : (type === 'VIEW' || type === 'IMAGE') ? true : false
        })
    },

    closeModal: () => {
        set({ open: false, typeModal: undefined, categories: [], product: undefined, large: false })
    },

    setNewProductData: (data) => set((s) => ({ newProductData: { ...s.newProductData, ...data } })),
}))