"use client"

import { ICategory, IProduto, IProdutoCreate } from "@/types"
import { create } from "zustand"




interface StockMovementState {
    // step: number
    typeModal: 'ASSIGN' | 'TRANSFER' | 'RETURN'


    // product?: IProduto

    // newProductData?: Partial<IProdutoCreate>
    open: boolean


    OpenModal: (type: 'ASSIGN' | 'TRANSFER' | 'RETURN') => void
    closeModal: () => void

    // setNewProductData: (data: Partial<IProdutoCreate>) => void
}

export const useDeliveryStock = create<StockMovementState>((set) => ({
    open: false,
    typeModal: 'ASSIGN',

    OpenModal: (type) => {
        set({
            open: true,
            typeModal: type,
        })
    },

    closeModal: () => {
        set({ open: false, typeModal: undefined })
    },

    // setNewProductData: (data) => set((s) => ({ newProductData: { ...s.newProductData, ...data } })),
}))