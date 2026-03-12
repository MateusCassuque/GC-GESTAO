import { ExpenseCategory, TransactionCategory, TransactionState, TransactionType } from "@prisma/client"
import { IOrder } from "./orders"

export interface ITransaction {
    id: string
    storeId: string
    createdAt: Date
    type: TransactionType
    status: TransactionState
    orderId: string | null
    acount?: string | null
    description: string | null
    category: TransactionCategory
    amount: number

    order?:IOrder
}

export interface ITransactionCreate {
    storeId: string
    type: TransactionType
    status: TransactionState
    orderId: string | null
    acount?: string | null
    description: string | null
    category: TransactionCategory
    expenseCategory: ExpenseCategory
    amount: number
}
