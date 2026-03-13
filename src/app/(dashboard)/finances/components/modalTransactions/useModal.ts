"use client"

import { IDespesas, ITransaction, ITransactionCreate } from "@/types"
import { AccountType } from "@prisma/client"
import { create } from "zustand"


interface StockMovementState {
    step: number
    type?: 'CREATE' | 'EDIT' | 'VIEW' | 'AUTORIZAR' | 'NEW_ACCOUNT'
    bankName?: 'BFA' | 'BAI' | 'Atlantico' | 'Caixa Angola' | 'Standerd Bank' | 'BIC' | 'BCH' | 'BIR'
    bankType?: AccountType
    typeOp?: "ENTRADA" | "SAIDA" | "TR"

    transactio?: ITransaction
    expense?: IDespesas
    ids?: string[]

    id?: string
    contaId?: string

    newTransactionData?: Partial<ITransactionCreate>
    open: boolean

    setBankType: (s: StockMovementState['bankType']) => void
    setBankName: (s: StockMovementState['bankName']) => void
    setStep: (s: number) => void
    setId: (s: string) => void
    setContaId: (s?: string) => void

    setTypeOp: (s: StockMovementState["typeOp"]) => void

    openModal: (type: StockMovementState["type"], transactio?: ITransaction, expense?: IDespesas, ids?: string[]) => void
    closeModal: () => void

    setTransactionData: (data: Partial<ITransactionCreate>) => void
}

export const useTransactionsModal = create<StockMovementState>((set) => ({
    step: 1,
    open: false,

    setStep: (s) => set({ step: s }),
    setId: (s) => set({ id: s }),
    setContaId: (s) => set({ contaId: s }),
    setTypeOp: (s) => set({ typeOp: s }),
    setBankType: (s) => set({ bankType: s }),
    setBankName: (s) => set({ bankName: s }),



    openModal: (type, transactio, expense, ids) => {

        set({
            open: true,
            step: type === 'AUTORIZAR' ? 7 : type === 'NEW_ACCOUNT' ? 4 : 1, type, ids,
            transactio, expense,
            newTransactionData: undefined,
        })
    },

    closeModal: () => {
        set({
            open: false,
            transactio: undefined,
            expense: undefined,
            ids: undefined,
            id: undefined,
            bankName: undefined,
            bankType: undefined,
            contaId: undefined
        })
    },

    setTransactionData: (data) => set((s) => ({ newTransactionData: { ...s.newTransactionData, ...data } })),
}))