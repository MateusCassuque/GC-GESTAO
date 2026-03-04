import { TransactionCategory, TransactionState, TransactionType } from "@prisma/client"

export interface ITransaction {
    id: string
    storeId: string
    createdAt: Date
    type: TransactionType
    status:TransactionState
    orderId: string | null
    description: string | null
    category: TransactionCategory
    amount: number
}
