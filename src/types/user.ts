import { UserRole, UserStatus } from "@prisma/client"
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
