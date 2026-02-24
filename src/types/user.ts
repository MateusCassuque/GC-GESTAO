import { UserRole, UserStatus } from "@prisma/client"
import { INotification } from "./notification"
import { IStore, IStoreShow } from "./store"

export interface IUser extends userRegister {
  id: string
  emailVerified: Date | null
  image: string | null
  status: UserStatus

  storeId?: string | null
  telefone?: string | null
  address?: string | null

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
