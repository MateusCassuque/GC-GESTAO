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
    typeModal: 'CREATE' | 'EDIT' | 'VIEW' | 'AJUST'
    lotPreview: LotPreview[]


    categories: ICategory[]
    product?: IProduto

    newProductData?: Partial<IProdutoCreate>
    open: boolean

    setStep: (s: number) => void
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
    categories: [],
    typeModal: 'CREATE',

    setStep: (s) => set({ step: s }),
    setType: (t) => set({ type: t }),
    setLotPreview: (l) => set({ lotPreview: l }),

    OpenModal: (type, categories, product) => {
        set({
            open: true,
            typeModal: type,
            categories,
            product,
            step: 1,
            type: undefined,
            lotPreview: [],
            newProductData: undefined,
        })
    },

    closeModal: () => {
        set({ open: false, typeModal: undefined, categories: [], product: undefined })
    },

    setNewProductData: (data) => set((s) => ({ newProductData: { ...s.newProductData, ...data } })),
}))