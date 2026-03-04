import { ExpenseCategory } from "@prisma/client"


export interface IDespesas {
    id: string
    amount: number
    createdAt: Date
    note: string | null
    category: ExpenseCategory
}