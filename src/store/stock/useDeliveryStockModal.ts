"use client"

import { ICategory, IProduto, IProdutoCreate } from "@/types"
import { IStockDelivery } from "@/types/deliveryStock"
import { create } from "zustand"




interface StockMovementState {
    // step: number
    typeModal: 'ASSIGN' | 'TRANSFER' | 'RETURN'


    deliveryStock?: IStockDelivery
    deliveryManId?:string
    // newProductData?: Partial<IProdutoCreate>
    open: boolean


    OpenModal: (type: 'ASSIGN' | 'TRANSFER' | 'RETURN', deliveryStock?: IStockDelivery, deliveryManId?: string) => void
    closeModal: () => void

    // setNewProductData: (data: Partial<IProdutoCreate>) => void
}

export const useDeliveryStock = create<StockMovementState>((set) => ({
    open: false,
    typeModal: 'ASSIGN',

    OpenModal: (type, deliveryStock, deliveryManId) => {
        set({
            open: true,
            typeModal: type,
            deliveryStock: deliveryStock,
            deliveryManId
        })
    },

    closeModal: () => {
        set({ open: false, typeModal: undefined })
    },

    // setNewProductData: (data) => set((s) => ({ newProductData: { ...s.newProductData, ...data } })),
}))