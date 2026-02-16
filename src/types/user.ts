import { UserRole, UserStatus } from "@prisma/client"
import { INotification } from "./notification"
import { IStore } from "./store"

export interface IUser extends userRegister {
  id: string
  emailVerified: Date | null
  image: string | null
  fone: string | null
  status: UserStatus

  storeId?: string | null

  createdAt: Date
  updatedAt: Date
}

export interface IUserAuth extends IUser {
  store?: IStore | null
}

export interface userRegister extends userlogin {
  name: string
  role: UserRole
}

export interface userlogin {
  email: string
  password?: string | null
}
