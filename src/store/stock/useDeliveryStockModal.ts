"use client"

import { ICategory, IProduto, IProdutoCreate } from "@/types"
import { IStockDelivery } from "@/types/deliveryStock"
import { create } from "zustand"




interface StockMovementState {
    // step: number
    typeModal: 'ASSIGN' | 'TRANSFER' | 'RETURN'


    deliveryStock?: IStockDelivery

    // newProductData?: Partial<IProdutoCreate>
    open: boolean


    OpenModal: (type: 'ASSIGN' | 'TRANSFER' | 'RETURN', deliveryStock?: IStockDelivery) => void
    closeModal: () => void

    // setNewProductData: (data: Partial<IProdutoCreate>) => void
}

export const useDeliveryStock = create<StockMovementState>((set) => ({
    open: false,
    typeModal: 'ASSIGN',

    OpenModal: (type, deliveryStock) => {
        set({
            open: true,
            typeModal: type,
            deliveryStock: deliveryStock
        })
    },

    closeModal: () => {
        set({ open: false, typeModal: undefined })
    },

    // setNewProductData: (data) => set((s) => ({ newProductData: { ...s.newProductData, ...data } })),
}))