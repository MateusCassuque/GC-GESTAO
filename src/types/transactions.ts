import { TransactionCategory, TransactionType } from "@prisma/client"

export interface ITransaction {
    id: string
    storeId: string
    createdAt: Date
    type: TransactionType
    orderId: string | null
    description: string | null
    category: TransactionCategory
    amount: number
}
