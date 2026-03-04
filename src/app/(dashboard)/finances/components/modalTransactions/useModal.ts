"use client"

import { IDespesas, ITransaction, ITransactionCreate } from "@/types"
import { create } from "zustand"


interface StockMovementState {
    step: number
    type?: 'CREATE' | 'EDIT' | 'VIEW'
    typeOp?: "ENTRADA" | "SAIDA" | "TR"

    transactio?: ITransaction
    expense?: IDespesas

    newTransactionData?: Partial<ITransactionCreate>
    open: boolean

    setStep: (s: number) => void
    setTypeOp: (s: StockMovementState["typeOp"]) => void

    openModal: (type: StockMovementState["type"], transactio?: ITransaction, expense?: IDespesas) => void
    closeModal: () => void

    setTransactionData: (data: Partial<ITransactionCreate>) => void
}

export const useTransactionsModal = create<StockMovementState>((set) => ({
    step: 1,
    open: false,

    setStep: (s) => set({ step: s }),
    setTypeOp: (s) => set({ typeOp: s }),


    openModal: (type, transactio, expense) => {

        set({
            open: true,
            step: 1, type,
            transactio, expense,
            newTransactionData: undefined,
        })
    },

    closeModal: () => {
        set({ open: false, transactio: undefined, expense: undefined })
    },

    setTransactionData: (data) => set((s) => ({ newTransactionData: { ...s.newTransactionData, ...data } })),
}))