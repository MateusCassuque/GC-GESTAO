import { UserRole, UserStatus } from "@prisma/client"
import type { IOrder } from "./orders"
import { IStoreShow } from "./store"
import { IDeliveryMan } from "./delivery"
import { ICustomer } from "./customer"

export interface IUser extends userRegister {
  id: string
  emailVerified: Date | null
  image: string | null
  fileId?: string | null
  status: UserStatus

  storeId?: string | null
  telefone?: string | null
  address?: string | null
  isDefault?: boolean

  deliveryMan?: IDeliveryMan | null
  deliveryManId?: string
  customer?: ICustomer | null

  store?: { id: string; name: string } | null
  /** Encomendas registadas por este utilizador (vendedor). */
  orders?: IOrder[]

  createdAt: Date
  updatedAt: Date
}

export interface IUserAuth extends IUser {
  store?: IStoreShow | null
}

export interface userRegister extends userlogin {
  name: string
  role: UserRole
}

export interface userlogin {
  email: string
  password?: string | null
}

export interface ICreateUserResult {
  id: string
  emailSent: boolean
}
