import { AccountType, ExpenseCategory, PaymentStatus, SubscriptionStatus, TransactionCategory, TransactionState, TransactionType } from "@prisma/client"
import { IOrder } from "./orders"
import { IDespesas } from "./despesas"
import { IStore, IStoreShow } from "./store"
import { ITop } from "./admin"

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


    fromAccountId?: string | null
    toAccountId?: string | null

    order?: IOrder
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

export interface IFinanceAccount extends IFinanceAccountCreate {
    id: string

    currency: string
    balance: number

    createdAt: Date
    updatedAt: Date

    transactionsFrom?: ITransaction[] | []
    transactionsTo?: ITransaction[] | []
    expenses?: IDespesas[] | []
}

export interface IFinanceAccountCreate {
    name: string
    storeId: string
    type: AccountType
    bankName: string | null
    accountNo: string | null
}


export interface IPayment {
    id: string
    storeId: string
    amount: number
    status: PaymentStatus
    reference: string | null

    storeConfirme?: boolean
    storeConfirmeAt?: Date
    userConfirmeAt?: Date

    store?: IStoreShow
    createdAt: Date
}

export interface IPaymentKpi {
    payments: {
        status: PaymentStatus
        count: number
        total: number | null
    }[]

    subscriptions:ITop[]

    subscriptionsStatus: {
        status: SubscriptionStatus
        total: number
    }[]

    graphicData: {
        labels: string[]
        datasets: {
            name: string
            data: number[]
            stroke: string
            fill: string
        }[]
    }
}