import { ExpenseCategory } from "@prisma/client"


export interface IDespesas {
    eId: string
    createdAt: Date
    category: ExpenseCategory
    amount: number
    note: string | null
}